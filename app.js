(() => {
  'use strict';

  const MOVEMENT_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'];
  const movementInbound = [0, 0, 0, 0, 0, 0, 0];
  const movementOutbound = [0, 0, 0, 0, 0, 0, 0];

  const NUMBER_WORDS = {
    zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
    ten: 10, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90
  };

  const state = {
    currentUser: null,
    activeView: 'dashboard',
    activeAdminTab: 'audit',
    chartsInitialized: false,
    inventory: [],
    filters: { search: '', warehouse: 'All', category: 'All', status: 'All' },
    nextPoNumber: 4500019284,
    activeModalSku: null,
    activeAdjustSku: null,
    flashingSkus: new Set(),
    docAnalysis: {
      batchId: null,
      fileName: '',
      sourceType: 'document',
      orderMode: 'review',
      items: []
    }
  };

  const dom = {
    loginView: document.getElementById('loginView'),
    loginCard: document.getElementById('loginCard'),
    tabSignInBtn: document.getElementById('tabSignInBtn'),
    tabSignUpBtn: document.getElementById('tabSignUpBtn'),
    loginForm: document.getElementById('loginForm'),
    loginUsername: document.getElementById('loginUsername'),
    loginPassword: document.getElementById('loginPassword'),
    togglePasswordBtn: document.getElementById('togglePasswordBtn'),
    rememberMeCheck: document.getElementById('rememberMeCheck'),
    forgotPasswordBtn: document.getElementById('forgotPasswordBtn'),
    loginError: document.getElementById('loginError'),
    loginInfo: document.getElementById('loginInfo'),
    loginSubmitBtn: document.getElementById('loginSubmitBtn'),
    loginSpinner: document.getElementById('loginSpinner'),

    signUpForm: document.getElementById('signUpForm'),
    regFullName: document.getElementById('regFullName'),
    regEmail: document.getElementById('regEmail'),
    regPassword: document.getElementById('regPassword'),
    regConfirmPassword: document.getElementById('regConfirmPassword'),
    regRole: document.getElementById('regRole'),
    regWarehouse: document.getElementById('regWarehouse'),
    signUpError: document.getElementById('signUpError'),
    signUpSubmitBtn: document.getElementById('signUpSubmitBtn'),
    signUpSpinner: document.getElementById('signUpSpinner'),

    appView: document.getElementById('appView'),
    appBgLayer: document.getElementById('appBgLayer'),
    shellPageTitle: document.getElementById('shellPageTitle'),
    dashboardView: document.getElementById('dashboardView'),
    documentsView: document.getElementById('documentsView'),
    adminAuditView: document.getElementById('adminAuditView'),
    navDashboardBtn: document.getElementById('navDashboardBtn'),
    navDocumentsBtn: document.getElementById('navDocumentsBtn'),
    navAdminBtn: document.getElementById('navAdminBtn'),
    shellUserAvatar: document.getElementById('shellUserAvatar'),
    shellUserName: document.getElementById('shellUserName'),
    shellUserRole: document.getElementById('shellUserRole'),
    signOutBtn: document.getElementById('signOutBtn'),

    roleContextPill: document.getElementById('roleContextPill'),
    roleContextText: document.getElementById('roleContextText'),
    roleContextHint: document.getElementById('roleContextHint'),
    kpiFourthLabel: document.getElementById('kpiFourthLabel'),
    kpiFourthBadge: document.getElementById('kpiFourthBadge'),

    globalSearchInput: document.getElementById('globalSearchInput'),
    tableSearchInput: document.getElementById('tableSearchInput'),
    warehouseSelect: document.getElementById('warehouseSelect'),
    statusFilterSelect: document.getElementById('statusFilterSelect'),
    categoryPills: document.querySelectorAll('.filter-pill[data-category]'),
    notificationBellBtn: document.getElementById('notificationBellBtn'),
    criticalBadge: document.getElementById('criticalBadge'),

    kpiTotalSkus: document.getElementById('kpiTotalSkus'),
    kpiTotalSubtext: document.getElementById('kpiTotalSubtext'),
    kpiLowStock: document.getElementById('kpiLowStock'),
    kpiOutOfStock: document.getElementById('kpiOutOfStock'),
    kpiPendingValue: document.getElementById('kpiPendingValue'),
    kpiPendingSubtext: document.getElementById('kpiPendingSubtext'),
    kpiLowStockCard: document.getElementById('kpiLowStockCard'),
    kpiOutOfStockCard: document.getElementById('kpiOutOfStockCard'),

    healthChartTotal: document.getElementById('healthChartTotal'),
    healthLegend: document.getElementById('healthLegend'),
    healthCanvas: document.getElementById('healthChart'),
    movementCanvas: document.getElementById('movementChart'),

    openAddItemBtn: document.getElementById('openAddItemBtn'),
    emptyAddItemBtn: document.getElementById('emptyAddItemBtn'),
    emptyStateTitle: document.getElementById('emptyStateTitle'),
    emptyStateDesc: document.getElementById('emptyStateDesc'),
    exportCsvBtn: document.getElementById('exportCsvBtn'),

    tableCountText: document.getElementById('tableCountText'),
    inlineResetBtn: document.getElementById('inlineResetBtn'),
    inventoryTable: document.getElementById('inventoryTable'),
    inventoryTableBody: document.getElementById('inventoryTableBody'),
    emptyState: document.getElementById('emptyState'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),

    activityPanel: document.getElementById('activityPanel'),
    toggleActivityBtn: document.getElementById('toggleActivityBtn'),
    activityCount: document.getElementById('activityCount'),
    activityFeedList: document.getElementById('activityFeedList'),

    staffDocReadOnlyNotice: document.getElementById('staffDocReadOnlyNotice'),
    docUploadCard: document.getElementById('docUploadCard'),
    docFileInput: document.getElementById('docFileInput'),
    browseDocBtn: document.getElementById('browseDocBtn'),
    voiceRecordBtn: document.getElementById('voiceRecordBtn'),
    voiceStopBtn: document.getElementById('voiceStopBtn'),
    photoFileInput: document.getElementById('photoFileInput'),
    browsePhotoBtn: document.getElementById('browsePhotoBtn'),
    photoFileLabel: document.getElementById('photoFileLabel'),
    multimodalStatus: document.getElementById('multimodalStatus'),
    downloadCsvTemplateBtn: document.getElementById('downloadCsvTemplateBtn'),
    downloadXlsxTemplateBtn: document.getElementById('downloadXlsxTemplateBtn'),
    docDropZone: document.getElementById('docDropZone'),
    docFileNameLabel: document.getElementById('docFileNameLabel'),
    docRawText: document.getElementById('docRawText'),
    analyzeDocBtn: document.getElementById('analyzeDocBtn'),
    docSummaryStrip: document.getElementById('docSummaryStrip'),
    docBatchIdBadge: document.getElementById('docBatchIdBadge'),
    docTotalItems: document.getElementById('docTotalItems'),
    docParsedFilename: document.getElementById('docParsedFilename'),
    docReadyCount: document.getElementById('docReadyCount'),
    docWarningsCount: document.getElementById('docWarningsCount'),
    docErrorsCount: document.getElementById('docErrorsCount'),
    docEstimatedBudget: document.getElementById('docEstimatedBudget'),
    modeReviewBtn: document.getElementById('modeReviewBtn'),
    modeAutoBtn: document.getElementById('modeAutoBtn'),
    budgetCapWrap: document.getElementById('budgetCapWrap'),
    batchBudgetCapInput: document.getElementById('batchBudgetCapInput'),
    exportBatchXlsxBtn: document.getElementById('exportBatchXlsxBtn'),
    orderRequiredBtn: document.getElementById('orderRequiredBtn'),
    docReviewCard: document.getElementById('docReviewCard'),
    docReviewTableBody: document.getElementById('docReviewTableBody'),

    adminUsersCount: document.getElementById('adminUsersCount'),
    adminTotalAuditCount: document.getElementById('adminTotalAuditCount'),
    adminDocsCount: document.getElementById('adminDocsCount'),
    adminPoCount: document.getElementById('adminPoCount'),
    adminSubTabs: document.querySelectorAll('.admin-subtab'),
    auditSearchInput: document.getElementById('auditSearchInput'),
    auditActionFilter: document.getElementById('auditActionFilter'),
    exportAuditCsvBtn: document.getElementById('exportAuditCsvBtn'),
    clearAllDataBtn: document.getElementById('clearAllDataBtn'),
    auditLogsPanel: document.getElementById('auditLogsPanel'),
    usersRegistryPanel: document.getElementById('usersRegistryPanel'),
    purchaseOrdersPanel: document.getElementById('purchaseOrdersPanel'),
    uploadedDocsPanel: document.getElementById('uploadedDocsPanel'),
    auditLogsTableBody: document.getElementById('auditLogsTableBody'),
    usersRegistryTableBody: document.getElementById('usersRegistryTableBody'),
    purchaseOrdersTableBody: document.getElementById('purchaseOrdersTableBody'),
    uploadedDocsTableBody: document.getElementById('uploadedDocsTableBody'),

    restockModal: document.getElementById('restockModal'),
    restockForm: document.getElementById('restockForm'),
    closeModalBtn: document.getElementById('closeModalBtn'),
    cancelModalBtn: document.getElementById('cancelModalBtn'),
    poSkuId: document.getElementById('poSkuId'),
    poProductName: document.getElementById('poProductName'),
    poWarehouse: document.getElementById('poWarehouse'),
    poSupplier: document.getElementById('poSupplier'),
    poCurrentStock: document.getElementById('poCurrentStock'),
    poMaxCapacity: document.getElementById('poMaxCapacity'),
    poUnitPrice: document.getElementById('poUnitPrice'),
    poSuggestedQty: document.getElementById('poSuggestedQty'),
    poOrderQty: document.getElementById('poOrderQty'),
    poTotalCost: document.getElementById('poTotalCost'),

    adjustModal: document.getElementById('adjustModal'),
    adjustForm: document.getElementById('adjustForm'),
    closeAdjustModalBtn: document.getElementById('closeAdjustModalBtn'),
    cancelAdjustModalBtn: document.getElementById('cancelAdjustModalBtn'),
    adjSkuId: document.getElementById('adjSkuId'),
    adjProductName: document.getElementById('adjProductName'),
    adjWarehouse: document.getElementById('adjWarehouse'),
    adjCurrentStock: document.getElementById('adjCurrentStock'),
    adjDeltaQty: document.getElementById('adjDeltaQty'),
    adjPreviewText: document.getElementById('adjPreviewText'),

    addItemModal: document.getElementById('addItemModal'),
    addItemForm: document.getElementById('addItemForm'),
    closeAddItemBtn: document.getElementById('closeAddItemBtn'),
    cancelAddItemBtn: document.getElementById('cancelAddItemBtn'),
    addSkuInput: document.getElementById('addSkuInput'),
    addNameInput: document.getElementById('addNameInput'),
    addCategorySelect: document.getElementById('addCategorySelect'),
    addWarehouseSelect: document.getElementById('addWarehouseSelect'),
    addQtyInput: document.getElementById('addQtyInput'),
    addMaxCapInput: document.getElementById('addMaxCapInput'),
    addReorderInput: document.getElementById('addReorderInput'),
    addPriceInput: document.getElementById('addPriceInput'),
    addSupplierInput: document.getElementById('addSupplierInput'),

    accessDeniedModal: document.getElementById('accessDeniedModal'),
    closeAccessDeniedBtn: document.getElementById('closeAccessDeniedBtn'),
    okAccessDeniedBtn: document.getElementById('okAccessDeniedBtn'),

    docSummaryModal: document.getElementById('docSummaryModal'),
    docSummaryTitle: document.getElementById('docSummaryTitle'),
    docSummaryContent: document.getElementById('docSummaryContent'),
    closeDocSummaryBtn: document.getElementById('closeDocSummaryBtn'),
    okDocSummaryBtn: document.getElementById('okDocSummaryBtn'),

    toastContainer: document.getElementById('toastContainer')
  };

  const inrFormatter = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
  const numFormatter = new Intl.NumberFormat('en-IN');
  const formatCurrency = (amount) => inrFormatter.format(amount || 0);
  const formatNumber = (num) => numFormatter.format(num || 0);

  function escapeHtml(value) {
    return String(value ?? '').replace(/&/g, '&').replace(/</g, '<').replace(/>/g, '>').replace(/"/g, '"');
  }

  function setMultimodalStatus(msg) {
    if (dom.multimodalStatus) dom.multimodalStatus.textContent = msg;
  }

  function getStatusMeta(status) {
    switch (status) {
      case 'Optimal': return { pillClass: 'status-optimal', fillClass: 'fill-optimal' };
      case 'Low Stock': return { pillClass: 'status-low', fillClass: 'fill-warning' };
      case 'Out of Stock': return { pillClass: 'status-critical', fillClass: 'fill-critical' };
      case 'Restock Ordered': return { pillClass: 'status-ordered', fillClass: 'fill-info' };
      default: return { pillClass: 'status-optimal', fillClass: 'fill-optimal' };
    }
  }

  function computeStockStatus(item) {
    if (item.status === 'Restock Ordered') return 'Restock Ordered';
    if (item.currentStock <= 0) return 'Out of Stock';
    if (item.currentStock <= item.reorderPoint) return 'Low Stock';
    return 'Optimal';
  }

  function getScopedItems() {
    const query = state.filters.search.trim().toLowerCase();
    return state.inventory.filter((item) => {
      const matchesWarehouse = state.filters.warehouse === 'All' || item.warehouse === state.filters.warehouse;
      const matchesCategory = state.filters.category === 'All' || item.category === state.filters.category;
      const matchesSearch = !query || item.sku.toLowerCase().includes(query) || item.name.toLowerCase().includes(query) || item.supplier.toLowerCase().includes(query);
      return matchesWarehouse && matchesCategory && matchesSearch;
    });
  }

  function getFilteredItems() {
    const scoped = getScopedItems();
    return state.filters.status === 'All' ? scoped : scoped.filter((i) => i.status === state.filters.status);
  }

  function hasActiveFilters() {
    return state.filters.search.trim() !== '' || state.filters.warehouse !== 'All' || state.filters.category !== 'All' || state.filters.status !== 'All';
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span>${escapeHtml(message)}</span>`;
    dom.toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 3800);
  }

  function triggerRowFlash(sku) {
    state.flashingSkus.add(sku);
    setTimeout(() => state.flashingSkus.delete(sku), 1250);
  }

  let healthChart = null;
  let movementChart = null;

  function initCharts() {
    if (typeof Chart === 'undefined') return;
    Chart.defaults.font.family = "'Inter', 'Segoe UI', system-ui, sans-serif";
    Chart.defaults.color = '#52525B';

    healthChart = new Chart(dom.healthCanvas, {
      type: 'doughnut',
      data: {
        labels: ['Optimal', 'Low Stock', 'Out of Stock', 'Restock Ordered'],
        datasets: [{ data: [0, 0, 0, 0], backgroundColor: ['#166534', '#92400E', '#991B1B', '#334E68'], borderWidth: 2, borderColor: '#FFFFFF', cutout: '68%' }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });

    movementChart = new Chart(dom.movementCanvas, {
      type: 'bar',
      data: {
        labels: MOVEMENT_DAYS,
        datasets: [
          { label: 'Inbound Units', data: [...movementInbound], backgroundColor: '#334E68', borderRadius: 5 },
          { label: 'Outbound Units', data: [...movementOutbound], backgroundColor: '#D4D0C8', borderRadius: 5 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { x: { grid: { display: false } }, y: { beginAtZero: true, ticks: { precision: 0 } } }
      }
    });
  }

  function renderKpis(scopedItems) {
    const totalSkus = scopedItems.length;
    const lowStockCount = scopedItems.filter((i) => i.status === 'Low Stock').length;
    const outOfStockCount = scopedItems.filter((i) => i.status === 'Out of Stock').length;
    const orderedItems = scopedItems.filter((i) => i.status === 'Restock Ordered');
    const pendingValue = orderedItems.reduce((sum, i) => sum + (i.pendingPoValue || 0), 0);

    dom.kpiTotalSkus.textContent = formatNumber(totalSkus);
    dom.kpiTotalSubtext.textContent = state.filters.warehouse === 'All' ? 'Across all regional warehouses' : `Filtered to ${state.filters.warehouse}`;
    dom.kpiLowStock.textContent = formatNumber(lowStockCount);
    dom.kpiOutOfStock.textContent = formatNumber(outOfStockCount);

    const isStaff = state.currentUser && state.currentUser.role === 'Staff';
    if (isStaff) {
      dom.kpiFourthLabel.textContent = 'Items Needing Action';
      dom.kpiFourthBadge.textContent = 'Floor Queue';
      dom.kpiPendingValue.textContent = formatNumber(lowStockCount + outOfStockCount);
      dom.kpiPendingSubtext.textContent = 'Low & out-of-stock SKUs in scope';
    } else {
      dom.kpiFourthLabel.textContent = 'Pending Restock Value';
      dom.kpiFourthBadge.textContent = 'Active POs';
      dom.kpiPendingValue.textContent = formatCurrency(pendingValue);
      dom.kpiPendingSubtext.textContent = `${orderedItems.length} open purchase order${orderedItems.length === 1 ? '' : 's'}`;
    }

    const totalCriticalAll = state.inventory.filter((i) => i.status === 'Out of Stock').length;
    dom.criticalBadge.textContent = totalCriticalAll;
    dom.criticalBadge.classList.toggle('zero', totalCriticalAll === 0);
    dom.kpiLowStockCard.classList.toggle('active-filter', state.filters.status === 'Low Stock');
    dom.kpiOutOfStockCard.classList.toggle('active-filter', state.filters.status === 'Out of Stock');
  }

  function renderCharts(scopedItems) {
    const counts = { Optimal: 0, 'Low Stock': 0, 'Out of Stock': 0, 'Restock Ordered': 0 };
    for (const item of scopedItems) {
      if (Object.prototype.hasOwnProperty.call(counts, item.status)) counts[item.status] += 1;
    }
    dom.healthChartTotal.textContent = `${scopedItems.length} SKUs`;
    if (healthChart) {
      healthChart.data.datasets[0].data = [counts.Optimal, counts['Low Stock'], counts['Out of Stock'], counts['Restock Ordered']];
      healthChart.update('none');
    }
    const legendMeta = [
      { label: 'Optimal', count: counts.Optimal, color: '#166534' },
      { label: 'Low Stock', count: counts['Low Stock'], color: '#92400E' },
      { label: 'Out of Stock', count: counts['Out of Stock'], color: '#991B1B' },
      { label: 'Restock Ordered', count: counts['Restock Ordered'], color: '#334E68' }
    ];
    dom.healthLegend.innerHTML = legendMeta.map((entry) => `
      <div class="legend-item">
        <div class="legend-top"><span class="legend-dot" style="background:${entry.color}"></span><span>${entry.label}</span></div>
        <div class="legend-count tabular-nums">${entry.count}</div>
      </div>`).join('');
    if (movementChart) {
      movementChart.data.datasets[0].data = [...movementInbound];
      movementChart.data.datasets[1].data = [...movementOutbound];
      movementChart.update('none');
    }
  }

  function renderTable(filteredItems) {
    const totalCount = state.inventory.length;
    dom.tableCountText.textContent = `Showing ${filteredItems.length} of ${totalCount} items`;
    dom.inlineResetBtn.classList.toggle('hidden', !hasActiveFilters());

    if (filteredItems.length === 0) {
      dom.inventoryTable.classList.add('hidden');
      dom.emptyState.classList.remove('hidden');
      dom.inventoryTableBody.innerHTML = '';
      dom.emptyAddItemBtn.classList.toggle('hidden', totalCount > 0);
      dom.resetFiltersBtn.classList.toggle('hidden', totalCount === 0);
      return;
    }

    dom.inventoryTable.classList.remove('hidden');
    dom.emptyState.classList.add('hidden');
    const isStaff = state.currentUser && state.currentUser.role === 'Staff';

    dom.inventoryTableBody.innerHTML = filteredItems.map((item) => {
      const meta = getStatusMeta(item.status);
      const pct = Math.min(100, Math.round((item.currentStock / item.maxCapacity) * 100));
      const flashClass = state.flashingSkus.has(item.sku) ? 'row-flash' : '';
      const isOrdered = item.status === 'Restock Ordered';
      const primaryAction = isStaff
        ? `<button type="button" class="btn btn-sm btn-restock" data-adjust-sku="${escapeHtml(item.sku)}">Adjust Stock</button>`
        : `<button type="button" class="btn btn-sm btn-restock" data-restock-sku="${escapeHtml(item.sku)}" ${isOrdered ? 'disabled' : ''}>${isOrdered ? 'Ordered' : 'Restock'}</button>`;
      const deleteAction = `<button type="button" class="btn btn-sm btn-secondary" data-delete-sku="${escapeHtml(item.sku)}" style="margin-left:6px;color:var(--status-critical-text);">Delete</button>`;

      return `
        <tr class="${flashClass}" data-sku="${escapeHtml(item.sku)}">
          <td><div class="sku-cell"><span class="sku-code tabular-nums">${escapeHtml(item.sku)}</span><span class="product-name">${escapeHtml(item.name)}</span></div></td>
          <td><div class="cat-wh-cell"><span class="cat-name">${escapeHtml(item.category)}</span><span class="wh-name">${escapeHtml(item.warehouse)}</span></div></td>
          <td class="qty-cell"><div class="qty-numbers tabular-nums"><span class="qty-current">${formatNumber(item.currentStock)}</span><span class="qty-max">/ ${formatNumber(item.maxCapacity)}</span></div><div class="progress-track"><div class="progress-fill ${meta.fillClass}" style="width:${pct}%"></div></div></td>
          <td class="tabular-nums">${formatNumber(item.reorderPoint)}</td>
          <td class="text-right tabular-nums">${formatCurrency(item.unitPrice)}</td>
          <td><span class="status-pill ${meta.pillClass}"><span class="status-dot"></span>${escapeHtml(item.status)}</span></td>
          <td class="text-right" style="white-space:nowrap;">${primaryAction}${deleteAction}</td>
        </tr>`;
    }).join('');
  }

  function getAuditBadgeClass(action) {
    if (action === 'Failed Login' || action === 'Item Deleted' || action === 'Rejected Rows') return 'status-critical';
    if (action === 'PO Created' || action === 'Sign In' || action === 'Document Analyzed' || action === 'Batch Upload') return 'status-ordered';
    if (action === 'Sign Out' || action === 'Validation Warning') return 'status-low';
    return 'status-optimal';
  }

  function renderActivityFeed() {
    const logs = window.BtpStore ? window.BtpStore.getAuditLogs() : [];
    const recent = logs.slice(0, 20);
    dom.activityCount.textContent = recent.length;
    if (!recent.length) {
      dom.activityFeedList.innerHTML = `<li class="activity-item" style="text-align:center;color:var(--text-muted);">No activity recorded yet.</li>`;
      return;
    }
    dom.activityFeedList.innerHTML = recent.map((act) => {
      const timeStr = new Date(act.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      return `<li class="activity-item"><div class="activity-item-top"><span class="activity-tag ${getAuditBadgeClass(act.action)}">${escapeHtml(act.action)}</span><span class="activity-time tabular-nums">${timeStr}</span></div><div class="activity-msg"><strong>${escapeHtml(act.actor)}</strong>: ${escapeHtml(act.details)}</div></li>`;
    }).join('');
  }

  function renderAll() {
    const scopedItems = getScopedItems();
    const filteredItems = getFilteredItems();
    renderKpis(scopedItems);
    renderCharts(scopedItems);
    renderTable(filteredItems);
    renderActivityFeed();
  }

  // =========================================================================
  // Generic Multimodal Extraction & Dynamic Order Calculation Engine
  // =========================================================================
  function normalizeSpokenNumbers(text) {
    return String(text || '').replace(
      /\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[-\s]+(one|two|three|four|five|six|seven|eight|nine))?\b/gi,
      (_, t, o) => String(NUMBER_WORDS[t.toLowerCase()] + (o ? NUMBER_WORDS[o.toLowerCase()] : 0))
    );
  }

  function parseFreeformProcurementText(rawText, sourceType) {
    const lines = normalizeSpokenNumbers(rawText)
      .split(/\r?\n|;\s*/)
      .map((l) => l.replace(/^[-*•\d.)\s]+/, '').trim())
      .filter((l) => /\d/.test(l) && l.length > 5);

    return lines.map((line) => {
      const skuMatch = line.match(/\b([A-Z]{2,6}[-_]\d{2,8})\b/);
      const priceMatch = line.match(/(?:₹|rs\.?|inr|\$|€|@|price|rate|cost)\s*(?:is|of|around|:)?\s*([\d,]+(?:\.\d{1,2})?)/i);
      const qtyMatch = line.match(/\b(\d{1,6})\s*(?:units?|pcs?|pieces?|nos?|tubes?|boxes?|sets?|rolls?|qty)?\b/i);
      const whMatch = line.match(/(?:for|to|at|in)\s+([A-Za-z][A-Za-z\s]{2,24}?(?:hub|warehouse|plant|depot|store|center|centre))/i);
      const supMatch = line.match(/(?:from|supplier|vendor|by)\s*[:\-]?\s*([A-Z][A-Za-z0-9\s&.,-]{1,30}?)(?=[.,;]|$|\s+(?:at|rate|price|for|to|₹|rs))/i);
      const reorderMatch = line.match(/(?:reorder|min(?:imum)?\s*stock|threshold)\s*(?:is|level|point|:)?\s*(\d+)/i);

      return {
        sku: skuMatch ? skuMatch[1].toUpperCase() : '',
        productName: line.replace(skuMatch ? skuMatch[0] : '', '').replace(priceMatch ? priceMatch[0] : '', '').trim().slice(0, 72),
        warehouse: whMatch ? whMatch[1].trim() : '',
        quantity: qtyMatch ? Number(qtyMatch[1]) : null,
        unitPrice: priceMatch ? Number(priceMatch[1].replace(/,/g, '')) : null,
        supplier: supMatch ? supMatch[1].trim() : '',
        reorderPoint: reorderMatch ? Number(reorderMatch[1]) : null,
        currentStock: null,
        confidence: skuMatch ? 0.85 : 0.65,
        sourceType,
        notes: line
      };
    });
  }

  async function extractProcurementRows({ sourceType, file = null, text = '' }) {
    if (sourceType === 'voice') return parseFreeformProcurementText(text, 'voice');

    if (sourceType === 'image' && file) {
      if (!window.Tesseract) throw new Error('Tesseract.js is not loaded.');
      const { data } = await window.Tesseract.recognize(file, 'eng');
      return parseFreeformProcurementText(data.text || '', 'image');
    }

    if (sourceType === 'document' && file) {
      const ext = file.name.split('.').pop().toLowerCase();
      if ((ext === 'xlsx' || ext === 'xls' || ext === 'csv') && typeof XLSX !== 'undefined') {
        const buf = await file.arrayBuffer();
        const wb = XLSX.read(buf, { type: 'array' });
        const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: '' });
        return rows.map((r) => ({
          sku: String(r.sku || r.SKU || r.material || '').trim().toUpperCase(),
          productName: String(r.productName || r.name || r.product || r.item || '').trim(),
          warehouse: String(r.warehouse || r.hub || '').trim(),
          quantity: Number(r.quantity ?? r.qty ?? 0) || null,
          unitPrice: Number(r.unitPrice ?? r.price ?? r.rate ?? 0) || null,
          supplier: String(r.supplier || r.vendor || '').trim(),
          reorderPoint: Number(r.reorderPoint ?? r.reorder ?? 0) || null,
          currentStock: Number(r.currentStock ?? r.stock ?? 0) || null,
          confidence: 0.95,
          sourceType: 'document',
          notes: ''
        }));
      }
      if (ext === 'pdf' && window.pdfjsLib) {
        const buf = await file.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
        let combined = '';
        for (let p = 1; p <= pdf.numPages; p++) {
          const page = await pdf.getPage(p);
          const content = await page.getTextContent();
          combined += content.items.map((i) => i.str).join(' ') + '\n';
        }
        return parseFreeformProcurementText(combined, 'document');
      }
      return parseFreeformProcurementText(await file.text(), 'document');
    }
    return [];
  }

  function computeOrderRecommendations(rows, inventory) {
    const seenSkus = new Set();
    return rows.map((row) => {
      const sku = row.sku === '(MISSING)' ? '' : String(row.sku || '').trim().toUpperCase();
      const nameLower = String(row.productName || '').trim().toLowerCase();
      const match = inventory.find((i) =>
        (sku && i.sku.toUpperCase() === sku) ||
        (!sku && nameLower && i.name.toLowerCase().includes(nameLower))
      );

      const currentStock = row.currentStock ?? match?.currentStock ?? null;
      const reorderPoint = row.reorderPoint ?? match?.reorderPoint ?? null;
      const unitPrice = row.unitPrice ?? match?.unitPrice ?? 0;
      let orderQty = (row.orderQty ?? row.quantity ?? 0);
      orderQty = Number.isFinite(Number(orderQty)) && Number(orderQty) > 0 ? Math.round(Number(orderQty)) : 0;

      if (currentStock !== null && reorderPoint !== null && currentStock < reorderPoint) {
        orderQty = Math.max(orderQty, Math.ceil(reorderPoint * 1.5 - currentStock));
      }

      const flags = [];
      if (!sku) flags.push('MISSING_SKU');
      else if (seenSkus.has(sku)) flags.push('DUPLICATE_SKU');
      else if (match && row.unitPrice && match.unitPrice && Number(row.unitPrice) !== Number(match.unitPrice)) {
        flags.push('PRICE_MISMATCH');
      } else if (!match) flags.push('NEW_SKU');
      else flags.push('VALID_SHORTAGE');

      if (sku) seenSkus.add(sku);
      if (!orderQty || orderQty <= 0 || !unitPrice || unitPrice <= 0) flags.push('INVALID_ROW');

      const blocked = flags.includes('MISSING_SKU') || flags.includes('INVALID_ROW');
      return {
        sku: sku || '(MISSING)',
        productName: row.productName || '(Missing Product Name)',
        warehouse: row.warehouse || match?.warehouse || 'Chennai Hub',
        supplier: row.supplier || match?.supplier || '',
        reorderPoint: reorderPoint ?? 20,
        currentStock: currentStock ?? 0,
        orderQty,
        unitPrice,
        flags,
        flag: flags[0],
        badgeClass: blocked ? 'status-critical' : flags.includes('NEW_SKU') ? 'status-ordered' : 'status-optimal',
        selected: row._isInitial ? !blocked : (Boolean(row.selected) && !blocked),
        _isInitial: false
      };
    });
  }

  function syncAutoOrderGuard() {
    const blocked = state.docAnalysis.items.some((i) => (i.flags || [i.flag]).some((f) => f === 'MISSING_SKU' || f === 'INVALID_ROW'));
    dom.modeAutoBtn.disabled = blocked;
    if (blocked && state.docAnalysis.orderMode === 'auto') setBatchOrderMode('review');
  }

  function downloadBulkTemplate(format) {
    const headers = ['sku', 'productName', 'warehouse', 'quantity', 'unitPrice', 'supplier', 'reorderPoint'];
    if (format === 'xlsx' && typeof XLSX !== 'undefined') {
      const ws = XLSX.utils.aoa_to_sheet([headers]);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'BulkOrder');
      XLSX.writeFile(wb, 'stockpulse-bulk-order-template.xlsx');
      showToast('Downloaded Excel template (.xlsx)');
      return;
    }
    downloadCsv('stockpulse-bulk-order-template.csv', [headers.join(',')]);
    showToast('Downloaded CSV template (.csv)');
  }

  function exportReviewedBatchXlsx() {
    if (typeof XLSX === 'undefined' || !state.docAnalysis.items.length) return;
    const rows = state.docAnalysis.items.map((r) => ({
      SKU: r.sku === '(MISSING)' ? '' : r.sku,
      ProductName: r.productName,
      Warehouse: r.warehouse,
      Supplier: r.supplier,
      CurrentStock: r.currentStock,
      ReorderPoint: r.reorderPoint,
      OrderQty: r.orderQty,
      UnitPrice: r.unitPrice,
      LineTotal: r.orderQty * r.unitPrice,
      Flags: (r.flags || [r.flag]).join(', '),
      SourceType: state.docAnalysis.sourceType
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'ReviewedOrder');
    const fileName = `stockpulse-batch-${state.docAnalysis.batchId || Date.now()}.xlsx`;
    XLSX.writeFile(wb, fileName);
    window.BtpStore?.logAudit({
      action: 'Document Analyzed',
      actor: state.currentUser?.displayName || 'Manager',
      actorRole: state.currentUser?.role || 'Manager',
      targetSku: fileName,
      warehouse: 'All Warehouses',
      details: `Exported ${rows.length} reviewed rows to ${fileName}.`
    });
    showToast(`Exported ${fileName}`);
  }

  async function runMultimodalExtraction(sourceType, file = null, text = '') {
    try {
      setMultimodalStatus(`Extracting from ${sourceType}...`);
      const extracted = await extractProcurementRows({ sourceType, file, text });
      const batchId = `BATCH-${Date.now().toString().slice(-6)}`;
      const fileName = file?.name || `${sourceType}-${new Date().toISOString().slice(0, 10)}`;
      const analyzed = computeOrderRecommendations(extracted.map((r) => ({ ...r, _isInitial: true })), state.inventory);

      state.docAnalysis = { batchId, fileName, sourceType, orderMode: 'review', items: analyzed };
      setBatchOrderMode('review');

      const actor = state.currentUser?.displayName || 'Manager';
      const role = state.currentUser?.role || 'Manager';
      if (window.BtpStore) {
        window.BtpStore.recordDocument({
          batchId,
          fileName,
          uploadedBy: actor,
          role,
          totalRows: analyzed.length,
          status: 'Validated',
          itemsParsed: analyzed.length,
          posGenerated: 0,
          totalBudget: 0,
          itemsSummary: `${sourceType.toUpperCase()} batch (${analyzed.length} rows)`
        });
        window.BtpStore.logAudit({
          action: 'Batch Upload',
          actor,
          actorRole: role,
          targetSku: `${batchId} (${fileName})`,
          warehouse: 'All Warehouses',
          details: `Extracted ${analyzed.length} rows from ${sourceType} input "${fileName}".`
        });
        renderActivityFeed();
      }

      renderDocumentAnalysis();
      setMultimodalStatus(`Extracted ${analyzed.length} rows from ${sourceType}. Review, export .xlsx, and commit.`);
      showToast(`Extracted ${analyzed.length} rows (${batchId})`);
    } catch (err) {
      setMultimodalStatus(`Extraction error: ${err.message}`);
      showToast(`Extraction error: ${err.message}`);
    }
  }

  function updateDocSummaryStats() {
    const items = state.docAnalysis.items;
    const ready = items.filter((i) => !(i.flags || [i.flag]).includes('INVALID_ROW') && !(i.flags || [i.flag]).includes('MISSING_SKU')).length;
    const warnings = items.filter((i) => (i.flags || [i.flag]).some((f) => ['MISSING_SKU', 'DUPLICATE_SKU', 'PRICE_MISMATCH'].includes(f))).length;
    const errors = items.filter((i) => (i.flags || [i.flag]).includes('INVALID_ROW')).length;
    const activeRows = state.docAnalysis.orderMode === 'auto'
      ? items.filter((i) => !(i.flags || [i.flag]).includes('INVALID_ROW') && !(i.flags || [i.flag]).includes('MISSING_SKU'))
      : items.filter((i) => i.selected && !(i.flags || [i.flag]).includes('INVALID_ROW') && !(i.flags || [i.flag]).includes('MISSING_SKU'));

    dom.docBatchIdBadge.textContent = state.docAnalysis.batchId || 'Batch';
    dom.docTotalItems.textContent = formatNumber(items.length);
    dom.docParsedFilename.textContent = state.docAnalysis.fileName || 'Manual Input';
    dom.docReadyCount.textContent = formatNumber(ready);
    dom.docWarningsCount.textContent = formatNumber(warnings);
    dom.docErrorsCount.textContent = formatNumber(errors);
    dom.docEstimatedBudget.textContent = formatCurrency(activeRows.reduce((sum, i) => sum + i.orderQty * i.unitPrice, 0));
    syncAutoOrderGuard();
  }

  function setBatchOrderMode(mode) {
    state.docAnalysis.orderMode = mode;
    const isAuto = mode === 'auto';
    dom.modeReviewBtn.classList.toggle('active', !isAuto);
    dom.modeAutoBtn.classList.toggle('active', isAuto);
    dom.budgetCapWrap.classList.toggle('hidden', !isAuto);
    dom.orderRequiredBtn.textContent = isAuto ? 'Run Auto-Order' : 'Create Purchase Orders';
    updateDocSummaryStats();
  }

  function renderDocumentAnalysis() {
    const items = state.docAnalysis.items;
    dom.docSummaryStrip.classList.remove('hidden');
    dom.docReviewCard.classList.remove('hidden');
    updateDocSummaryStats();

    const catalogOptions = state.inventory.map((i) => `<option value="${escapeHtml(i.sku)}">${escapeHtml(i.sku)} — ${escapeHtml(i.name)}</option>`).join('');

    dom.docReviewTableBody.innerHTML = items.map((item, idx) => {
      const flags = item.flags || [item.flag];
      const blocked = flags.includes('INVALID_ROW') || flags.includes('MISSING_SKU');
      const badges = flags.map((f) => `<span class="status-pill ${f === 'INVALID_ROW' || f === 'MISSING_SKU' ? 'status-critical' : 'status-ordered'}">${escapeHtml(f)}</span>`).join('');
      const matchSelect = flags.includes('MISSING_SKU')
        ? `<select class="mm-match-select" data-doc-match="${idx}"><option value="">Match SKU...</option>${catalogOptions}</select>`
        : '';

      return `
        <tr>
          <td><input type="checkbox" class="doc-row-check" data-doc-idx="${idx}" ${item.selected ? 'checked' : ''} ${blocked ? 'disabled' : ''} /></td>
          <td><div class="sku-cell"><span class="sku-code tabular-nums">${escapeHtml(item.sku)}</span><span class="product-name">${escapeHtml(item.productName)}</span>${matchSelect}</div></td>
          <td>${escapeHtml(item.warehouse)}</td>
          <td><input type="text" class="doc-supplier-input" data-doc-supplier="${idx}" value="${escapeHtml(item.supplier)}" /></td>
          <td><div class="doc-flag-stack">${badges}</div></td>
          <td class="text-right tabular-nums">${formatNumber(item.currentStock)}</td>
          <td class="text-right"><input type="number" class="doc-qty-input tabular-nums" data-doc-qty="${idx}" min="0" value="${item.orderQty}" /></td>
          <td class="text-right tabular-nums">${formatCurrency(item.unitPrice)}</td>
          <td class="text-right tabular-nums" id="docLineTotal-${idx}">${formatCurrency(item.orderQty * item.unitPrice)}</td>
        </tr>`;
    }).join('');
  }

  function handleOrderRequiredItems() {
    const items = state.docAnalysis.items;
    const isAuto = state.docAnalysis.orderMode === 'auto';
    const budgetCap = isAuto ? parseFloat(dom.batchBudgetCapInput.value) || Infinity : Infinity;

    const candidates = items.filter((i) => {
      const flags = i.flags || [i.flag];
      const valid = !flags.includes('INVALID_ROW') && !flags.includes('MISSING_SKU') && i.orderQty > 0 && i.unitPrice > 0;
      return isAuto ? valid : (i.selected && valid);
    });

    if (!candidates.length) {
      showToast('No valid rows ready to commit. Match missing SKUs or fix quantities/prices.');
      return;
    }

    const orderedRows = [];
    let runningBudget = 0;
    for (const row of candidates) {
      const total = row.orderQty * row.unitPrice;
      if (runningBudget + total <= budgetCap) {
        orderedRows.push(row);
        runningBudget += total;
      }
    }

    const actor = state.currentUser?.displayName || 'Manager';
    const role = state.currentUser?.role || 'Manager';
    const batchId = state.docAnalysis.batchId || `BATCH-${Date.now().toString().slice(-6)}`;

    orderedRows.forEach((row) => {
      const poNumber = String(state.nextPoNumber++);
      const poValue = row.orderQty * row.unitPrice;
      let invItem = state.inventory.find((i) => i.sku.toUpperCase() === row.sku);
      if (!invItem) {
        invItem = {
          sku: row.sku,
          name: row.productName,
          category: 'Electronics',
          warehouse: row.warehouse,
          supplier: row.supplier,
          currentStock: 0,
          maxCapacity: Math.max(100, row.orderQty * 2),
          reorderPoint: row.reorderPoint || 20,
          unitPrice: row.unitPrice,
          status: 'Restock Ordered',
          pendingPoValue: poValue,
          pendingPoQty: row.orderQty,
          poNumber
        };
        state.inventory.unshift(invItem);
      } else {
        invItem.status = 'Restock Ordered';
        invItem.supplier = row.supplier || invItem.supplier;
        invItem.pendingPoValue = (invItem.pendingPoValue || 0) + poValue;
        invItem.pendingPoQty = (invItem.pendingPoQty || 0) + row.orderQty;
        invItem.poNumber = poNumber;
      }
      movementInbound[movementInbound.length - 1] += row.orderQty;

      window.BtpStore?.recordPurchaseOrder({
        poNumber,
        batchId,
        sku: row.sku,
        product: row.productName,
        quantity: row.orderQty,
        totalCost: poValue,
        orderedBy: actor,
        source: `${state.docAnalysis.sourceType} (${batchId})`
      });
      window.BtpStore?.logAudit({
        action: 'PO Created',
        actor,
        actorRole: role,
        targetSku: `${row.sku} / PO #${poNumber}`,
        warehouse: row.warehouse,
        details: `Batch ${batchId}: Ordered ${formatNumber(row.orderQty)} units (${formatCurrency(poValue)}).`
      });
    });

    window.BtpStore?.saveInventory(state.inventory);
    window.BtpStore?.updateDocumentBatch(batchId, {
      status: 'Completed',
      posGenerated: orderedRows.length,
      totalBudget: runningBudget,
      itemsSummary: orderedRows.map((s) => `${s.sku} (${s.orderQty})`).join(', ')
    });

    renderAll();
    showToast(`Created ${orderedRows.length} PO(s) totaling ${formatCurrency(runningBudget)}`);
  }

  // Remaining workspace, auth & modal handlers
  function switchWorkspaceView(viewName) {
    const role = state.currentUser ? state.currentUser.role : 'Staff';
    if (viewName === 'admin' && role !== 'Admin') { dom.accessDeniedModal.classList.remove('hidden'); return; }
    if (viewName === 'documents' && role === 'Staff') viewName = 'dashboard';
    state.activeView = viewName;
    dom.dashboardView.classList.toggle('hidden', viewName !== 'dashboard');
    dom.documentsView.classList.toggle('hidden', viewName !== 'documents');
    dom.adminAuditView.classList.toggle('hidden', viewName !== 'admin');
    dom.navDashboardBtn.classList.toggle('active', viewName === 'dashboard');
    dom.navDocumentsBtn.classList.toggle('active', viewName === 'documents');
    dom.navAdminBtn.classList.toggle('active', viewName === 'admin');
    if (viewName === 'admin') renderAdminAuditView();
  }

  function switchAdminSubTab(tabName) {
    state.activeAdminTab = tabName;
    dom.adminSubTabs.forEach((btn) => btn.classList.toggle('active', btn.dataset.adminTab === tabName));
    dom.auditLogsPanel.classList.toggle('hidden', tabName !== 'audit');
    dom.usersRegistryPanel.classList.toggle('hidden', tabName !== 'users');
    dom.purchaseOrdersPanel.classList.toggle('hidden', tabName !== 'pos');
    dom.uploadedDocsPanel.classList.toggle('hidden', tabName !== 'docs');
    renderAdminAuditView();
  }

  function renderAdminAuditView() {
    if (!window.BtpStore) return;
    const logs = window.BtpStore.getAuditLogs();
    const users = window.BtpStore.getUsers();
    const pos = window.BtpStore.getPurchaseOrders();
    const docs = window.BtpStore.getDocuments();
    dom.adminUsersCount.textContent = formatNumber(users.length);
    dom.adminTotalAuditCount.textContent = formatNumber(logs.length);
    dom.adminDocsCount.textContent = formatNumber(docs.length);
    dom.adminPoCount.textContent = formatNumber(pos.length);

    const q = (dom.auditSearchInput.value || '').trim().toLowerCase();
    const f = dom.auditActionFilter.value;

    dom.auditLogsTableBody.innerHTML = logs.filter((l) => (f === 'All' || (f.startsWith('Role:') ? l.actorRole === f.slice(5) : l.action === f)) && (!q || JSON.stringify(l).toLowerCase().includes(q)))
      .map((l) => `<tr><td class="tabular-nums">${new Date(l.timestamp).toLocaleString('en-IN')}</td><td><span class="status-pill ${getAuditBadgeClass(l.action)}">${escapeHtml(l.action)}</span></td><td><strong>${escapeHtml(l.actor)}</strong></td><td>${escapeHtml(l.actorRole)}</td><td class="tabular-nums">${escapeHtml(l.targetSku || '-')}</td><td>${escapeHtml(l.details)}</td></tr>`).join('');

    dom.usersRegistryTableBody.innerHTML = users.map((u) => `<tr><td><strong>${escapeHtml(u.displayName)}</strong></td><td>${escapeHtml(u.username)}</td><td>${escapeHtml(u.roleLabel)}</td><td>${escapeHtml(u.warehouse)}</td><td class="tabular-nums">${u.createdAt ? new Date(u.createdAt).toLocaleString('en-IN') : '-'}</td><td class="tabular-nums">${u.lastLogin ? new Date(u.lastLogin).toLocaleString('en-IN') : 'Never'}</td></tr>`).join('');
    dom.purchaseOrdersTableBody.innerHTML = pos.map((po) => `<tr><td class="tabular-nums"><strong>PO #${escapeHtml(po.poNumber)}</strong></td><td class="tabular-nums">${escapeHtml(po.sku)}</td><td>${escapeHtml(po.product || '-')}</td><td class="text-right tabular-nums">${formatNumber(po.quantity)}</td><td class="text-right tabular-nums">${formatCurrency(po.totalCost)}</td><td>${escapeHtml(po.orderedBy)}</td><td>${escapeHtml(po.source || '-')}</td><td class="tabular-nums">${new Date(po.createdAt).toLocaleString('en-IN')}</td><td>${escapeHtml(po.status || 'Open')}</td></tr>`).join('');
    dom.uploadedDocsTableBody.innerHTML = docs.map((d) => `<tr><td class="tabular-nums"><strong>${escapeHtml(d.batchId || d.id)}</strong></td><td>${escapeHtml(d.fileName)}</td><td>${escapeHtml(d.uploadedBy)}</td><td>${escapeHtml(d.role || 'Manager')}</td><td class="tabular-nums">${new Date(d.uploadedAt).toLocaleString('en-IN')}</td><td>${escapeHtml(d.status || 'Validated')}</td><td class="text-right tabular-nums">${formatNumber(d.itemsParsed)}</td><td class="text-right tabular-nums">${formatNumber(d.posGenerated)}</td><td class="text-right"><button type="button" class="btn btn-sm btn-secondary" data-view-doc="${escapeHtml(d.id)}">View</button></td></tr>`).join('');
  }

  function downloadCsv(filename, csvLines) {
    const blob = new Blob([csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function applyRoleWorkspaceConfig(user) {
    const isStaff = user.role === 'Staff';
    const isAdmin = user.role === 'Admin';
    if (window.BtpStore) state.inventory = window.BtpStore.getInventory().map((i) => ({ ...i }));
    dom.navDocumentsBtn.classList.toggle('hidden', isStaff);
    dom.navAdminBtn.classList.toggle('hidden', !isAdmin);
    dom.staffDocReadOnlyNotice.classList.toggle('hidden', !isStaff);
    dom.docUploadCard.classList.toggle('hidden', isStaff);
    dom.roleContextPill.textContent = isAdmin ? 'Admin · Governance' : isStaff ? 'Staff · Floor Ops' : 'Manager · Procurement';
    dom.roleContextText.textContent = isStaff ? `Scoped to ${user.warehouse}.` : 'Use Voice, Photo, or Documents to analyze, export .xlsx, and create POs.';
  }

  function applySession(user) {
    state.currentUser = user;
    dom.shellUserAvatar.textContent = user.initials;
    dom.shellUserName.textContent = user.displayName;
    dom.shellUserRole.textContent = user.roleLabel;
    applyRoleWorkspaceConfig(user);
    dom.loginView.classList.add('hidden');
    dom.appView.classList.remove('hidden');
    if (!state.chartsInitialized) { initCharts(); state.chartsInitialized = true; }
    switchWorkspaceView('dashboard');
    renderAll();
  }

  function bindEvents() {
    dom.tabSignInBtn.addEventListener('click', () => {
      dom.tabSignInBtn.classList.add('active'); dom.tabSignUpBtn.classList.remove('active');
      dom.loginForm.classList.remove('hidden'); dom.signUpForm.classList.add('hidden');
    });
    dom.tabSignUpBtn.addEventListener('click', () => {
      dom.tabSignUpBtn.classList.add('active'); dom.tabSignInBtn.classList.remove('active');
      dom.signUpForm.classList.remove('hidden'); dom.loginForm.classList.add('hidden');
    });

    dom.loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const res = window.BtpStore?.authenticate(dom.loginUsername.value, dom.loginPassword.value);
      if (!res?.ok) { dom.loginError.textContent = res?.error || 'Sign-in failed'; dom.loginError.classList.remove('hidden'); return; }
      applySession(res.user);
    });

    dom.signUpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (dom.regPassword.value !== dom.regConfirmPassword.value) return;
      const res = window.BtpStore?.registerUser({
        fullName: dom.regFullName.value, email: dom.regEmail.value, password: dom.regPassword.value,
        role: dom.regRole.value, warehouse: dom.regWarehouse.value
      });
      if (res?.ok) applySession(res.user);
    });

    dom.signOutBtn.addEventListener('click', () => {
      window.BtpStore?.clearSession();
      state.currentUser = null;
      dom.appView.classList.add('hidden');
      dom.loginView.classList.remove('hidden');
    });

    dom.navDashboardBtn.addEventListener('click', () => switchWorkspaceView('dashboard'));
    dom.navDocumentsBtn.addEventListener('click', () => switchWorkspaceView('documents'));
    dom.navAdminBtn.addEventListener('click', () => switchWorkspaceView('admin'));
    dom.adminSubTabs.forEach((b) => b.addEventListener('click', () => switchAdminSubTab(b.dataset.adminTab)));
    dom.auditSearchInput.addEventListener('input', renderAdminAuditView);
    dom.auditActionFilter.addEventListener('change', renderAdminAuditView);

    // Voice recognition
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;
    if (SpeechRec) {
      recognition = new SpeechRec();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.onresult = (e) => {
        dom.docRawText.value = Array.from(e.results).map((r) => r[0].transcript).join(' ');
      };
      dom.voiceRecordBtn.addEventListener('click', () => {
        recognition.start();
        dom.voiceRecordBtn.disabled = true;
        dom.voiceStopBtn.disabled = false;
        setMultimodalStatus('Recording voice note...');
      });
      dom.voiceStopBtn.addEventListener('click', () => {
        recognition.stop();
        dom.voiceRecordBtn.disabled = false;
        dom.voiceStopBtn.disabled = true;
        runMultimodalExtraction('voice', null, dom.docRawText.value);
      });
    } else {
      dom.voiceRecordBtn.disabled = true;
    }

    // Photo OCR
    dom.browsePhotoBtn.addEventListener('click', () => dom.photoFileInput.click());
    dom.photoFileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      dom.photoFileLabel.textContent = file.name;
      runMultimodalExtraction('image', file);
    });

    // Document intake
    dom.browseDocBtn.addEventListener('click', () => dom.docFileInput.click());
    dom.docDropZone.addEventListener('click', () => dom.docFileInput.click());
    dom.docFileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      dom.docFileNameLabel.textContent = file.name;
      runMultimodalExtraction('document', file);
    });

    dom.downloadCsvTemplateBtn.addEventListener('click', () => downloadBulkTemplate('csv'));
    dom.downloadXlsxTemplateBtn.addEventListener('click', () => downloadBulkTemplate('xlsx'));
    dom.analyzeDocBtn.addEventListener('click', () => runMultimodalExtraction(state.docAnalysis.sourceType || 'voice', null, dom.docRawText.value));
    dom.exportBatchXlsxBtn.addEventListener('click', exportReviewedBatchXlsx);
    dom.modeReviewBtn.addEventListener('click', () => setBatchOrderMode('review'));
    dom.modeAutoBtn.addEventListener('click', () => setBatchOrderMode('auto'));
    dom.orderRequiredBtn.addEventListener('click', handleOrderRequiredItems);

    dom.docReviewTableBody.addEventListener('change', (e) => {
      const matchSel = e.target.closest('[data-doc-match]');
      if (matchSel && matchSel.value) {
        const idx = Number(matchSel.dataset.docMatch);
        const inv = state.inventory.find((i) => i.sku === matchSel.value);
        if (inv && state.docAnalysis.items[idx]) {
          state.docAnalysis.items[idx].sku = inv.sku;
          state.docAnalysis.items[idx].productName = inv.name;
          state.docAnalysis.items[idx].currentStock = inv.currentStock;
          state.docAnalysis.items[idx].reorderPoint = inv.reorderPoint;
          if (!state.docAnalysis.items[idx].unitPrice) state.docAnalysis.items[idx].unitPrice = inv.unitPrice;
          state.docAnalysis.items = computeOrderRecommendations(state.docAnalysis.items, state.inventory);
          renderDocumentAnalysis();
        }
        return;
      }
      const cb = e.target.closest('[data-doc-idx]');
      if (cb) {
        state.docAnalysis.items[Number(cb.dataset.docIdx)].selected = cb.checked;
        updateDocSummaryStats();
      }
    });

    dom.docReviewTableBody.addEventListener('input', (e) => {
      const qtyInput = e.target.closest('[data-doc-qty]');
      const supInput = e.target.closest('[data-doc-supplier]');
      if (!qtyInput && !supInput) return;
      const idx = Number((qtyInput || supInput).dataset[qtyInput ? 'docQty' : 'docSupplier']);
      const row = state.docAnalysis.items[idx];
      if (!row) return;
      if (qtyInput) row.orderQty = Math.max(0, Number(qtyInput.value) || 0);
      if (supInput) row.supplier = supInput.value;
      state.docAnalysis.items = computeOrderRecommendations(state.docAnalysis.items, state.inventory);
      const totalEl = document.getElementById(`docLineTotal-${idx}`);
      if (totalEl) totalEl.textContent = formatCurrency(state.docAnalysis.items[idx].orderQty * state.docAnalysis.items[idx].unitPrice);
      updateDocSummaryStats();
    });

    // Dashboard filters & modals
    dom.openAddItemBtn.addEventListener('click', () => dom.addItemModal.classList.remove('hidden'));
    dom.emptyAddItemBtn.addEventListener('click', () => dom.addItemModal.classList.remove('hidden'));
    dom.closeAddItemBtn.addEventListener('click', () => dom.addItemModal.classList.add('hidden'));
    dom.cancelAddItemBtn.addEventListener('click', () => dom.addItemModal.classList.add('hidden'));
    dom.addItemForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const item = {
        sku: dom.addSkuInput.value.trim().toUpperCase(),
        name: dom.addNameInput.value.trim(),
        category: dom.addCategorySelect.value,
        warehouse: dom.addWarehouseSelect.value,
        currentStock: Number(dom.addQtyInput.value) || 0,
        maxCapacity: Number(dom.addMaxCapInput.value) || 100,
        reorderPoint: Number(dom.addReorderInput.value) || 20,
        unitPrice: Number(dom.addPriceInput.value) || 1,
        supplier: dom.addSupplierInput.value.trim(),
        status: 'Optimal',
        pendingPoValue: 0,
        pendingPoQty: 0
      };
      item.status = computeStockStatus(item);
      state.inventory.unshift(item);
      window.BtpStore?.saveInventory(state.inventory);
      dom.addItemModal.classList.add('hidden');
      renderAll();
    });

    dom.closeAccessDeniedBtn.addEventListener('click', () => dom.accessDeniedModal.classList.add('hidden'));
    dom.okAccessDeniedBtn.addEventListener('click', () => dom.accessDeniedModal.classList.add('hidden'));
    dom.closeDocSummaryBtn.addEventListener('click', () => dom.docSummaryModal.classList.add('hidden'));
    dom.okDocSummaryBtn.addEventListener('click', () => dom.docSummaryModal.classList.add('hidden'));
    dom.toggleActivityBtn.addEventListener('click', () => dom.activityPanel.classList.toggle('collapsed'));
  }

  function init() {
    bindEvents();
    const session = window.BtpStore?.getSession();
    if (session) applySession(session);
    else { dom.loginView.classList.remove('hidden'); dom.appView.classList.add('hidden'); }
  }

  document.addEventListener('DOMContentLoaded', init);
})();