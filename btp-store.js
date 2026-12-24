(() => {
  'use strict';

  const KEYS = {
    USERS: 'stockpulse_users_v1',
    SESSION: 'stockpulse_session_v1',
    INVENTORY: 'stockpulse_inventory_v1',
    AUDIT: 'stockpulse_audit_v1',
    POS: 'stockpulse_pos_v1',
    DOCS: 'stockpulse_docs_v1'
  };

  const ROLE_LABELS = {
    Admin: 'System Admin',
    Manager: 'Supply Manager',
    Staff: 'Operations Staff'
  };

  const DEFAULT_INVENTORY = [
    { sku: 'MAT-10001', name: 'Servo Drive 5kW', category: 'Electronics', warehouse: 'Chennai Hub', supplier: 'ABB India', currentStock: 12, maxCapacity: 100, reorderPoint: 25, unitPrice: 18500, status: 'Low Stock', pendingPoValue: 0, pendingPoQty: 0 },
    { sku: 'MAT-10002', name: 'Copper Busbar 40mm', category: 'Raw Materials', warehouse: 'Bengaluru DC', supplier: 'Hindalco', currentStock: 0, maxCapacity: 300, reorderPoint: 50, unitPrice: 1420, status: 'Out of Stock', pendingPoValue: 0, pendingPoQty: 0 },
    { sku: 'MAT-10003', name: 'Corrugated Export Carton', category: 'Packaging', warehouse: 'Mumbai Depot', supplier: 'PackCraft', currentStock: 420, maxCapacity: 600, reorderPoint: 120, unitPrice: 85, status: 'Optimal', pendingPoValue: 0, pendingPoQty: 0 },
    { sku: 'MAT-10004', name: 'Pneumatic Seal Kit', category: 'Spare Parts', warehouse: 'Chennai Hub', supplier: 'Festo India', currentStock: 18, maxCapacity: 120, reorderPoint: 30, unitPrice: 960, status: 'Low Stock', pendingPoValue: 0, pendingPoQty: 0 }
  ];

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function initialsFromName(name) {
    return String(name || 'SP')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('') || 'SP';
  }

  function ensureSeeded() {
    if (!localStorage.getItem(KEYS.USERS)) {
      writeJson(KEYS.USERS, [
        { displayName: 'Admin User', username: 'admin@stockpulse.local', password: 'Password123', role: 'Admin', roleLabel: ROLE_LABELS.Admin, warehouse: 'Chennai Hub', createdAt: new Date().toISOString(), lastLogin: null },
        { displayName: 'Supply Manager', username: 'manager@stockpulse.local', password: 'Password123', role: 'Manager', roleLabel: ROLE_LABELS.Manager, warehouse: 'Chennai Hub', createdAt: new Date().toISOString(), lastLogin: null },
        { displayName: 'Floor Staff', username: 'staff@stockpulse.local', password: 'Password123', role: 'Staff', roleLabel: ROLE_LABELS.Staff, warehouse: 'Chennai Hub', createdAt: new Date().toISOString(), lastLogin: null }
      ]);
    }
    if (!localStorage.getItem(KEYS.INVENTORY)) writeJson(KEYS.INVENTORY, []);
    if (!localStorage.getItem(KEYS.AUDIT)) writeJson(KEYS.AUDIT, []);
    if (!localStorage.getItem(KEYS.POS)) writeJson(KEYS.POS, []);
    if (!localStorage.getItem(KEYS.DOCS)) writeJson(KEYS.DOCS, []);
  }

  function logAudit(entry) {
    ensureSeeded();
    const logs = readJson(KEYS.AUDIT, []);
    const currentSession = readJson(KEYS.SESSION, null);
    const nowMs = Date.now();
    const actorName = entry.userName || entry.actor || (currentSession ? currentSession.displayName : 'System');
    const userId = String(entry.userId || (currentSession ? currentSession.username : actorName)).toLowerCase();
    const role = entry.role || entry.actorRole || (currentSession ? currentSession.role : 'Manager');
    logs.unshift({
      id: `AUD-${nowMs}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date(nowMs).toISOString(),
      timestampMs: nowMs,
      sessionLoginAt: currentSession ? currentSession.loginTimestamp || nowMs : nowMs,
      userId,
      userName: actorName,
      role,
      action: entry.action || 'Event',
      actor: actorName,
      actorRole: role,
      targetSku: entry.targetSku || '',
      warehouse: entry.warehouse || 'All Warehouses',
      details: entry.details || ''
    });
    writeJson(KEYS.AUDIT, logs);
  }

  function registerUser({ fullName, email, password, role, warehouse }) {
    ensureSeeded();
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const users = readJson(KEYS.USERS, []);
    if (users.some((u) => u.username.toLowerCase() === normalizedEmail)) {
      return { ok: false, error: 'An account with that email already exists.' };
    }
    const safeRole = ROLE_LABELS[role] ? role : 'Manager';
    const user = {
      displayName: String(fullName || normalizedEmail).trim(),
      username: normalizedEmail,
      password: String(password || ''),
      role: safeRole,
      roleLabel: ROLE_LABELS[safeRole],
      warehouse: warehouse || 'Chennai Hub',
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    };
    users.push(user);
    writeJson(KEYS.USERS, users);
    logAudit({ action: 'User Sign-Up', userId: user.username, userName: user.displayName, actor: user.displayName, actorRole: user.role, targetSku: user.username, warehouse: user.warehouse, details: `Registered as ${user.roleLabel}.` });
    const loginTimestamp = Date.now() + 1;
    const session = { ...user, loginTimestamp, initials: initialsFromName(user.displayName) };
    writeJson(KEYS.SESSION, session);
    return { ok: true, user: session };
  }

  function authenticate(username, password) {
    ensureSeeded();
    const id = String(username || '').trim().toLowerCase();
    const users = readJson(KEYS.USERS, []);
    const found = users.find((u) => u.username.toLowerCase() === id && u.password === password);
    if (!found) {
      logAudit({ action: 'Failed Login', userId: id || 'unknown', userName: id || 'Unknown', actor: id || 'Unknown', actorRole: 'Guest', targetSku: id, warehouse: '-', details: 'Invalid credentials.' });
      return { ok: false, error: 'Invalid email/username or password.' };
    }
    found.lastLogin = new Date().toISOString();
    writeJson(KEYS.USERS, users);
    logAudit({ action: 'Sign In', userId: found.username, userName: found.displayName, actor: found.displayName, actorRole: found.role, targetSku: found.username, warehouse: found.warehouse, details: 'Signed in to workspace.' });
    const loginTimestamp = Date.now() + 1;
    const session = { ...found, loginTimestamp, initials: initialsFromName(found.displayName) };
    writeJson(KEYS.SESSION, session);
    return { ok: true, user: session };
  }

  function getSession() {
    const s = readJson(KEYS.SESSION, null);
    if (!s) return null;
    return {
      ...s,
      loginTimestamp: Number(s.loginTimestamp || Date.parse(s.lastLogin || '') || Date.now()),
      initials: initialsFromName(s.displayName)
    };
  }

  function clearSession() {
    const s = getSession();
    if (s) logAudit({ action: 'Sign Out', actor: s.displayName, actorRole: s.role, targetSku: s.username, warehouse: s.warehouse, details: 'Signed out.' });
    localStorage.removeItem(KEYS.SESSION);
  }

  function getInventory() { ensureSeeded(); return readJson(KEYS.INVENTORY, []); }
  function saveInventory(items) { writeJson(KEYS.INVENTORY, items); }
  function getAuditLogs() { ensureSeeded(); return readJson(KEYS.AUDIT, []); }
  function getUsers() { ensureSeeded(); return readJson(KEYS.USERS, []); }
  function getPurchaseOrders() { ensureSeeded(); return readJson(KEYS.POS, []); }
  function getDocuments() { ensureSeeded(); return readJson(KEYS.DOCS, []); }

  function recordPurchaseOrder(po) {
    ensureSeeded();
    const pos = readJson(KEYS.POS, []);
    pos.unshift({ ...po, createdAt: new Date().toISOString(), status: po.status || 'Open' });
    writeJson(KEYS.POS, pos);
  }

  function recordDocument(doc) {
    ensureSeeded();
    const docs = readJson(KEYS.DOCS, []);
    const id = doc.batchId || doc.id || `DOC-${Date.now()}`;
    docs.unshift({ id, batchId: id, uploadedAt: new Date().toISOString(), ...doc });
    writeJson(KEYS.DOCS, docs);
  }

  function updateDocumentBatch(batchId, patch) {
    ensureSeeded();
    const docs = readJson(KEYS.DOCS, []);
    const target = docs.find((d) => d.batchId === batchId || d.id === batchId);
    if (target) {
      Object.assign(target, patch);
      writeJson(KEYS.DOCS, docs);
    }
  }

  function clearAllData() {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
    ensureSeeded();
  }

  function getScopedActivityLogs(currentUser) {
    const logs = getAuditLogs();
    if (!currentUser) return [];
    if (currentUser.role === 'Admin') return logs;
    const uid = String(currentUser.username || '').toLowerCase();
    const uname = String(currentUser.displayName || '').toLowerCase();
    const loginTs = Number(currentUser.loginTimestamp || 0);
    return logs.filter((ev) => {
      const evTs = Number(ev.timestampMs || Date.parse(ev.timestamp) || 0);
      const evUid = String(ev.userId || '').toLowerCase();
      const evUname = String(ev.userName || ev.actor || '').toLowerCase();
      const isOwner = (uid && evUid === uid) || (uname && evUname === uname);
      return isOwner && evTs >= loginTs;
    });
  }

  window.BtpStore = {
    ensureSeeded,
    logAudit,
    registerUser,
    authenticate,
    getSession,
    clearSession,
    getInventory,
    saveInventory,
    getAuditLogs,
    getScopedActivityLogs,
    getUsers,
    getPurchaseOrders,
    getDocuments,
    recordPurchaseOrder,
    recordDocument,
    updateDocumentBatch,
    clearAllData
  };
})();