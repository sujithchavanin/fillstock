(() => {
  'use strict';

  const MOVEMENT_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'];
  const movementInbound = [0, 0, 0, 0, 0, 0, 0];
  const movementOutbound = [0, 0, 0, 0, 0, 0, 0];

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
      sourceType: 'spreadsheet',
      orderMode: 'review',
      imageDataUrl: null,
      imageQuality: null,
      memoMeta: {
        docTitle: '',
        docDate: '',
        sender: '',
        department: '',
        defaultHub: '',
        approvalSigner: '',
        approvalDate: '',
        statedTotal: '',
        overrideReason: ''
      },
      items: [],
      blockers: [],
      activeLinkIdx: null
    }
  };

  const dom = {
    // Auth
    loginView: document.getElementById('loginView'),
    loginCard: document.getElementById('loginCard'),
    tabSignInBtn: document.getElementById('tabSignInBtn'),
    tabSignUpBtn: document.getElementById('tabSignUpBtn'),
    heroAuthSwitchBtn: document.getElementById('heroAuthSwitchBtn'),
    heroInlineSwitchBtn: document.getElementById('heroInlineSwitchBtn'),
    heroSwitchPrompt: document.getElementById('heroSwitchPrompt'),
    authHeroSubtitle: document.getElementById('authHeroSubtitle'),
    authDots: document.querySelectorAll('.auth-dot'),
    heroNavLinks: document.querySelectorAll('[data-hero-tab]'),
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

    // Shell & Navigation
    appView: document.getElementById('appView'),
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

    // Dashboard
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

    // Documents & Intake
    staffDocReadOnlyNotice: document.getElementById('staffDocReadOnlyNotice'),
    docUploadCard: document.getElementById('docUploadCard'),
    docFileInput: document.getElementById('docFileInput'),
    photoCameraInput: document.getElementById('photoCameraInput'),
    cameraCaptureBtn: document.getElementById('cameraCaptureBtn'),
    browseDocBtn: document.getElementById('browseDocBtn'),
    downloadCsvTemplateBtn: document.getElementById('downloadCsvTemplateBtn'),
    downloadXlsxTemplateBtn: document.getElementById('downloadXlsxTemplateBtn'),
    docDropZone: document.getElementById('docDropZone'),
    docFileNameLabel: document.getElementById('docFileNameLabel'),
    intakeBreadcrumbBar: document.getElementById('intakeBreadcrumbBar'),
    docBatchBreadcrumb: document.getElementById('docBatchBreadcrumb'),
    reAnalyseMemoBtn: document.getElementById('reAnalyseMemoBtn'),
    ocrProgressBanner: document.getElementById('ocrProgressBanner'),
    ocrProgressText: document.getElementById('ocrProgressText'),
    ocrProgressPct: document.getElementById('ocrProgressPct'),
    ocrProgressFill: document.getElementById('ocrProgressFill'),
    ocrErrorBanner: document.getElementById('ocrErrorBanner'),
    ocrErrorTitle: document.getElementById('ocrErrorTitle'),
    ocrErrorSub: document.getElementById('ocrErrorSub'),
    retryOcrBtn: document.getElementById('retryOcrBtn'),
    docWorkspaceSplit: document.getElementById('docWorkspaceSplit'),
    photoViewerPanel: document.getElementById('photoViewerPanel'),
    docPhotoPreview: document.getElementById('docPhotoPreview'),
    exportPhotoXlsxBtn: document.getElementById('exportPhotoXlsxBtn'),
    totalReconciliationLine: document.getElementById('totalReconciliationLine'),
    extractedBulletsBadge: document.getElementById('extractedBulletsBadge'),
    docBboxOverlay: document.getElementById('docBboxOverlay'),
    photoArtifactTag: document.getElementById('photoArtifactTag'),
    memoConfidenceBadge: document.getElementById('memoConfidenceBadge'),
    memoDocTitle: document.getElementById('memoDocTitle'),
    memoDocDate: document.getElementById('memoDocDate'),
    memoSender: document.getElementById('memoSender'),
    memoDept: document.getElementById('memoDept'),
    memoDefaultHub: document.getElementById('memoDefaultHub'),
    memoApprovalSigner: document.getElementById('memoApprovalSigner'),
    memoApprovalDate: document.getElementById('memoApprovalDate'),
    memoStatedTotal: document.getElementById('memoStatedTotal'),
    memoOverrideReason: document.getElementById('memoOverrideReason'),
    addMissingRowBtn: document.getElementById('addMissingRowBtn'),
    orderSuccessBanner: document.getElementById('orderSuccessBanner'),
    docActionRequiredBanner: document.getElementById('docActionRequiredBanner'),
    actionRequiredTitle: document.getElementById('actionRequiredTitle'),
    actionRequiredSub: document.getElementById('actionRequiredSub'),
    jumpMissingFieldBtn: document.getElementById('jumpMissingFieldBtn'),
    hubSplitPreview: document.getElementById('hubSplitPreview'),
    orderGateChecklist: document.getElementById('orderGateChecklist'),
    orderRequiredBtn: document.getElementById('orderRequiredBtn'),
    docReviewCard: document.getElementById('docReviewCard'),
    docReviewTableBody: document.getElementById('docReviewTableBody'),
    docReviewTableFoot: document.getElementById('docReviewTableFoot'),
    linkSkuModal: document.getElementById('linkSkuModal'),
    closeLinkSkuBtn: document.getElementById('closeLinkSkuBtn'),
    linkSkuSearchInput: document.getElementById('linkSkuSearchInput'),
    linkSkuResultsList: document.getElementById('linkSkuResultsList'),

    // Admin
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

    // Modals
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

  // =========================================================================
  // Formatting & Helpers
  // =========================================================================
  const inrFormatter = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
  const numFormatter = new Intl.NumberFormat('en-IN');
  const formatCurrency = (amount) => inrFormatter.format(Number(amount) || 0);
  const formatNumber = (num) => numFormatter.format(Number(num) || 0);

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeCsvCell(value) {
    const str = String(value ?? '');
    return str.includes(',') || str.includes('"') || str.includes('\n') ? `"${str.replace(/"/g, '""')}"` : str;
  }

  function downloadCsv(filename, csvLines) {
    const blob = new Blob([csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function showToast(message) {
    if (!dom.toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span>${escapeHtml(message)}</span>`;
    dom.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 3600);
  }

  function triggerRowFlash(sku) {
    state.flashingSkus.add(sku);
    setTimeout(() => state.flashingSkus.delete(sku), 1250);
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
      const matchesSearch =
        !query ||
        item.sku.toLowerCase().includes(query) ||
        item.name.toLowerCase().includes(query) ||
        item.supplier.toLowerCase().includes(query);
      return matchesWarehouse && matchesCategory && matchesSearch;
    });
  }

  function getFilteredItems() {
    const scoped = getScopedItems();
    return state.filters.status === 'All' ? scoped : scoped.filter((item) => item.status === state.filters.status);
  }

  function hasActiveFilters() {
    return (
      state.filters.search.trim() !== '' ||
      state.filters.warehouse !== 'All' ||
      state.filters.category !== 'All' ||
      state.filters.status !== 'All'
    );
  }

  // =========================================================================
  // Charts
  // =========================================================================
  let healthChart = null;
  let movementChart = null;

  function initCharts() {
    if (typeof Chart === 'undefined' || !dom.healthCanvas || !dom.movementCanvas) return;
    Chart.defaults.font.family = "'Inter', 'Segoe UI', system-ui, sans-serif";
    Chart.defaults.color = '#475569';

    healthChart = new Chart(dom.healthCanvas, {
      type: 'doughnut',
      data: {
        labels: ['Optimal', 'Low Stock', 'Out of Stock', 'Restock Ordered'],
        datasets: [{ data: [0, 0, 0, 0], backgroundColor: ['#047857', '#b45309', '#b91c1c', '#0284c7'], borderWidth: 2, borderColor: '#ffffff' }]
      },
      options: { responsive: true, maintainAspectRatio: false, cutout: '68%', animation: { duration: 250 }, plugins: { legend: { display: false } } }
    });

    movementChart = new Chart(dom.movementCanvas, {
      type: 'bar',
      data: {
        labels: MOVEMENT_DAYS,
        datasets: [
          { label: 'Inbound Units', data: [...movementInbound], backgroundColor: '#0284c7', borderRadius: 5 },
          { label: 'Outbound Units', data: [...movementOutbound], backgroundColor: '#cbd5e1', borderRadius: 5 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 250 },
        scales: {
          x: { grid: { display: false }, border: { display: false } },
          y: { beginAtZero: true, grid: { color: '#cbd5e1' }, border: { display: false }, ticks: { precision: 0 } }
        },
        plugins: { legend: { position: 'top', align: 'end', labels: { boxWidth: 10, boxHeight: 10, usePointStyle: true, pointStyle: 'circle', font: { size: 12 } } } }
      }
    });
  }

  // =========================================================================
  // Dashboard Rendering
  // =========================================================================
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

    dom.kpiLowStockCard?.classList.toggle('active-filter', state.filters.status === 'Low Stock');
    dom.kpiOutOfStockCard?.classList.toggle('active-filter', state.filters.status === 'Out of Stock');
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
      { label: 'Optimal', count: counts.Optimal, color: '#047857' },
      { label: 'Low Stock', count: counts['Low Stock'], color: '#b45309' },
      { label: 'Out of Stock', count: counts['Out of Stock'], color: '#b91c1c' },
      { label: 'Restock Ordered', count: counts['Restock Ordered'], color: '#0284c7' }
    ];

    dom.healthLegend.innerHTML = legendMeta
      .map((entry) => `<div class="legend-item"><div class="legend-top"><span class="legend-dot" style="background:${entry.color}"></span><span>${entry.label}</span></div><div class="legend-count tabular-nums">${entry.count}</div></div>`)
      .join('');

    if (movementChart) {
      movementChart.data.datasets[0].data = [...movementInbound];
      movementChart.data.datasets[1].data = [...movementOutbound];
      movementChart.update('none');
    }
  }

  function renderTable(filteredItems) {
    const totalCount = state.inventory.length;
    dom.tableCountText.textContent = `Showing ${filteredItems.length} of ${totalCount} items`;
    dom.inlineResetBtn?.classList.toggle('hidden', !hasActiveFilters());

    if (filteredItems.length === 0) {
      dom.inventoryTable?.classList.add('hidden');
      dom.emptyState?.classList.remove('hidden');
      if (dom.inventoryTableBody) dom.inventoryTableBody.innerHTML = '';

      if (totalCount === 0) {
        dom.emptyStateTitle.textContent = 'No inventory items yet';
        dom.emptyStateDesc.textContent = "Click '+ Add Item (SKU)' to add your first SKU.";
        dom.emptyAddItemBtn?.classList.remove('hidden');
        dom.resetFiltersBtn?.classList.add('hidden');
      } else {
        dom.emptyStateTitle.textContent = 'No matching inventory items';
        dom.emptyStateDesc.textContent = 'Try adjusting your search query, warehouse selection, or status filter.';
        dom.emptyAddItemBtn?.classList.add('hidden');
        dom.resetFiltersBtn?.classList.remove('hidden');
      }
      return;
    }

    dom.inventoryTable?.classList.remove('hidden');
    dom.emptyState?.classList.add('hidden');

    const isStaff = state.currentUser && state.currentUser.role === 'Staff';

    dom.inventoryTableBody.innerHTML = filteredItems
      .map((item) => {
        const meta = getStatusMeta(item.status);
        const pct = Math.min(100, Math.round((item.currentStock / Math.max(1, item.maxCapacity)) * 100));
        const flashClass = state.flashingSkus.has(item.sku) ? 'row-flash' : '';
        const isOrdered = item.status === 'Restock Ordered';

        const primaryAction = isStaff
          ? `<button type="button" class="btn btn-sm btn-restock" data-adjust-sku="${escapeHtml(item.sku)}">Adjust Stock</button>`
          : `<button type="button" class="btn btn-sm btn-restock" data-restock-sku="${escapeHtml(item.sku)}" ${isOrdered ? 'disabled title="Purchase order already active"' : ''}>${isOrdered ? 'Ordered' : 'Restock'}</button>`;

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
      })
      .join('');
  }

  function getAuditBadgeClass(action) {
    if (action === 'Failed Login' || action === 'Item Deleted' || action === 'Rejected Rows') return 'status-critical';
    if (action === 'PO Created' || action === 'Sign In' || action === 'Batch Upload' || action === 'Document Analyzed') return 'status-ordered';
    if (action === 'Sign Out' || action === 'Validation Warning') return 'status-low';
    return 'status-optimal';
  }

  function renderActivityFeed() {
    const logs = window.BtpStore ? window.BtpStore.getScopedActivityLogs(state.currentUser) : [];
    const recent = logs.slice(0, 20);
    dom.activityCount.textContent = logs.length;

    if (logs.length === 0) {
      const emptyMsg = state.currentUser && state.currentUser.role !== 'Admin'
        ? 'No activity recorded in this session yet.'
        : 'No activity recorded yet.';
      dom.activityFeedList.innerHTML = `<li class="activity-item" style="text-align:center;color:var(--text-muted);padding:16px 8px;">${emptyMsg}</li>`;
      return;
    }

    dom.activityFeedList.innerHTML = recent
      .map((act) => {
        const badgeClass = getAuditBadgeClass(act.action);
        const timeStr = new Date(act.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        return `<li class="activity-item"><div class="activity-item-top"><span class="activity-tag ${badgeClass}">${escapeHtml(act.action)}</span><span class="activity-time tabular-nums">${timeStr}</span></div><div class="activity-msg"><strong>${escapeHtml(act.actor)}</strong>: ${escapeHtml(act.details)}</div></li>`;
      })
      .join('');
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
  // Filters
  // =========================================================================
  function setSearchFilter(value) {
    state.filters.search = value;
    if (dom.globalSearchInput && dom.globalSearchInput.value !== value) dom.globalSearchInput.value = value;
    if (dom.tableSearchInput && dom.tableSearchInput.value !== value) dom.tableSearchInput.value = value;
    renderAll();
  }

  function setStatusFilter(status) {
    state.filters.status = status;
    if (dom.statusFilterSelect) dom.statusFilterSelect.value = status;
    renderAll();
  }

  function resetAllFilters() {
    state.filters = { search: '', warehouse: 'All', category: 'All', status: 'All' };
    if (dom.globalSearchInput) dom.globalSearchInput.value = '';
    if (dom.tableSearchInput) dom.tableSearchInput.value = '';
    if (dom.warehouseSelect) dom.warehouseSelect.value = 'All';
    if (dom.statusFilterSelect) dom.statusFilterSelect.value = 'All';
    dom.categoryPills.forEach((p) => p.classList.toggle('active', p.dataset.category === 'All'));
    renderAll();
  }

  // =========================================================================
  // Inventory CRUD & Modals
  // =========================================================================
  function openRestockModal(sku) {
    const item = state.inventory.find((i) => i.sku === sku);
    if (!item) return;
    state.activeModalSku = sku;
    const suggestedQty = Math.max(1, item.maxCapacity - item.currentStock);

    dom.poSkuId.textContent = item.sku;
    dom.poProductName.textContent = item.name;
    dom.poWarehouse.textContent = item.warehouse;
    dom.poSupplier.textContent = item.supplier;
    dom.poCurrentStock.textContent = `${formatNumber(item.currentStock)} units`;
    dom.poMaxCapacity.textContent = `${formatNumber(item.maxCapacity)} units`;
    dom.poUnitPrice.textContent = formatCurrency(item.unitPrice);
    dom.poSuggestedQty.textContent = `${formatNumber(suggestedQty)} units`;
    dom.poOrderQty.value = suggestedQty;
    updateModalTotalCost();
    dom.restockModal.classList.remove('hidden');
    dom.poOrderQty.focus();
  }

  function closeRestockModal() {
    state.activeModalSku = null;
    dom.restockModal?.classList.add('hidden');
  }

  function updateModalTotalCost() {
    const item = state.inventory.find((i) => i.sku === state.activeModalSku);
    if (!item) return;
    const qty = Math.max(0, parseInt(dom.poOrderQty.value, 10) || 0);
    dom.poTotalCost.textContent = formatCurrency(qty * item.unitPrice);
  }

  function handlePoSubmit(e) {
    e.preventDefault();
    const item = state.inventory.find((i) => i.sku === state.activeModalSku);
    if (!item) return;
    const qty = parseInt(dom.poOrderQty.value, 10);
    if (!qty || qty < 1) return;

    const poNumber = String(state.nextPoNumber++);
    const poValue = qty * item.unitPrice;
    item.status = 'Restock Ordered';
    item.pendingPoValue = (item.pendingPoValue || 0) + poValue;
    item.pendingPoQty = (item.pendingPoQty || 0) + qty;
    item.poNumber = poNumber;

    if (window.BtpStore) {
      window.BtpStore.saveInventory(state.inventory);
      window.BtpStore.recordPurchaseOrder({
        poNumber,
        sku: item.sku,
        product: item.name,
        quantity: qty,
        totalCost: poValue,
        orderedBy: state.currentUser ? state.currentUser.displayName : 'Supply Manager',
        source: 'Manual Restock'
      });
      window.BtpStore.logAudit({
        action: 'PO Created',
        actor: state.currentUser ? state.currentUser.displayName : 'Supply Manager',
        actorRole: state.currentUser ? state.currentUser.role : 'Manager',
        targetSku: `${item.sku} / PO #${poNumber}`,
        warehouse: item.warehouse,
        details: `Created Purchase Order for ${formatNumber(qty)} units (${formatCurrency(poValue)}).`
      });
    }

    movementInbound[movementInbound.length - 1] += qty;
    triggerRowFlash(item.sku);
    closeRestockModal();
    renderAll();
    showToast(`PO #${poNumber} created for ${formatNumber(qty)} units`);
  }

  function openAddItemModal() {
    dom.addItemForm?.reset();
    if (state.currentUser && state.currentUser.role === 'Staff') {
      dom.addWarehouseSelect.value = state.currentUser.warehouse || 'Chennai Hub';
    } else if (state.filters.warehouse !== 'All') {
      dom.addWarehouseSelect.value = state.filters.warehouse;
    }
    dom.addItemModal?.classList.remove('hidden');
    dom.addSkuInput?.focus();
  }

  function closeAddItemModal() {
    dom.addItemModal?.classList.add('hidden');
  }

  function handleAddItemSubmit(e) {
    e.preventDefault();
    const sku = dom.addSkuInput.value.trim().toUpperCase();
    const name = dom.addNameInput.value.trim();
    const category = dom.addCategorySelect.value;
    const warehouse = dom.addWarehouseSelect.value;
    const currentStock = Math.max(0, parseInt(dom.addQtyInput.value, 10) || 0);
    const maxCapacity = Math.max(1, parseInt(dom.addMaxCapInput.value, 10) || 100);
    const reorderPoint = Math.max(0, parseInt(dom.addReorderInput.value, 10) || 0);
    const unitPrice = Math.max(1, parseInt(dom.addPriceInput.value, 10) || 1);
    const supplier = dom.addSupplierInput.value.trim();

    if (!sku || !name || !supplier) return;
    if (state.inventory.some((i) => i.sku.toUpperCase() === sku)) {
      showToast(`SKU ${sku} already exists in inventory`);
      return;
    }

    const newItem = {
      sku,
      name,
      category,
      warehouse,
      supplier,
      currentStock: Math.min(currentStock, maxCapacity),
      maxCapacity,
      reorderPoint,
      unitPrice,
      status: 'Optimal',
      pendingPoValue: 0,
      pendingPoQty: 0,
      poNumber: null
    };
    newItem.status = computeStockStatus(newItem);
    state.inventory.unshift(newItem);

    if (newItem.currentStock > 0) movementInbound[movementInbound.length - 1] += newItem.currentStock;

    if (window.BtpStore) {
      window.BtpStore.saveInventory(state.inventory);
      window.BtpStore.logAudit({
        action: 'Item Added',
        actor: state.currentUser ? state.currentUser.displayName : 'User',
        actorRole: state.currentUser ? state.currentUser.role : 'Staff',
        targetSku: newItem.sku,
        warehouse: newItem.warehouse,
        details: `Added ${newItem.name} (${formatNumber(newItem.currentStock)} units @ ${formatCurrency(newItem.unitPrice)}).`
      });
    }

    triggerRowFlash(newItem.sku);
    closeAddItemModal();
    renderAll();
    showToast(`Added ${newItem.sku} to ${newItem.warehouse}`);
  }

  function handleDeleteItem(sku) {
    const idx = state.inventory.findIndex((i) => i.sku === sku);
    if (idx === -1) return;
    const [removed] = state.inventory.splice(idx, 1);

    if (window.BtpStore) {
      window.BtpStore.saveInventory(state.inventory);
      window.BtpStore.logAudit({
        action: 'Item Deleted',
        actor: state.currentUser ? state.currentUser.displayName : 'User',
        actorRole: state.currentUser ? state.currentUser.role : 'Staff',
        targetSku: removed.sku,
        warehouse: removed.warehouse,
        details: `Deleted ${removed.name} from ${removed.warehouse} (had ${formatNumber(removed.currentStock)} units).`
      });
    }
    renderAll();
    showToast(`Deleted ${removed.sku} from inventory`);
  }

  function openAdjustModal(sku) {
    const item = state.inventory.find((i) => i.sku === sku);
    if (!item) return;
    state.activeAdjustSku = sku;
    dom.adjSkuId.textContent = item.sku;
    dom.adjProductName.textContent = item.name;
    dom.adjWarehouse.textContent = item.warehouse;
    dom.adjCurrentStock.textContent = `${formatNumber(item.currentStock)} / ${formatNumber(item.maxCapacity)} units`;
    dom.adjDeltaQty.value = item.currentStock > 10 ? -10 : 25;
    updateAdjustPreview();
    dom.adjustModal.classList.remove('hidden');
    dom.adjDeltaQty.focus();
  }

  function closeAdjustModal() {
    state.activeAdjustSku = null;
    dom.adjustModal?.classList.add('hidden');
  }

  function updateAdjustPreview() {
    const item = state.inventory.find((i) => i.sku === state.activeAdjustSku);
    if (!item) return;
    const delta = parseInt(dom.adjDeltaQty.value, 10) || 0;
    const nextQty = Math.max(0, Math.min(item.maxCapacity, item.currentStock + delta));
    dom.adjPreviewText.textContent = `New stock will be ${formatNumber(nextQty)} units (Max: ${formatNumber(item.maxCapacity)}).`;
  }

  function handleAdjustSubmit(e) {
    e.preventDefault();
    const item = state.inventory.find((i) => i.sku === state.activeAdjustSku);
    if (!item) return;
    const delta = parseInt(dom.adjDeltaQty.value, 10);
    if (!delta) return;

    const oldQty = item.currentStock;
    const newQty = Math.max(0, Math.min(item.maxCapacity, oldQty + delta));
    item.currentStock = newQty;
    if (item.status !== 'Restock Ordered') item.status = computeStockStatus(item);

    if (delta > 0) movementInbound[movementInbound.length - 1] += delta;
    else movementOutbound[movementOutbound.length - 1] += Math.abs(delta);

    if (window.BtpStore) {
      window.BtpStore.saveInventory(state.inventory);
      window.BtpStore.logAudit({
        action: 'Stock Adjustment',
        actor: state.currentUser ? state.currentUser.displayName : 'Operations Staff',
        actorRole: state.currentUser ? state.currentUser.role : 'Staff',
        targetSku: item.sku,
        warehouse: item.warehouse,
        details: `${delta > 0 ? 'Inbound receipt' : 'Outbound pick'}: ${formatNumber(oldQty)} → ${formatNumber(newQty)} units (${item.status}).`
      });
    }

    triggerRowFlash(item.sku);
    closeAdjustModal();
    renderAll();
    showToast(`Stock updated for ${item.sku}: ${formatNumber(oldQty)} → ${formatNumber(newQty)} units`);
  }

  // =========================================================================
  // Excel / CSV / TXT / JSON Bulk Import, Validation & Auto-Order
  // =========================================================================
  function downloadBulkTemplate(format) {
    const headers = ['sku', 'productName', 'warehouse', 'quantity', 'unitPrice', 'supplier', 'reorderPoint'];
    if (format === 'xlsx' && typeof XLSX !== 'undefined') {
      const ws = XLSX.utils.aoa_to_sheet([headers]);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'BulkOrder');
      XLSX.writeFile(wb, 'fillstock-bulk-order-template.xlsx');
      showToast('Downloaded header-only Excel template (.xlsx)');
      return;
    }
    downloadCsv('fillstock-bulk-order-template.csv', [headers.join(',')]);
    showToast('Downloaded header-only CSV template (.csv)');
  }

  const VALID_HUBS = ['Chennai Hub', 'Bengaluru Hub', 'Mumbai Hub'];

  function analyzeImageQuality(img) {
    const w = img.naturalWidth || 0;
    const h = img.naturalHeight || 0;
    const scale = Math.min(1, 360 / Math.max(1, Math.max(w, h)));
    const cw = Math.max(1, Math.round(w * scale));
    const ch = Math.max(1, Math.round(h * scale));
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, cw, ch);
    const pixels = ctx.getImageData(0, 0, cw, ch).data;

    let glareCount = 0;
    let totalLum = 0;
    let lapSum = 0;
    let lapSqSum = 0;
    const lum = new Float32Array(cw * ch);

    for (let i = 0, p = 0; i < pixels.length; i += 4, p += 1) {
      const y = 0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2];
      lum[p] = y;
      totalLum += y;
      if (y > 245) glareCount += 1;
    }

    let edgeSamples = 0;
    for (let y = 1; y < ch - 1; y += 1) {
      for (let x = 1; x < cw - 1; x += 1) {
        const idx = y * cw + x;
        const lap = lum[idx - 1] + lum[idx + 1] + lum[idx - cw] + lum[idx + cw] - 4 * lum[idx];
        lapSum += lap;
        lapSqSum += lap * lap;
        edgeSamples += 1;
      }
    }

    const meanLap = edgeSamples > 0 ? lapSum / edgeSamples : 0;
    const blurScore = edgeSamples > 0 ? lapSqSum / edgeSamples - meanLap * meanLap : 0;
    const glareRatio = (cw * ch) > 0 ? glareCount / (cw * ch) : 0;
    const aspect = h > 0 ? w / h : 1;

    return {
      width: w,
      height: h,
      resolutionOk: w >= 600 && h >= 400,
      blurScore: Math.round(blurScore),
      blurOk: blurScore >= 18,
      glareRatio: Number((glareRatio * 100).toFixed(1)),
      glareOk: glareRatio <= 0.18,
      skewWarning: aspect < 0.45 || aspect > 2.4,
      avgBrightness: Math.round(totalLum / Math.max(1, cw * ch))
    };
  }

  function renderImageQualityBar() {}

  function resetIntakeState() {
    state.docAnalysis.memoMeta = {
      docTitle: '',
      docDate: '',
      sender: '',
      department: '',
      defaultHub: '',
      approvalSigner: '',
      approvalDate: '',
      statedTotal: '',
      overrideReason: ''
    };
    state.docAnalysis.rawText = '';
    state.docAnalysis.items = [];
    state.docAnalysis.blockers = [];
    populateMemoInputsFromState();
    dom.ocrProgressBanner?.classList.add('hidden');
    dom.ocrErrorBanner?.classList.add('hidden');
    dom.orderSuccessBanner?.classList.add('hidden');
    dom.docActionRequiredBanner?.classList.add('hidden');
  }

  function preprocessImageForOcr(img) {
    const srcW = img.naturalWidth || img.width || 800;
    const srcH = img.naturalHeight || img.height || 600;
    const scale = srcW < 1200 ? Math.min(2.2, 1400 / Math.max(1, srcW)) : Math.min(1, 2200 / srcW);
    const w = Math.max(1, Math.round(srcW * scale));
    const h = Math.max(1, Math.round(srcH * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, w, h);

    const imageData = ctx.getImageData(0, 0, w, h);
    const d = imageData.data;
    const contrast = 1.45;
    for (let i = 0; i < d.length; i += 4) {
      const gray = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      const boosted = Math.max(0, Math.min(255, (gray - 128) * contrast + 128));
      d[i] = boosted;
      d[i + 1] = boosted;
      d[i + 2] = boosted;
    }
    ctx.putImageData(imageData, 0, 0);
    return canvas.toDataURL('image/png');
  }

  function normalizeHubText(txt) {
    const s = String(txt || '').toLowerCase();
    if (s.includes('chennai')) return 'Chennai Hub';
    if (s.includes('bengaluru') || s.includes('bangalore')) return 'Bengaluru Hub';
    if (s.includes('mumbai')) return 'Mumbai Hub';
    return '';
  }

  function parseOcrTextToProcurement(ocrText) {
    const lines = String(ocrText || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const memo = {
      docTitle: '',
      docDate: '',
      sender: '',
      department: '',
      defaultHub: '',
      approvalSigner: '',
      approvalDate: '',
      statedTotal: '',
      overrideReason: ''
    };

    const bulletBlocks = [];
    let currentBlock = null;
    let inFooterNotes = false;

    for (const line of lines) {
      if (/^\*{1,2}\s*notes\s*&?\s*approval/i.test(line)) {
        inFooterNotes = true;
        if (currentBlock) { bulletBlocks.push(currentBlock); currentBlock = null; }
        continue;
      }

      const mTitle = line.match(/^(?:title|subject|memo)\s*[:\-]\s*(.+)$/i);
      const mDate = line.match(/^(?:date|memo\s*date)\s*[:\-]\s*(.+)$/i);
      const mSender = line.match(/^(?:sender|from)\s*[:\-]\s*(.+)$/i);
      const mDept = line.match(/^(?:dept|department)\s*[:\-]\s*(.+)$/i);
      const mHubHdr = line.match(/^(?:default\s*hub|target\s*hub|hub|warehouse)\s*[:\-]\s*(.+)$/i);
      const mApprover = line.match(/^(?:approved\s*by|approver|signed\s*by|signer|stamp|approval\s*status)\s*[:\-]\s*(.+)$/i);
      const mAppDate = line.match(/^(?:approval\s*date|stamp\s*date)\s*[:\-]\s*(.+)$/i);
      const mTotal = line.match(/(?:stated\s*(?:total|estimate)|grand\s*total|memo\s*(?:total|estimate)|total\s*estimate)\s*[:\-]?\s*~?\s*(?:₹|rs\.?|inr)?\s*([\d,]+(?:\.\d+)?)/i);

      if (mTitle && !currentBlock) { memo.docTitle = mTitle[1].trim(); continue; }
      if (mDate && !currentBlock) { memo.docDate = mDate[1].trim(); continue; }
      if (mSender && !currentBlock) { memo.sender = mSender[1].trim(); continue; }
      if (mDept && !currentBlock) { memo.department = mDept[1].trim(); continue; }
      if (mHubHdr && !currentBlock) { memo.defaultHub = normalizeHubText(mHubHdr[1]) || memo.defaultHub; continue; }
      if (mApprover) {
        const splitApp = line.match(/^(?:approved\s*by|approver|signed\s*by|signer|stamp|approval\s*status)\s*[:\-]\s*(.+?)(?:\s+(?:approval\s*date|stamp\s*date)\s*[:\-]\s*(.+))?$/i);
        if (splitApp) {
          memo.approvalSigner = splitApp[1].trim();
          if (splitApp[2]) memo.approvalDate = splitApp[2].trim();
        }
        continue;
      }
      if (mAppDate) { memo.approvalDate = mAppDate[1].trim(); continue; }
      if (mTotal) { memo.statedTotal = mTotal[1].replace(/,/g, ''); continue; }

      if (inFooterNotes) continue;
      if (!currentBlock && /^(?:hi\b|dear\b|hello\b|regards|thanks|thank\s+you|please\s+find)/i.test(line)) continue;

      if (/SKU-\d{3,6}/i.test(line)) {
        if (currentBlock) bulletBlocks.push(currentBlock);
        currentBlock = [line];
      } else if (currentBlock) {
        currentBlock.push(line);
      }
    }
    if (currentBlock) bulletBlocks.push(currentBlock);

    const items = bulletBlocks.map((blockLines, idx) => {
      const headerLine = blockLines[0] || '';
      const fullText = blockLines.join(' ');
      const skuMatch = fullText.match(/SKU-\d{3,6}/i);
      const sku = skuMatch ? skuMatch[0].toUpperCase() : '';

      // Item Name: text between '/' and ':' on the bullet header, fallback to text after SKU up to ':' or ','
      let itemName = '';
      const slashColon = headerLine.match(/SKU-\d{3,6}[^/]*\/\s*([^:]+)/i);
      if (slashColon) {
        itemName = slashColon[1].trim();
      } else {
        const afterSku = headerLine.replace(/^.*?SKU-\d{3,6}/i, '').replace(/^[\s\-–:/]+/, '');
        itemName = afterSku.split(/[:|,]/)[0].trim();
      }

      const hubMatch = fullText.match(/\b(Chennai|Bengaluru|Mumbai)\s+Hub\b/i);
      const targetHub = hubMatch ? normalizeHubText(hubMatch[0]) : (memo.defaultHub || '');

      const qtyUnitMatch = fullText.match(/(\d[\d,]*)\s*(units?|pieces?|pcs?)\b/i)
        || fullText.match(/\bqty\s*[:\-]?\s*(\d[\d,]*)\b/i);
      const orderQty = qtyUnitMatch ? Math.round(Number(qtyUnitMatch[1].replace(/,/g, ''))) : 0;
      const uom = qtyUnitMatch && qtyUnitMatch[2] ? qtyUnitMatch[2] : 'Units';

      const priceMatch = fullText.match(/(?:unit\s*cost|rate|price|each)\s*[:\-]?\s*(?:₹|rs\.?|inr)?\s*([\d,]+(?:\.\d+)?)/i)
        || fullText.match(/(?:₹|rs\.?|inr)\s*([\d,]+(?:\.\d+)?)\s*(?:each|\/\s*unit|per\s*unit)?/i);
      const unitPrice = priceMatch ? Number(priceMatch[1].replace(/,/g, '')) : 0;

      const supMatch = fullText.match(/(?:supplier\s*[:\-]|supplied\s+by|from)\s*([^.;\n]+?)(?:\.|$)/i);
      const supplier = supMatch ? supMatch[1].trim() : '';

      const minMatch = fullText.match(/(?:threshold|min\s*stock|reorder\s*level|critical\s*reorder|reorder\s*point|min\s*reorder)\s*[:\-]?\s*(\d[\d,]*)/i);
      const reorderPoint = minMatch ? Number(minMatch[1].replace(/,/g, '')) : 20;

      return {
        rawSku: sku,
        productName: itemName,
        specs: '',
        targetHub,
        orderQty,
        uom,
        unitPrice,
        currency: 'INR',
        supplier,
        reorderPoint,
        confidence: 0.88,
        selected: true,
        _isInitial: true,
        bbox: { topPct: Math.min(82, 12 + idx * 12), leftPct: 6, widthPct: 88, heightPct: 10 }
      };
    });

    return { memo, items };
  }

  function updateOcrProgress(statusText, pct) {
    const safePct = Math.max(0, Math.min(100, Math.round(pct)));
    if (dom.ocrProgressText) dom.ocrProgressText.textContent = `${statusText} ${safePct}%`;
    if (dom.ocrProgressPct) dom.ocrProgressPct.textContent = `${safePct}%`;
    if (dom.ocrProgressFill) dom.ocrProgressFill.style.width = `${safePct}%`;
  }

  async function extractFromPhotoWithTesseract() {
    if (!dom.docPhotoPreview || !state.docAnalysis.imageDataUrl) {
      showToast('Please upload a photo first.');
      return;
    }
    if (typeof Tesseract === 'undefined') {
      if (dom.ocrErrorTitle) dom.ocrErrorTitle.textContent = 'Tesseract.js OCR Engine Unavailable';
      if (dom.ocrErrorSub) dom.ocrErrorSub.textContent = 'Could not load tesseract.js in the browser. Check your connection or add rows manually.';
      dom.ocrErrorBanner?.classList.remove('hidden');
      return;
    }

    dom.ocrErrorBanner?.classList.add('hidden');
    dom.ocrProgressBanner?.classList.remove('hidden');
    updateOcrProgress('Preprocessing image...', 8);
    if (dom.reAnalyseMemoBtn) dom.reAnalyseMemoBtn.disabled = true;

    try {
      const processedDataUrl = preprocessImageForOcr(dom.docPhotoPreview);
      const worker = await Tesseract.createWorker('eng', 1, {
        logger: (m) => {
          const p = typeof m.progress === 'number' ? m.progress * 100 : 10;
          const label = m.status === 'recognizing text' ? 'Scanning image...' : `${m.status || 'Preparing OCR'}...`;
          updateOcrProgress(label, p);
        }
      });
      const { data } = await worker.recognize(processedDataUrl);
      await worker.terminate();

      const ocrText = String(data?.text || '');
      state.docAnalysis.rawText = ocrText;
      const parsed = parseOcrTextToProcurement(ocrText);
      state.docAnalysis.memoMeta = parsed.memo;
      populateMemoInputsFromState();

      const result = reconcileAndValidateBatch(parsed.items);
      state.docAnalysis.items = result.classified;
      state.docAnalysis.blockers = result.blockers;

      dom.ocrProgressBanner?.classList.add('hidden');
      renderDocumentAnalysis();

      if (result.classified.length === 0) {
        if (dom.ocrErrorTitle) dom.ocrErrorTitle.textContent = 'No Structured Bullet Blocks Detected';
        if (dom.ocrErrorSub) dom.ocrErrorSub.textContent = 'Tesseract scanned the image but found no SKU-#### bullet blocks. Click "+ Add Row" or "Re-Analyse Memo" with a clearer photo.';
        dom.ocrErrorBanner?.classList.remove('hidden');
      }

      const actor = state.currentUser ? state.currentUser.displayName : 'User';
      const role = state.currentUser ? state.currentUser.role : 'Manager';
      window.BtpStore?.updateDocumentBatch(state.docAnalysis.batchId, {
        status: result.blockers.length > 0 ? 'Action Required' : 'Ready for PO',
        memoMeta: state.docAnalysis.memoMeta,
        totalRows: result.classified.length,
        itemsParsed: result.classified.length,
        totalBudget: result.calculatedTotal,
        itemsSummary: `Offline OCR extracted ${result.classified.length} bullet(s) from "${state.docAnalysis.fileName}".`
      });
      window.BtpStore?.logAudit({
        action: 'Photo OCR Extracted',
        actor,
        actorRole: role,
        targetSku: `${state.docAnalysis.batchId} (${state.docAnalysis.fileName})`,
        warehouse: state.docAnalysis.memoMeta.defaultHub || 'All Warehouses',
        details: `Tesseract.js extracted ${result.classified.length} bullet row(s) offline.`
      });
      renderActivityFeed();
      showToast(`Extracted ${result.classified.length} bullet row(s) via offline OCR`);
    } catch (err) {
      dom.ocrProgressBanner?.classList.add('hidden');
      if (dom.ocrErrorTitle) dom.ocrErrorTitle.textContent = 'Offline OCR Failed';
      if (dom.ocrErrorSub) dom.ocrErrorSub.textContent = `${err.message}. Try a clearer image or click "+ Add Row".`;
      dom.ocrErrorBanner?.classList.remove('hidden');
      renderDocumentAnalysis();
    } finally {
      if (dom.reAnalyseMemoBtn) dom.reAnalyseMemoBtn.disabled = false;
    }
  }

  function handleDocFileSelected(file) {
    if (!file) return;
    resetIntakeState();
    const batchId = `BATCH-${Date.now().toString().slice(-6)}`;
    state.docAnalysis.batchId = batchId;
    state.docAnalysis.fileName = file.name;
    dom.docFileNameLabel.textContent = `Selected: ${file.name} (${Math.max(1, Math.ceil(file.size / 1024))} KB)`;

    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const isImage = file.type.startsWith('image/') || ['jpg', 'jpeg', 'png', 'webp'].includes(ext);
    const reader = new FileReader();

    if (isImage) {
      state.docAnalysis.sourceType = 'photo';
      state.docAnalysis.imageMimeType = file.type || `image/${ext === 'jpg' ? 'jpeg' : ext}`;
      reader.onload = (ev) => {
        const dataUrl = String(ev.target.result || '');
        state.docAnalysis.imageDataUrl = dataUrl;
        dom.intakeBreadcrumbBar?.classList.remove('hidden');
        if (dom.docBatchBreadcrumb) dom.docBatchBreadcrumb.textContent = `Ingestion ${batchId}`;
        dom.docWorkspaceSplit?.classList.remove('hidden');
        dom.photoViewerPanel?.classList.remove('hidden');
        if (dom.photoArtifactTag) dom.photoArtifactTag.textContent = `Artifact ${batchId}`;
        if (dom.docPhotoPreview) {
          dom.docPhotoPreview.onload = () => {
            const q = analyzeImageQuality(dom.docPhotoPreview);
            state.docAnalysis.imageQuality = q;
            renderImageQualityBar(q);
            const actor = state.currentUser ? state.currentUser.displayName : 'User';
            const role = state.currentUser ? state.currentUser.role : 'Manager';
            if (window.BtpStore) {
              window.BtpStore.recordDocument({
                batchId,
                fileName: file.name,
                uploadedBy: actor,
                role,
                sourceType: 'photo',
                imageDataUrl: dataUrl,
                imageQuality: q,
                totalRows: 0,
                status: 'Photo Staged',
                itemsParsed: 0,
                posGenerated: 0,
                totalBudget: 0,
                itemsSummary: `Photo artifact (${q.width}x${q.height}) staged for OCR.`
              });
              window.BtpStore.logAudit({
                action: 'Photo Uploaded',
                actor,
                actorRole: role,
                targetSku: `${batchId} (${file.name})`,
                warehouse: 'All Warehouses',
                details: `Stored immutable photo artifact (${q.width}x${q.height}, blur=${q.blurScore}, glare=${q.glareRatio}%).`
              });
              renderActivityFeed();
            }
            extractFromPhotoWithTesseract();
          };
          dom.docPhotoPreview.src = dataUrl;
        }
      };
      reader.readAsDataURL(file);
      return;
    }

    state.docAnalysis.sourceType = 'spreadsheet';
    state.docAnalysis.imageDataUrl = null;
    state.docAnalysis.imageQuality = null;
    renderImageQualityBar(null);
    dom.intakeBreadcrumbBar?.classList.remove('hidden');
    if (dom.docBatchBreadcrumb) dom.docBatchBreadcrumb.textContent = `Ingestion ${batchId}`;
    dom.docWorkspaceSplit?.classList.remove('hidden');
    dom.photoViewerPanel?.classList.add('hidden');
    if (dom.docBboxOverlay) dom.docBboxOverlay.innerHTML = '';

    if ((ext === 'xlsx' || ext === 'xls') && typeof XLSX !== 'undefined') {
      reader.onload = (ev) => {
        try {
          const data = new Uint8Array(ev.target.result);
          const workbook = XLSX.read(data, { type: 'array' });
          const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
          state.docAnalysis.rawText = XLSX.utils.sheet_to_csv(firstSheet);
          analyzeDocumentContent(state.docAnalysis.rawText);
        } catch (err) {
          showToast(`Could not parse Excel file: ${err.message}`);
        }
      };
      reader.readAsArrayBuffer(file);
      return;
    }

    reader.onload = () => {
      state.docAnalysis.rawText = String(reader.result || '');
      analyzeDocumentContent(state.docAnalysis.rawText);
    };
    reader.readAsText(file);
  }

  function extractProcurementMemoAndLines(rawText) {
    const trimmed = String(rawText || '').trim();
    const memo = { ...state.docAnalysis.memoMeta };
    if (!trimmed) return { memo, rows: [] };

    if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (!Array.isArray(parsed) && parsed.memo) {
          Object.assign(memo, parsed.memo);
        }
        const arr = Array.isArray(parsed) ? parsed : Array.isArray(parsed.items) ? parsed.items : [];
        return {
          memo,
          rows: arr.map((row, idx) => ({
            rawSku: String(row.sku || row.SKU || '').trim().toUpperCase(),
            productName: String(row.productName || row.name || row.product || '').trim(),
            specs: String(row.specs || row.packSize || '').trim(),
            targetHub: String(row.warehouse || row.targetHub || row.Warehouse || '').trim(),
            quantity: Number(row.quantity ?? row.qty ?? row.Qty),
            uom: String(row.uom || row.unit || 'Units').trim(),
            unitPrice: Number(row.unitPrice ?? row.price ?? row.Price),
            currency: String(row.currency || 'INR').trim().toUpperCase(),
            supplier: String(row.supplier || row.Supplier || '').trim(),
            reorderPoint: Number(row.reorderPoint ?? 20),
            confidence: Number(row.confidence ?? 0.96),
            sourceSnippet: JSON.stringify(row).slice(0, 120),
            bbox: { topPct: Math.min(82, 12 + idx * 14), leftPct: 6, widthPct: 88, heightPct: 11 }
          }))
        };
      } catch (_) {}
    }

    const lines = trimmed.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
    const dataLines = [];
    lines.forEach((line) => {
      const mTitle = line.match(/^(?:title|memo|subject)\s*:\s*(.+)$/i);
      const mDate = line.match(/^(?:date|memo date)\s*:\s*(.+)$/i);
      const mSender = line.match(/^(?:sender|from|dept|department)\s*:\s*(.+)$/i);
      const mHub = line.match(/^(?:hub|warehouse|target hub)\s*:\s*(.+)$/i);
      const mApprover = line.match(/^(?:approver|approved by|signer|stamp)\s*:\s*(.+)$/i);
      const mApprovalDate = line.match(/^(?:approval date|stamp date)\s*:\s*(.+)$/i);
      const mTotal = line.match(/^(?:stated total|total|estimate)\s*:\s*(?:₹|INR)?\s*([\d,.]+)/i);
      if (mTitle) memo.docTitle = mTitle[1].trim();
      else if (mDate) memo.docDate = mDate[1].trim();
      else if (mSender) memo.sender = mSender[1].trim();
      else if (mHub) memo.defaultHub = mHub[1].trim();
      else if (mApprover) memo.approvalSigner = mApprover[1].trim();
      else if (mApprovalDate) memo.approvalDate = mApprovalDate[1].trim();
      else if (mTotal) memo.statedTotal = mTotal[1].replace(/,/g, '');
      else dataLines.push(line);
    });

    const rows = [];
    let hasHeader = false;
    for (let i = 0; i < dataLines.length; i += 1) {
      const cols = dataLines[i].split(/[,\t;|]+/).map((c) => c.trim());
      if (i === 0 && /^(sku|item|material)/i.test(cols[0])) {
        hasHeader = true;
        continue;
      }
      const isShort = cols.length <= 4;
      rows.push({
        rawSku: (cols[0] || '').toUpperCase(),
        productName: cols[1] || '',
        specs: '',
        targetHub: cols[2] || '',
        quantity: Number(cols[3]),
        uom: 'Units',
        unitPrice: Number(cols[4]),
        currency: 'INR',
        supplier: cols[5] || '',
        reorderPoint: Number(cols[6] ?? 20),
        confidence: isShort ? 0.62 : 0.94,
        sourceSnippet: dataLines[i].slice(0, 120),
        bbox: { topPct: Math.min(82, 12 + rows.length * 14), leftPct: 6, widthPct: 88, heightPct: 11 }
      });
    }
    if (!hasHeader && state.docAnalysis.sourceType === 'photo') {
      rows.forEach((r) => {
        if (r.confidence > 0.85) r.confidence = 0.78;
      });
    }
    return { memo, rows };
  }

  function tokenSimilarity(a, b) {
    const ta = new Set(String(a || '').toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length > 1));
    const tb = new Set(String(b || '').toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length > 1));
    if (ta.size === 0 || tb.size === 0) return 0;
    let hits = 0;
    ta.forEach((t) => { if (tb.has(t)) hits += 1; });
    return hits / Math.max(ta.size, tb.size);
  }

  function syncMemoInputsToState() {
    state.docAnalysis.memoMeta = {
      docTitle: dom.memoDocTitle?.value.trim() || '',
      docDate: dom.memoDocDate?.value.trim() || '',
      sender: dom.memoSender?.value.trim() || '',
      department: dom.memoDept?.value.trim() || '',
      defaultHub: dom.memoDefaultHub?.value || '',
      approvalSigner: dom.memoApprovalSigner?.value.trim() || '',
      approvalDate: dom.memoApprovalDate?.value.trim() || '',
      statedTotal: dom.memoStatedTotal?.value.trim() || '',
      overrideReason: dom.memoOverrideReason?.value.trim() || ''
    };
  }

  function populateMemoInputsFromState() {
    const m = state.docAnalysis.memoMeta;
    if (dom.memoDocTitle) dom.memoDocTitle.value = m.docTitle || '';
    if (dom.memoDocDate) dom.memoDocDate.value = m.docDate || '';
    if (dom.memoSender) dom.memoSender.value = m.sender || '';
    if (dom.memoDept) dom.memoDept.value = m.department || '';
    if (dom.memoDefaultHub) dom.memoDefaultHub.value = VALID_HUBS.includes(m.defaultHub) ? m.defaultHub : '';
    if (dom.memoApprovalSigner) dom.memoApprovalSigner.value = m.approvalSigner || '';
    if (dom.memoApprovalDate) dom.memoApprovalDate.value = m.approvalDate || '';
    if (dom.memoStatedTotal) dom.memoStatedTotal.value = m.statedTotal || '';
    if (dom.memoOverrideReason) dom.memoOverrideReason.value = m.overrideReason || '';
  }

  function reconcileAndValidateBatch(rows) {
    const seenSkus = new Set();
    let pendingCounter = 1;
    let warningsCount = 0;
    let errorsCount = 0;
    const blockers = [];
    const memo = state.docAnalysis.memoMeta;

    const classified = rows.map((row, idx) => {
      const excluded = Boolean(row.excluded);
      let rawSku = String(row.sku || row.rawSku || '').trim().toUpperCase();
      if (rawSku === '(MISSING)') rawSku = '';
      const cleanName = String(row.productName || '').replace('(Missing Product Name)', '').trim();
      const cleanSupplier = String(row.supplier || '').trim();
      const cleanUom = String(row.uom || 'Units').trim();
      const validQty = Number.isFinite(row.orderQty ?? row.quantity) && (row.orderQty ?? row.quantity) > 0;
      const validPrice = Number.isFinite(row.unitPrice) && row.unitPrice > 0;

      let resolvedHub = String(row.targetHub || row.warehouse || '').trim();
      let hubSuggested = false;
      if (!VALID_HUBS.includes(resolvedHub)) {
        if (VALID_HUBS.includes(memo.defaultHub)) {
          resolvedHub = memo.defaultHub;
          hubSuggested = true;
        } else {
          resolvedHub = '';
        }
      }

      let existing = rawSku && !rawSku.startsWith('PENDING-SKU-')
        ? state.inventory.find((i) => i.sku.toUpperCase() === rawSku)
        : null;

      let suggestedMatchSku = row.suggestedMatchSku || null;
      let suggestedMatchName = row.suggestedMatchName || '';
      let matchConfirmed = Boolean(row.matchConfirmed);

      if (!existing && !rawSku && cleanName) {
        const scored = state.inventory
          .map((item) => ({
            item,
            score: tokenSimilarity(`${cleanName} ${row.specs || ''} ${cleanSupplier}`, `${item.name} ${item.supplier}`)
          }))
          .filter((x) => x.score >= 0.45)
          .sort((a, b) => b.score - a.score);
        if (scored.length === 1) {
          suggestedMatchSku = scored[0].item.sku;
          suggestedMatchName = scored[0].item.name;
        }
      }

      if (!rawSku) {
        rawSku = `PENDING-SKU-${pendingCounter++}`;
      }
      const isPendingSku = rawSku.startsWith('PENDING-SKU-');

      const missingReasons = [];
      if (isPendingSku) missingReasons.push('Missing SKU / ID');
      if (!cleanName) missingReasons.push('Missing Product Name');
      if (!resolvedHub) missingReasons.push('Missing Target Hub');
      if (!cleanSupplier) missingReasons.push('Missing Supplier');
      if (!cleanUom) missingReasons.push('Missing UOM');
      if (!validQty) missingReasons.push('Invalid Qty');
      if (!validPrice) missingReasons.push('Price Unread');
      if (suggestedMatchSku && !matchConfirmed && isPendingSku) missingReasons.push('Confirm Suggested Match');
      if ((row.confidence ?? 1) < 0.75 && !row.ocrVerified) missingReasons.push('Verify Reading');

      let flag = 'NEW_SKU';
      let badgeClass = 'status-ordered';
      let currentStock = 0;
      let selected = excluded ? false : Boolean(row.selected);

      if (excluded) {
        flag = 'EXCLUDED';
        badgeClass = 'status-low';
      } else if (missingReasons.length > 0) {
        flag = isPendingSku ? 'MISSING_SKU' : 'INVALID_ROW';
        badgeClass = 'status-critical';
        errorsCount += 1;
        blockers.push(`Row ${idx + 1}: ${missingReasons.join(', ')}`);
      } else if (seenSkus.has(rawSku)) {
        flag = 'DUPLICATE_SKU';
        badgeClass = 'status-low';
        warningsCount += 1;
        blockers.push(`Row ${idx + 1}: Duplicate SKU ${rawSku}`);
      } else {
        seenSkus.add(rawSku);
        if (existing) {
          currentStock = existing.currentStock;
          const reqQty = Math.round(row.orderQty ?? row.quantity);
          if (existing.currentStock <= existing.reorderPoint || existing.currentStock < reqQty) {
            flag = 'VALID_SHORTAGE';
            badgeClass = 'status-optimal';
            if (row._isInitial) selected = true;
          } else {
            flag = 'SUFFICIENT_STOCK';
            badgeClass = 'status-low';
            if (row._isInitial) selected = false;
            warningsCount += 1;
          }
        } else if (row._isInitial) {
          selected = true;
        }
      }

      return {
        sku: rawSku,
        isPendingSku,
        productName: cleanName,
        specs: row.specs || '',
        warehouse: resolvedHub,
        targetHub: resolvedHub,
        hubSuggested,
        supplier: cleanSupplier,
        uom: cleanUom,
        reorderPoint: Number.isFinite(row.reorderPoint) && row.reorderPoint >= 0 ? row.reorderPoint : 20,
        orderQty: validQty ? Math.round(row.orderQty ?? row.quantity) : 0,
        unitPrice: validPrice ? Number(row.unitPrice) : 0,
        currency: row.currency || 'INR',
        currentStock,
        confidence: row.confidence ?? 0.95,
        ocrVerified: Boolean(row.ocrVerified),
        sourceSnippet: row.sourceSnippet || '',
        bbox: row.bbox || null,
        suggestedMatchSku,
        suggestedMatchName,
        matchConfirmed,
        missingReasons,
        excluded,
        flag,
        badgeClass,
        selected
      };
    });

    const activeRows = classified.filter((i) => !i.excluded && (state.docAnalysis.orderMode === 'auto' ? (i.flag === 'VALID_SHORTAGE' || i.flag === 'NEW_SKU') : i.selected));
    const calculatedTotal = activeRows.reduce((s, r) => s + r.orderQty * r.unitPrice, 0);
    const statedVal = parseFloat(memo.statedTotal);
    const hasTotalMismatch = Number.isFinite(statedVal) && statedVal > 0 && Math.abs(calculatedTotal - statedVal) > 1;
    const hasUnverifiedApproval = state.docAnalysis.sourceType === 'photo' && (!memo.approvalSigner || !memo.approvalDate);

    if (hasTotalMismatch && !memo.overrideReason) {
      blockers.push(`Memo: Calculated (${formatCurrency(calculatedTotal)}) ≠ Stated (${formatCurrency(statedVal)}) — enter Override Note`);
    }
    if (hasUnverifiedApproval && !memo.overrideReason) {
      blockers.push('Memo: Enter Approver & Stamp Date (or Override Note)');
    }

    return { classified, warningsCount, errorsCount, blockers, calculatedTotal, statedVal, hasTotalMismatch };
  }

  function renderPhotoBboxOverlays(items) {
    if (!dom.docBboxOverlay) return;
    if (state.docAnalysis.sourceType !== 'photo') {
      dom.docBboxOverlay.innerHTML = '';
      return;
    }
    dom.docBboxOverlay.innerHTML = items
      .filter((it) => it.bbox)
      .map((it, idx) => {
        const cls = it.missingReasons.length > 0 ? 'error' : it.flag === 'SUFFICIENT_STOCK' ? 'warning' : '';
        return `<div class="bbox-rect ${cls}" data-bbox-idx="${idx}" style="top:${it.bbox.topPct}%;left:${it.bbox.leftPct}%;width:${it.bbox.widthPct}%;height:${it.bbox.heightPct}%;">
          <span class="bbox-tag">Row ${idx + 1} (${Math.round((it.confidence || 0.7) * 100)}%)</span>
        </div>`;
      })
      .join('');
  }

  function analyzeDocumentContent(rawInput) {
    syncMemoInputsToState();
    const { memo, rows } = extractProcurementMemoAndLines(rawInput ?? state.docAnalysis.rawText ?? '');
    state.docAnalysis.memoMeta = memo;
    populateMemoInputsFromState();

    // Ensure Memo Header & Override panel is visible when memo metadata or photo exists
    const hasMemoFields = Boolean(memo.docTitle || memo.docDate || memo.sender || memo.defaultHub || memo.approvalSigner || memo.statedTotal);
    if (state.docAnalysis.sourceType === 'photo') {
      dom.docPhotoMemoSplit?.classList.remove('hidden', 'no-photo');
      dom.photoViewerPanel?.classList.remove('hidden');
    } else if (hasMemoFields) {
      dom.docPhotoMemoSplit?.classList.remove('hidden');
      dom.docPhotoMemoSplit?.classList.add('no-photo');
      dom.photoViewerPanel?.classList.add('hidden');
    }

    if (rows.length === 0) {
      showToast('No line items found. Upload a spreadsheet/photo or enter lines to analyze.');
      return;
    }

    const batchId = state.docAnalysis.batchId || `BATCH-${Date.now().toString().slice(-6)}`;
    const fileName = state.docAnalysis.fileName || `Intake-${new Date().toISOString().slice(0, 10)}.csv`;

    const initialRows = rows.map((r) => ({ ...r, orderQty: r.quantity, selected: true, _isInitial: true }));
    const result = reconcileAndValidateBatch(initialRows);
    state.docAnalysis.batchId = batchId;
    state.docAnalysis.fileName = fileName;
    state.docAnalysis.items = result.classified;
    state.docAnalysis.blockers = result.blockers;

    const actor = state.currentUser ? state.currentUser.displayName : 'User';
    const role = state.currentUser ? state.currentUser.role : 'Manager';

    if (window.BtpStore) {
      const existingDoc = window.BtpStore.getDocuments().find((d) => d.batchId === batchId);
      const docPayload = {
        batchId,
        fileName,
        uploadedBy: actor,
        role,
        sourceType: state.docAnalysis.sourceType,
        imageDataUrl: state.docAnalysis.imageDataUrl,
        imageQuality: state.docAnalysis.imageQuality,
        memoMeta: state.docAnalysis.memoMeta,
        totalRows: result.classified.length,
        status: result.blockers.length > 0 ? 'Action Required' : 'Ready for PO',
        itemsParsed: result.classified.length,
        posGenerated: 0,
        totalBudget: result.calculatedTotal,
        itemsSummary: `${result.classified.filter((i) => i.flag === 'VALID_SHORTAGE' || i.flag === 'NEW_SKU').length} ready, ${result.warningsCount} warnings, ${result.errorsCount} blocked.`
      };
      if (existingDoc) window.BtpStore.updateDocumentBatch(batchId, docPayload);
      else window.BtpStore.recordDocument(docPayload);

      window.BtpStore.logAudit({
        action: 'Batch Reconciled',
        actor,
        actorRole: role,
        targetSku: `${batchId} (${fileName})`,
        warehouse: memo.defaultHub || 'All Warehouses',
        details: `Parsed ${result.classified.length} lines (${state.docAnalysis.sourceType}); ${result.blockers.length} blocker(s) detected.`
      });
      renderActivityFeed();
    }

    renderDocumentAnalysis();
    showToast(`Reconciled ${result.classified.length} rows (${batchId})`);
  }

  function updateDocSummaryStats() {
    const items = state.docAnalysis.items;
    const result = reconcileAndValidateBatch(items);
    state.docAnalysis.items = result.classified;
    state.docAnalysis.blockers = result.blockers;

    const ready = result.classified.filter((i) => !i.excluded && (i.flag === 'VALID_SHORTAGE' || i.flag === 'NEW_SKU')).length;
    const activeRows = result.classified.filter(
      (i) => !i.excluded && (state.docAnalysis.orderMode === 'auto' ? (i.flag === 'VALID_SHORTAGE' || i.flag === 'NEW_SKU') : i.selected)
    );

    if (dom.docBatchBreadcrumb) dom.docBatchBreadcrumb.textContent = `Ingestion ${state.docAnalysis.batchId || 'Pending'}`;
    if (dom.extractedBulletsBadge) {
      dom.extractedBulletsBadge.textContent = `${result.classified.length} Bullets Extracted · ${result.blockers.length === 0 && result.classified.length > 0 ? 'Reconciled' : 'Review'}`;
    }
    if (dom.totalReconciliationLine) {
      let estimatePart = '<span style="color:var(--text-muted);font-weight:500;">(No Memo Estimate Stated)</span>';
      if (Number.isFinite(result.statedVal) && result.statedVal > 0) {
        const diff = result.calculatedTotal - result.statedVal;
        const sign = diff > 0 ? '+' : diff < 0 ? '-' : '';
        const diffLabel = `${sign}${formatCurrency(Math.abs(diff))}`;
        estimatePart = `(Memo Estimate: ~${formatCurrency(result.statedVal)} | Difference: <strong>${diffLabel}</strong>) ${result.hasTotalMismatch ? '<span class="status-pill status-critical" style="margin-left:6px;">Mismatch</span>' : '<span class="status-pill status-optimal" style="margin-left:6px;">Matched</span>'}`;
      }
      dom.totalReconciliationLine.innerHTML = `<span><strong>${result.classified.length}</strong> extracted · Total Calculated: <strong class="tabular-nums">${formatCurrency(result.calculatedTotal)}</strong> ${estimatePart}</span>`;
    }

    // Action Required Banner
    if (dom.docActionRequiredBanner) {
      if (result.blockers.length > 0) {
        dom.docActionRequiredBanner.classList.remove('hidden');
        if (dom.actionRequiredTitle) dom.actionRequiredTitle.textContent = `Action Required Before Ordering (${result.blockers.length} blocker${result.blockers.length === 1 ? '' : 's'})`;
        if (dom.actionRequiredSub) dom.actionRequiredSub.textContent = result.blockers.slice(0, 2).join(' • ');
      } else {
        dom.docActionRequiredBanner.classList.add('hidden');
      }
    }

    // Hub Split Preview
    if (dom.hubSplitPreview) {
      const hubGroups = {};
      activeRows.forEach((r) => {
        const key = r.targetHub || 'Unassigned Hub';
        hubGroups[key] = (hubGroups[key] || 0) + 1;
      });
      dom.hubSplitPreview.innerHTML = Object.entries(hubGroups)
        .map(([hub, cnt]) => `<span class="hub-chip">${escapeHtml(hub)}: ${cnt} line(s)</span>`)
        .join('');
    }

    // Order Gate Checklist & Hard Block
    const canOrder = result.blockers.length === 0 && activeRows.length > 0;
    if (dom.orderRequiredBtn) dom.orderRequiredBtn.disabled = !canOrder;
    if (dom.orderGateChecklist) {
      dom.orderGateChecklist.classList.toggle('ready', canOrder);
      if (canOrder) {
        dom.orderGateChecklist.textContent = `✓ All checks passed (${activeRows.length} line(s) ready for per-hub PO generation).`;
      } else if (result.blockers.length > 0) {
        dom.orderGateChecklist.innerHTML = result.blockers.slice(0, 4).map((b) => `<div>• ${escapeHtml(b)}</div>`).join('') +
          (result.blockers.length > 4 ? `<div>• +${result.blockers.length - 4} more...</div>` : '');
      } else {
        dom.orderGateChecklist.textContent = 'Select at least one valid row to generate Purchase Orders.';
      }
    }

    renderPhotoBboxOverlays(result.classified);
  }

  function setBatchOrderMode(mode) {
    state.docAnalysis.orderMode = mode;
    const isAuto = mode === 'auto';
    dom.modeReviewBtn?.classList.toggle('active', !isAuto);
    dom.modeAutoBtn?.classList.toggle('active', isAuto);
    dom.budgetCapWrap?.classList.toggle('hidden', !isAuto);
    if (dom.orderRequiredBtn) dom.orderRequiredBtn.textContent = isAuto ? 'Auto-Order Valid Rows' : 'Add All to Ordering';
    updateDocSummaryStats();
  }

  function renderDocumentAnalysis() {
    dom.intakeBreadcrumbBar?.classList.remove('hidden');
    dom.docWorkspaceSplit?.classList.remove('hidden');
    dom.docReviewCard?.classList.remove('hidden');
    updateDocSummaryStats();

    const items = state.docAnalysis.items;
    if (items.length === 0) {
      dom.docReviewTableBody.innerHTML = `<tr><td colspan="11" style="text-align:center;padding:24px;color:var(--text-muted);">No bullet rows extracted yet. Click <strong>Re-Analyse Memo</strong> or <strong>+ Add Row</strong> to enter items.</td></tr>`;
      if (dom.docReviewTableFoot) dom.docReviewTableFoot.innerHTML = '';
      return;
    }

    dom.docReviewTableBody.innerHTML = items
      .map((item, idx) => {
        const skuInvalid = item.isPendingSku;
        const nameInvalid = !item.productName;
        const hubInvalid = !item.targetHub;
        const supInvalid = !item.supplier;
        const uomInvalid = !item.uom;
        const qtyInvalid = item.orderQty <= 0;
        const priceInvalid = item.unitPrice <= 0;

        return `
        <tr data-doc-row="${idx}" style="${item.excluded ? 'opacity:0.55;' : ''}">
          <td>
            <div style="display:flex;align-items:center;gap:5px;">
              <input type="checkbox" class="doc-row-check" data-doc-idx="${idx}" ${item.selected ? 'checked' : ''} ${item.excluded ? 'disabled' : ''} />
              <strong style="font-size:12px;">${idx + 1}</strong>
            </div>
          </td>
          <td>
            <input type="text" class="doc-supplier-input tabular-nums ${skuInvalid ? 'field-invalid' : ''}" data-doc-field="sku" data-doc-row-idx="${idx}" value="${escapeHtml(item.sku)}" placeholder="SKU-####" style="width:94px;" ${item.excluded ? 'disabled' : ''} />
            ${item.suggestedMatchSku && !item.matchConfirmed ? `<div class="sku-action-group"><button type="button" class="btn btn-primary btn-xs" data-doc-action="confirm-match" data-doc-row-idx="${idx}">Confirm ${escapeHtml(item.suggestedMatchSku)}</button></div>` : ''}
            ${item.isPendingSku && !item.excluded ? `<div class="sku-action-group"><button type="button" class="btn btn-secondary btn-xs" data-doc-action="link-sku" data-doc-row-idx="${idx}">Link</button><button type="button" class="btn btn-secondary btn-xs" data-doc-action="create-sku" data-doc-row-idx="${idx}">Create</button></div>` : ''}
          </td>
          <td>
            <input type="text" class="doc-supplier-input ${nameInvalid ? 'field-invalid' : ''}" data-doc-field="productName" data-doc-row-idx="${idx}" value="${escapeHtml(item.productName)}" placeholder="Item Name" style="width:140px;" ${item.excluded ? 'disabled' : ''} />
          </td>
          <td>
            <select class="doc-supplier-input ${hubInvalid ? 'field-invalid' : ''}" data-doc-field="targetHub" data-doc-row-idx="${idx}" style="width:112px;" ${item.excluded ? 'disabled' : ''}>
              <option value="">-- Hub --</option>
              ${VALID_HUBS.map((h) => `<option value="${h}" ${item.targetHub === h ? 'selected' : ''}>${h}</option>`).join('')}
            </select>
          </td>
          <td class="text-right"><input type="number" class="doc-qty-input tabular-nums ${qtyInvalid ? 'field-invalid' : ''}" data-doc-field="orderQty" data-doc-row-idx="${idx}" min="1" value="${item.orderQty}" style="width:62px;" ${item.excluded ? 'disabled' : ''} /></td>
          <td><input type="text" class="doc-supplier-input ${uomInvalid ? 'field-invalid' : ''}" data-doc-field="uom" data-doc-row-idx="${idx}" value="${escapeHtml(item.uom)}" placeholder="Unit" style="width:60px;" ${item.excluded ? 'disabled' : ''} /></td>
          <td class="text-right"><input type="number" class="doc-qty-input tabular-nums ${priceInvalid ? 'field-invalid' : ''}" data-doc-field="unitPrice" data-doc-row-idx="${idx}" min="0.01" step="0.01" value="${item.unitPrice}" style="width:74px;" ${item.excluded ? 'disabled' : ''} /></td>
          <td class="text-right tabular-nums">${formatCurrency(item.orderQty * item.unitPrice)}</td>
          <td><input type="text" class="doc-supplier-input ${supInvalid ? 'field-invalid' : ''}" data-doc-field="supplier" data-doc-row-idx="${idx}" value="${escapeHtml(item.supplier)}" placeholder="Supplier" style="width:110px;" ${item.excluded ? 'disabled' : ''} /></td>
          <td class="text-right"><input type="number" class="doc-qty-input tabular-nums" data-doc-field="reorderPoint" data-doc-row-idx="${idx}" min="0" value="${item.reorderPoint}" style="width:54px;" ${item.excluded ? 'disabled' : ''} /></td>
          <td>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <span class="status-pill ${item.badgeClass}">${escapeHtml(item.flag)}</span>
              <button type="button" class="btn btn-secondary btn-xs" data-doc-action="delete-row" data-doc-row-idx="${idx}" title="Remove row">✕</button>
            </div>
            ${item.missingReasons.map((r) => `<span class="field-reason-tag">${escapeHtml(r)}</span>`).join(' ')}
          </td>
        </tr>`;
      })
      .join('');

    if (dom.docReviewTableFoot) {
      const activeRows = items.filter((i) => !i.excluded);
      const uniqueHubs = new Set(activeRows.map((i) => i.targetHub).filter(Boolean)).size;
      const totalQty = activeRows.reduce((s, i) => s + i.orderQty, 0);
      const grandTotal = activeRows.reduce((s, i) => s + i.orderQty * i.unitPrice, 0);
      const readyToOrder = state.docAnalysis.blockers.length === 0 && activeRows.length > 0;
      dom.docReviewTableFoot.innerHTML = `
        <tr>
          <td>Total</td>
          <td>${activeRows.length} items</td>
          <td></td>
          <td>${uniqueHubs} Hub${uniqueHubs === 1 ? '' : 's'}</td>
          <td class="text-right tabular-nums">${formatNumber(totalQty)}</td>
          <td></td>
          <td></td>
          <td class="text-right tabular-nums">${formatCurrency(grandTotal)}</td>
          <td></td>
          <td></td>
          <td><span class="status-pill ${readyToOrder ? 'status-optimal' : 'status-low'}">${readyToOrder ? 'Ready for Order' : 'Needs Review'}</span></td>
        </tr>
      `;
    }
  }

  function openLinkSkuModal(rowIdx) {
    state.docAnalysis.activeLinkIdx = rowIdx;
    if (dom.linkSkuSearchInput) dom.linkSkuSearchInput.value = '';
    renderLinkSkuResults('');
    dom.linkSkuModal?.classList.remove('hidden');
  }

  function renderLinkSkuResults(query) {
    if (!dom.linkSkuResultsList) return;
    const q = String(query || '').trim().toLowerCase();
    const matches = state.inventory.filter(
      (it) => !q || it.sku.toLowerCase().includes(q) || it.name.toLowerCase().includes(q) || it.supplier.toLowerCase().includes(q)
    );
    if (matches.length === 0) {
      dom.linkSkuResultsList.innerHTML = '<div style="font-size:13px;color:var(--text-muted);padding:12px;">No matching catalog SKUs found. Use "Create SKU" on the row to add a new catalog item.</div>';
      return;
    }
    dom.linkSkuResultsList.innerHTML = matches.slice(0, 12).map((it) => `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border:1px solid var(--border-color);border-radius:6px;background:var(--bg-canvas);">
        <div>
          <div style="font-size:12.5px;font-weight:700;color:var(--brand-primary);">${escapeHtml(it.sku)} — ${escapeHtml(it.name)}</div>
          <div style="font-size:11.5px;color:var(--text-muted);">${escapeHtml(it.warehouse)} • ${escapeHtml(it.supplier)} • Stock: ${it.currentStock}</div>
        </div>
        <button type="button" class="btn btn-primary btn-xs" data-pick-catalog-sku="${escapeHtml(it.sku)}">Select</button>
      </div>
    `).join('');
  }

  function handleOrderRequiredItems() {
    syncMemoInputsToState();
    updateDocSummaryStats();
    if (state.docAnalysis.blockers.length > 0) {
      showToast(`Order blocked: ${state.docAnalysis.blockers[0]}`);
      return;
    }

    const items = state.docAnalysis.items;
    const isAuto = state.docAnalysis.orderMode === 'auto';
    const budgetCap = isAuto ? parseFloat(dom.batchBudgetCapInput?.value) || Infinity : Infinity;

    const candidates = isAuto
      ? items.filter((i) => !i.excluded && (i.flag === 'VALID_SHORTAGE' || i.flag === 'NEW_SKU') && i.orderQty > 0 && i.unitPrice > 0)
      : items.filter((i) => !i.excluded && i.selected && i.missingReasons.length === 0 && i.orderQty > 0 && i.unitPrice > 0);

    const rejected = items.filter((i) => i.excluded || i.missingReasons.length > 0);
    const orderedRows = [];
    const overBudgetRows = [];
    let runningBudget = 0;

    for (const row of candidates) {
      const lineTotal = row.orderQty * row.unitPrice;
      if (runningBudget + lineTotal <= budgetCap) {
        orderedRows.push(row);
        runningBudget += lineTotal;
      } else {
        overBudgetRows.push(row);
      }
    }

    if (orderedRows.length === 0) {
      showToast(overBudgetRows.length > 0 ? 'All candidate rows exceed the specified Budget Cap.' : 'No valid rows selected to order.');
      return;
    }

    const actor = state.currentUser ? state.currentUser.displayName : 'Supply Manager';
    const role = state.currentUser ? state.currentUser.role : 'Manager';
    const docName = state.docAnalysis.fileName || 'Intake Batch';
    const batchId = state.docAnalysis.batchId || `BATCH-${Date.now().toString().slice(-6)}`;

    // Split into separate POs per (targetHub, supplier)
    const poByHubSupplier = new Map();
    orderedRows.forEach((row) => {
      const key = `${row.targetHub}||${row.supplier}`;
      if (!poByHubSupplier.has(key)) {
        poByHubSupplier.set(key, String(state.nextPoNumber++));
      }
      const poNumber = poByHubSupplier.get(key);
      const poValue = row.orderQty * row.unitPrice;

      let invItem = state.inventory.find((i) => i.sku.toUpperCase() === row.sku);
      if (!invItem) {
        invItem = {
          sku: row.sku,
          name: row.productName,
          category: 'Electronics',
          warehouse: row.targetHub,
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
        invItem.supplier = row.supplier;
        invItem.pendingPoValue = (invItem.pendingPoValue || 0) + poValue;
        invItem.pendingPoQty = (invItem.pendingPoQty || 0) + row.orderQty;
        invItem.poNumber = poNumber;
      }

      movementInbound[movementInbound.length - 1] += row.orderQty;

      if (window.BtpStore) {
        window.BtpStore.recordPurchaseOrder({
          poNumber,
          batchId,
          sku: row.sku,
          product: row.productName,
          quantity: row.orderQty,
          totalCost: poValue,
          orderedBy: actor,
          source: `${docName} (${batchId}) [${row.targetHub}]`
        });
        window.BtpStore.logAudit({
          action: 'PO Created',
          actor,
          actorRole: role,
          targetSku: `${row.sku} / PO #${poNumber}`,
          warehouse: row.targetHub,
          details: `Batch ${batchId}: Ordered ${formatNumber(row.orderQty)} ${row.uom} (${formatCurrency(poValue)}) from ${row.supplier}.`
        });
      }
    });

    const totalRejected = rejected.length + overBudgetRows.length;
    if (window.BtpStore) {
      window.BtpStore.saveInventory(state.inventory);
      window.BtpStore.updateDocumentBatch(batchId, {
        status: totalRejected > 0 ? 'Completed (Partial)' : 'Completed',
        posGenerated: poByHubSupplier.size,
        totalBudget: runningBudget,
        memoMeta: state.docAnalysis.memoMeta,
        itemsSummary: `${poByHubSupplier.size} hub-split PO(s): ` + orderedRows.map((s) => `${s.sku} (${s.orderQty})`).join(', ')
      });
      if (state.docAnalysis.memoMeta.overrideReason) {
        window.BtpStore.logAudit({
          action: 'Discrepancy Override',
          actor,
          actorRole: role,
          targetSku: batchId,
          warehouse: 'All Warehouses',
          details: `Override note recorded: "${state.docAnalysis.memoMeta.overrideReason}"`
        });
      }
      if (totalRejected > 0) {
        window.BtpStore.logAudit({
          action: 'Rejected Rows',
          actor,
          actorRole: role,
          targetSku: batchId,
          warehouse: 'All Warehouses',
          details: `Excluded/over-budget ${totalRejected} row(s) in ${batchId}.`
        });
      }
    }

    const hubCount = new Set(orderedRows.map((r) => r.targetHub)).size;
    renderAll();
    const poList = Array.from(poByHubSupplier.values()).map((n) => `PO #${n}`).join(', ');
    if (dom.orderSuccessBanner) {
      dom.orderSuccessBanner.innerHTML = `
        <div><strong>Added to Ordering:</strong> ${orderedRows.length} item(s) across ${hubCount} hub(s) (${escapeHtml(poList)}) totaling <strong>${formatCurrency(runningBudget)}</strong> for Batch ${escapeHtml(batchId)}.</div>
        <button type="button" class="btn btn-secondary btn-sm" id="viewCreatedPosBtn">View Created POs</button>
      `;
      dom.orderSuccessBanner.classList.remove('hidden');
      document.getElementById('viewCreatedPosBtn')?.addEventListener('click', () => {
        if (state.currentUser?.role === 'Admin') {
          switchWorkspaceView('admin');
          switchAdminSubTab('pos');
        } else {
          switchWorkspaceView('dashboard');
        }
      });
    }
    showToast(`Added ${orderedRows.length} item(s) across ${hubCount} hub(s) (${poByHubSupplier.size} POs) totaling ${formatCurrency(runningBudget)}`);
  }

  function exportExtractedRowsToXlsx() {
    if (typeof XLSX === 'undefined') {
      showToast('Excel export library (SheetJS) is not loaded.');
      return;
    }
    const items = state.docAnalysis.items;
    if (!items || items.length === 0) {
      showToast('No extracted rows to export.');
      return;
    }
    const m = state.docAnalysis.memoMeta;
    const batchId = state.docAnalysis.batchId || 'BATCH';
    const grandTotal = items.reduce((s, r) => s + r.orderQty * r.unitPrice, 0);

    const aoa = [
      ['FillStock Extracted Procurement Batch', batchId],
      ['Document Title', m.docTitle || '', 'Memo Date', m.docDate || '', 'Sender / Dept', m.sender || ''],
      ['Default Target Hub', m.defaultHub || '', 'Approver / Stamp', m.approvalSigner || '', 'Approval Date', m.approvalDate || ''],
      ['Stated Memo Total (INR)', m.statedTotal || '', 'Calculated Grand Total (INR)', grandTotal],
      [],
      ['Row #', 'SKU', 'Item Name', 'Specs', 'Target Hub', 'Quantity', 'Unit', 'Unit Price (INR)', 'Supplier', 'Min Reorder', 'Line Total (INR)', 'Status']
    ];
    items.forEach((r, idx) => {
      aoa.push([
        idx + 1,
        r.sku,
        r.productName,
        r.specs || '',
        r.targetHub || '',
        r.orderQty,
        r.uom || 'Units',
        r.unitPrice,
        r.supplier || '',
        r.reorderPoint ?? 20,
        r.orderQty * r.unitPrice,
        r.flag
      ]);
    });
    aoa.push([]);
    aoa.push(['', '', '', '', '', '', '', '', '', 'Grand Total (INR)', grandTotal]);

    const ws = XLSX.utils.aoa_to_sheet(aoa);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Extracted_Requisition');
    const outName = `fillstock-extracted-${batchId}.xlsx`;
    XLSX.writeFile(wb, outName);

    window.BtpStore?.logAudit({
      action: 'Exported Extracted Excel',
      actor: state.currentUser ? state.currentUser.displayName : 'User',
      actorRole: state.currentUser ? state.currentUser.role : 'Manager',
      targetSku: `${batchId} (${outName})`,
      warehouse: m.defaultHub || 'All Warehouses',
      details: `Exported ${items.length} extracted row(s) (${formatCurrency(grandTotal)}) to ${outName}.`
    });
    showToast(`Exported ${outName}`);
  }

  // =========================================================================
  // Workspace Navigation & Admin View
  // =========================================================================
  function switchWorkspaceView(viewName) {
    const role = state.currentUser ? state.currentUser.role : 'Staff';
    if (viewName === 'admin' && role !== 'Admin') {
      dom.accessDeniedModal?.classList.remove('hidden');
      return;
    }
    if (viewName === 'documents' && role === 'Staff') {
      viewName = 'dashboard';
    }
    state.activeView = viewName;

    dom.dashboardView?.classList.toggle('hidden', viewName !== 'dashboard');
    dom.documentsView?.classList.toggle('hidden', viewName !== 'documents');
    dom.adminAuditView?.classList.toggle('hidden', viewName !== 'admin');
    window.scrollTo({ top: 0, behavior: 'instant' });

    dom.navDashboardBtn?.classList.toggle('active', viewName === 'dashboard');
    dom.navDocumentsBtn?.classList.toggle('active', viewName === 'documents');
    dom.navAdminBtn?.classList.toggle('active', viewName === 'admin');

    if (dom.shellPageTitle) {
      const titles = {
        dashboard: 'Inventory & Procurement',
        documents: 'Documents & Bulk Auto-Order',
        admin: 'Admin & Audit Logs'
      };
      dom.shellPageTitle.textContent = titles[viewName] || 'Inventory & Procurement';
    }

    if (viewName === 'admin') renderAdminAuditView();
  }

  function switchAdminSubTab(tabName) {
    state.activeAdminTab = tabName;
    dom.adminSubTabs.forEach((btn) => {
      const selected = btn.dataset.adminTab === tabName;
      btn.classList.toggle('active', selected);
      btn.setAttribute('aria-selected', String(selected));
    });
    dom.auditLogsPanel?.classList.toggle('hidden', tabName !== 'audit');
    dom.usersRegistryPanel?.classList.toggle('hidden', tabName !== 'users');
    dom.purchaseOrdersPanel?.classList.toggle('hidden', tabName !== 'pos');
    dom.uploadedDocsPanel?.classList.toggle('hidden', tabName !== 'docs');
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

    const query = (dom.auditSearchInput?.value || '').trim().toLowerCase();
    const filterVal = dom.auditActionFilter?.value || 'All';

    const filteredLogs = logs.filter((log) => {
      const matchesFilter = filterVal === 'All' || (filterVal.startsWith('Role:') ? log.actorRole === filterVal.slice(5) : log.action === filterVal);
      const matchesQuery = !query || log.actor.toLowerCase().includes(query) || log.action.toLowerCase().includes(query) || (log.targetSku || '').toLowerCase().includes(query) || (log.details || '').toLowerCase().includes(query);
      return matchesFilter && matchesQuery;
    });

    dom.auditLogsTableBody.innerHTML =
      filteredLogs
        .map((log) => {
          const ts = new Date(log.timestamp).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'medium' });
          return `<tr><td class="tabular-nums">${ts}</td><td><span class="status-pill ${getAuditBadgeClass(log.action)}">${escapeHtml(log.action)}</span></td><td><strong>${escapeHtml(log.actor)}</strong></td><td><span class="status-pill status-ordered">${escapeHtml(log.actorRole)}</span></td><td class="tabular-nums">${escapeHtml(log.targetSku || '-')}</td><td>${escapeHtml(log.details)}</td></tr>`;
        })
        .join('') || `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:24px;">No activity recorded yet.</td></tr>`;

    const filteredUsers = users.filter((u) => !query || u.displayName.toLowerCase().includes(query) || u.username.toLowerCase().includes(query) || u.role.toLowerCase().includes(query));
    dom.usersRegistryTableBody.innerHTML =
      filteredUsers
        .map((u) => {
          const created = u.createdAt ? new Date(u.createdAt).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }) : '-';
          const last = u.lastLogin ? new Date(u.lastLogin).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'medium' }) : 'Never';
          return `<tr><td><strong>${escapeHtml(u.displayName)}</strong></td><td>${escapeHtml(u.username)}</td><td><span class="status-pill status-ordered">${escapeHtml(u.roleLabel || u.role)}</span></td><td>${escapeHtml(u.warehouse)}</td><td class="tabular-nums">${created}</td><td class="tabular-nums">${last}</td></tr>`;
        })
        .join('') || `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:24px;">No registered users yet.</td></tr>`;

    const filteredPos = pos.filter((po) => !query || po.poNumber.toLowerCase().includes(query) || po.sku.toLowerCase().includes(query) || (po.product || '').toLowerCase().includes(query) || (po.orderedBy || '').toLowerCase().includes(query));
    dom.purchaseOrdersTableBody.innerHTML =
      filteredPos
        .map((po) => {
          const ts = new Date(po.createdAt).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'medium' });
          return `<tr><td class="tabular-nums"><strong>PO #${escapeHtml(po.poNumber)}</strong></td><td class="tabular-nums">${escapeHtml(po.sku)}</td><td>${escapeHtml(po.product || '-')}</td><td class="text-right tabular-nums">${formatNumber(po.quantity)}</td><td class="text-right tabular-nums">${formatCurrency(po.totalCost)}</td><td>${escapeHtml(po.orderedBy)}</td><td>${escapeHtml(po.source || 'Manual Restock')}</td><td class="tabular-nums">${ts}</td><td><span class="status-pill status-ordered">${escapeHtml(po.status || 'Open')}</span></td></tr>`;
        })
        .join('') || `<tr><td colspan="9" style="text-align:center;color:var(--text-muted);padding:24px;">No purchase orders created yet.</td></tr>`;

    const filteredDocs = docs.filter((d) => !query || d.fileName.toLowerCase().includes(query) || (d.uploadedBy || '').toLowerCase().includes(query));
    dom.uploadedDocsTableBody.innerHTML =
      filteredDocs
        .map((d) => {
          const ts = new Date(d.uploadedAt).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'medium' });
          return `<tr><td class="tabular-nums"><strong>${escapeHtml(d.batchId || d.id)}</strong></td><td><strong>${escapeHtml(d.fileName)}</strong></td><td>${escapeHtml(d.uploadedBy)}</td><td><span class="status-pill status-ordered">${escapeHtml(d.role || 'Manager')}</span></td><td class="tabular-nums">${ts}</td><td><span class="status-pill ${d.posGenerated > 0 ? 'status-optimal' : 'status-low'}">${escapeHtml(d.status || 'Validated')}</span></td><td class="text-right tabular-nums">${formatNumber(d.itemsParsed)}</td><td class="text-right tabular-nums">${formatNumber(d.posGenerated)}</td><td class="text-right"><button type="button" class="btn btn-sm btn-secondary" data-view-doc="${escapeHtml(d.id)}">View Summary</button></td></tr>`;
        })
        .join('') || `<tr><td colspan="9" style="text-align:center;color:var(--text-muted);padding:24px;">No batch uploads analyzed yet.</td></tr>`;
  }

  function exportFilteredCsv() {
    const rows = getFilteredItems();
    const headers = ['SKU ID', 'Product Name', 'Category', 'Warehouse', 'Supplier', 'On-Hand Qty', 'Max Capacity', 'Reorder Point', 'Unit Price (INR)', 'Status'];
    const csvLines = [
      headers.map(escapeCsvCell).join(','),
      ...rows.map((item) => [item.sku, item.name, item.category, item.warehouse, item.supplier, item.currentStock, item.maxCapacity, item.reorderPoint, item.unitPrice, item.status].map(escapeCsvCell).join(','))
    ];
    downloadCsv(`fillstock-inventory-export-${new Date().toISOString().slice(0, 10)}.csv`, csvLines);
    showToast(`Exported ${rows.length} inventory item(s) to CSV`);
  }

  function exportAuditCsv() {
    if (!window.BtpStore) return;
    const logs = window.BtpStore.getAuditLogs();
    const headers = ['Timestamp', 'Action', 'Actor', 'Role', 'Target', 'Warehouse', 'Details'];
    const csvLines = [
      headers.map(escapeCsvCell).join(','),
      ...logs.map((l) => [l.timestamp, l.action, l.actor, l.actorRole, l.targetSku, l.warehouse, l.details].map(escapeCsvCell).join(','))
    ];
    downloadCsv(`fillstock-audit-logs-${new Date().toISOString().slice(0, 10)}.csv`, csvLines);
    showToast(`Exported ${logs.length} audit log records to CSV`);
  }

  // =========================================================================
  // Auth: Sign In, Sign Up, Session & Sign Out
  // =========================================================================
  function switchAuthMode(mode) {
    const isSignIn = mode === 'signin';
    state.authMode = mode;
    dom.tabSignInBtn?.classList.toggle('active', isSignIn);
    dom.tabSignUpBtn?.classList.toggle('active', !isSignIn);
    dom.tabSignInBtn?.setAttribute('aria-selected', String(isSignIn));
    dom.tabSignUpBtn?.setAttribute('aria-selected', String(!isSignIn));
    dom.loginForm?.classList.toggle('hidden', !isSignIn);
    dom.signUpForm?.classList.toggle('hidden', isSignIn);
    dom.loginError?.classList.add('hidden');
    dom.loginInfo?.classList.add('hidden');
    dom.signUpError?.classList.add('hidden');
    if (dom.heroAuthSwitchBtn) dom.heroAuthSwitchBtn.textContent = isSignIn ? 'SIGN UP' : 'SIGN IN';
    if (dom.heroSwitchPrompt) dom.heroSwitchPrompt.textContent = isSignIn ? 'Not a member?' : 'Already a member?';
    if (dom.heroInlineSwitchBtn) dom.heroInlineSwitchBtn.textContent = isSignIn ? 'Sign up now' : 'Sign in';
    dom.authDots?.forEach((dot) => {
      dot.classList.toggle('active', dot.dataset.authDot === mode);
    });
  }

  function triggerAuthShake(errorEl, message) {
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    }
    if (dom.loginCard) {
      dom.loginCard.classList.remove('shake-error');
      void dom.loginCard.offsetWidth;
      dom.loginCard.classList.add('shake-error');
    }
  }

  function applyRoleWorkspaceConfig(user) {
    const isStaff = user.role === 'Staff';
    const isAdmin = user.role === 'Admin';

    if (window.BtpStore) {
      state.inventory = window.BtpStore.getInventory().map((item) => ({ ...item }));
    }

    if (isStaff) {
      const wh = ['Chennai Hub', 'Bengaluru DC', 'Mumbai Depot'].includes(user.warehouse) ? user.warehouse : 'Chennai Hub';
      state.filters.warehouse = wh;
      if (dom.warehouseSelect) dom.warehouseSelect.value = wh;
      dom.roleContextPill.textContent = 'Operations Staff · Floor Ops';
      dom.roleContextPill.className = 'role-context-pill staff';
      dom.roleContextText.textContent = `Scoped to ${wh}. Use "+ Add Item (SKU)" or "Adjust Stock" to record picks & receipts.`;
      dom.roleContextHint.textContent = 'All floor actions sync permanently to Audit Logs';
      dom.exportCsvBtn?.classList.add('hidden');
    } else if (isAdmin) {
      state.filters.warehouse = 'All';
      if (dom.warehouseSelect) dom.warehouseSelect.value = 'All';
      dom.roleContextPill.textContent = 'System Admin · Governance & Audit';
      dom.roleContextPill.className = 'role-context-pill admin';
      dom.roleContextText.textContent = 'Full enterprise access. Inspect all Users, Documents, POs, and Audit Logs.';
      dom.roleContextHint.textContent = 'System Admin Role Active';
      dom.exportCsvBtn?.classList.remove('hidden');
    } else {
      state.filters.warehouse = 'All';
      if (dom.warehouseSelect) dom.warehouseSelect.value = 'All';
      dom.roleContextPill.textContent = 'Supply Manager · Procurement';
      dom.roleContextPill.className = 'role-context-pill';
      dom.roleContextText.textContent = 'Use "Restock" or "Documents & Intake" to create Purchase Orders.';
      dom.roleContextHint.textContent = 'POs sync permanently to centralized storage';
      dom.exportCsvBtn?.classList.remove('hidden');
    }

    dom.navDocumentsBtn?.classList.toggle('hidden', isStaff);
    dom.navAdminBtn?.classList.toggle('hidden', !isAdmin);

    if (dom.staffDocReadOnlyNotice && dom.docUploadCard) {
      dom.staffDocReadOnlyNotice.classList.toggle('hidden', !isStaff);
      dom.docUploadCard.classList.toggle('hidden', isStaff);
      if (isStaff) {
        dom.docSummaryStrip?.classList.add('hidden');
        dom.docReviewCard?.classList.add('hidden');
      }
    }
  }

  function applySession(user) {
    state.currentUser = user;
    if (dom.shellUserAvatar) dom.shellUserAvatar.textContent = user.initials || 'FS';
    if (dom.shellUserName) dom.shellUserName.textContent = user.displayName;
    if (dom.shellUserRole) dom.shellUserRole.textContent = user.roleLabel || user.role;

    applyRoleWorkspaceConfig(user);

    dom.loginView?.classList.add('hidden');
    dom.appView?.classList.remove('hidden');

    if (!state.chartsInitialized) {
      initCharts();
      state.chartsInitialized = true;
    }

    switchWorkspaceView('dashboard');
    renderAll();
  }

  function handleLoginSubmit(e) {
    e.preventDefault();
    if (!window.BtpStore) return;

    dom.loginError?.classList.add('hidden');
    dom.loginInfo?.classList.add('hidden');
    if (dom.loginSubmitBtn) dom.loginSubmitBtn.disabled = true;
    dom.loginSpinner?.classList.remove('hidden');

    const username = dom.loginUsername?.value || '';
    const password = dom.loginPassword?.value || '';

    setTimeout(() => {
      const result = window.BtpStore.authenticate(username, password);
      if (dom.loginSubmitBtn) dom.loginSubmitBtn.disabled = false;
      dom.loginSpinner?.classList.add('hidden');

      if (!result.ok) {
        triggerAuthShake(dom.loginError, result.error);
        return;
      }

      if (dom.rememberMeCheck?.checked) {
        try { localStorage.setItem('stockpulse_remembered_email', username); } catch (_) {}
      }

      applySession(result.user);
      showToast(`Welcome, ${result.user.displayName} (${result.user.roleLabel || result.user.role})`);
    }, 180);
  }

  function handleSignUpSubmit(e) {
    e.preventDefault();
    if (!window.BtpStore) return;

    dom.signUpError?.classList.add('hidden');
    const fullName = (dom.regFullName?.value || '').trim();
    const email = (dom.regEmail?.value || '').trim();
    const password = dom.regPassword?.value || '';
    const confirm = dom.regConfirmPassword?.value || '';
    const role = dom.regRole?.value || 'Manager';
    const warehouse = dom.regWarehouse?.value || 'Chennai Hub';

    if (!fullName || !email || !password) {
      triggerAuthShake(dom.signUpError, 'Please fill in Full Name, Email, and Password.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      triggerAuthShake(dom.signUpError, 'Please enter a valid work email address.');
      return;
    }
    if (password.length < 6) {
      triggerAuthShake(dom.signUpError, 'Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      triggerAuthShake(dom.signUpError, 'Passwords do not match.');
      return;
    }

    if (dom.signUpSubmitBtn) dom.signUpSubmitBtn.disabled = true;
    dom.signUpSpinner?.classList.remove('hidden');

    setTimeout(() => {
      const registerFn = window.BtpStore.registerUser || window.BtpStore.createUser;
      const result = registerFn({ fullName, email, password, role, warehouse });
      if (dom.signUpSubmitBtn) dom.signUpSubmitBtn.disabled = false;
      dom.signUpSpinner?.classList.add('hidden');

      if (!result.ok) {
        triggerAuthShake(dom.signUpError, result.error);
        return;
      }

      dom.signUpForm?.reset();
      applySession(result.user);
      showToast(`Account created! Signed in as ${result.user.displayName} (${result.user.roleLabel || result.user.role})`);
    }, 200);
  }

  function handleSignOut() {
    if (window.BtpStore) window.BtpStore.clearSession();
    state.currentUser = null;
    dom.appView?.classList.add('hidden');
    dom.loginView?.classList.remove('hidden');
    switchAuthMode('signin');
  }

  // =========================================================================
  // Event Binding & Bootstrap
  // =========================================================================
  function bindEvents() {
    dom.tabSignInBtn?.addEventListener('click', () => switchAuthMode('signin'));
    dom.tabSignUpBtn?.addEventListener('click', () => switchAuthMode('signup'));
    dom.heroAuthSwitchBtn?.addEventListener('click', () => {
      switchAuthMode(state.authMode === 'signup' ? 'signin' : 'signup');
    });
    dom.heroInlineSwitchBtn?.addEventListener('click', () => {
      switchAuthMode(state.authMode === 'signup' ? 'signin' : 'signup');
    });
    dom.authDots?.forEach((dot) => {
      dot.addEventListener('click', () => {
        const target = dot.dataset.authDot;
        if (target === 'signin' || target === 'signup') {
          switchAuthMode(target);
        } else if (target === 'roles') {
          switchAuthMode('signin');
          dom.authDots?.forEach((d) => d.classList.toggle('active', d.dataset.authDot === 'roles'));
          if (dom.loginInfo) {
            dom.loginInfo.textContent = 'Roles: System Admin (global audit), Supply Manager (bulk intake & POs), Operations Staff (hub picks & view).';
            dom.loginInfo.classList.remove('hidden');
          }
        }
      });
    });
    const HERO_INFO = {
      about: 'Manage inventory restocks, photo-to-order requisitions, and supplier approvals in one workspace.',
      features: 'Offline Tesseract.js OCR memo parsing, multi-hub PO splitting, Excel export, and RBAC audit trails.',
      support: 'Need access or a password reset? Contact your System Admin to review your role or credentials.'
    };
    dom.heroNavLinks?.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.heroTab;
        if (dom.authHeroSubtitle && HERO_INFO[key]) {
          dom.authHeroSubtitle.textContent = HERO_INFO[key];
        }
      });
    });

    dom.togglePasswordBtn?.addEventListener('click', () => {
      if (!dom.loginPassword) return;
      const isHidden = dom.loginPassword.type === 'password';
      dom.loginPassword.type = isHidden ? 'text' : 'password';
      dom.togglePasswordBtn.setAttribute('aria-pressed', String(isHidden));
      dom.togglePasswordBtn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
    });

    dom.forgotPasswordBtn?.addEventListener('click', () => {
      dom.loginError?.classList.add('hidden');
      if (dom.loginInfo) {
        dom.loginInfo.textContent = 'Create a new account via Sign Up, or use demo Admin: admin@stockpulse.local / Password123';
        dom.loginInfo.classList.remove('hidden');
      }
    });

    dom.loginForm?.addEventListener('submit', handleLoginSubmit);
    dom.signUpForm?.addEventListener('submit', handleSignUpSubmit);
    dom.signOutBtn?.addEventListener('click', handleSignOut);

    dom.navDashboardBtn?.addEventListener('click', () => switchWorkspaceView('dashboard'));
    dom.navDocumentsBtn?.addEventListener('click', () => switchWorkspaceView('documents'));
    dom.navAdminBtn?.addEventListener('click', () => switchWorkspaceView('admin'));

    dom.adminSubTabs.forEach((btn) => btn.addEventListener('click', () => switchAdminSubTab(btn.dataset.adminTab)));
    dom.auditSearchInput?.addEventListener('input', renderAdminAuditView);
    dom.auditActionFilter?.addEventListener('change', renderAdminAuditView);
    dom.exportAuditCsvBtn?.addEventListener('click', exportAuditCsv);
    dom.clearAllDataBtn?.addEventListener('click', () => {
      if (!window.BtpStore) return;
      if (!window.confirm('Clear all Inventory, Purchase Orders, Documents, and Audit Logs?')) return;
      window.BtpStore.clearAllData();
      state.inventory = window.BtpStore.getInventory().map((i) => ({ ...i }));
      movementInbound.fill(0);
      movementOutbound.fill(0);
      renderAdminAuditView();
      renderAll();
      showToast('Centralized store reset');
    });

    dom.uploadedDocsTableBody?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-view-doc]');
      if (!btn || !window.BtpStore) return;
      const doc = window.BtpStore.getDocuments().find((d) => d.id === btn.dataset.viewDoc || d.batchId === btn.dataset.viewDoc);
      if (!doc) return;
      dom.docSummaryTitle.textContent = doc.fileName;
      dom.docSummaryContent.innerHTML = `
        <div><strong>Batch ID:</strong> ${escapeHtml(doc.batchId || doc.id)}</div>
        <div><strong>Uploaded By:</strong> ${escapeHtml(doc.uploadedBy)}</div>
        <div><strong>Date:</strong> ${new Date(doc.uploadedAt).toLocaleString('en-IN')}</div>
        <div><strong>Line Items Parsed:</strong> ${formatNumber(doc.itemsParsed)}</div>
        <div><strong>Purchase Orders Generated:</strong> ${formatNumber(doc.posGenerated)} (${formatCurrency(doc.totalBudget)})</div>
        <div><strong>Summary:</strong> ${escapeHtml(doc.itemsSummary || '-')}</div>`;
      dom.docSummaryModal?.classList.remove('hidden');
    });
    dom.closeDocSummaryBtn?.addEventListener('click', () => dom.docSummaryModal?.classList.add('hidden'));
    dom.okDocSummaryBtn?.addEventListener('click', () => dom.docSummaryModal?.classList.add('hidden'));

    dom.downloadCsvTemplateBtn?.addEventListener('click', () => downloadBulkTemplate('csv'));
    dom.downloadXlsxTemplateBtn?.addEventListener('click', () => downloadBulkTemplate('xlsx'));
    dom.modeReviewBtn?.addEventListener('click', () => setBatchOrderMode('review'));
    dom.modeAutoBtn?.addEventListener('click', () => setBatchOrderMode('auto'));
    dom.browseDocBtn?.addEventListener('click', () => dom.docFileInput?.click());
    dom.cameraCaptureBtn?.addEventListener('click', () => dom.photoCameraInput?.click());
    dom.docDropZone?.addEventListener('click', () => dom.docFileInput?.click());
    dom.docDropZone?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dom.docFileInput?.click();
      }
    });
    dom.docFileInput?.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) handleDocFileSelected(e.target.files[0]);
    });
    dom.photoCameraInput?.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) handleDocFileSelected(e.target.files[0]);
    });
    dom.docDropZone?.addEventListener('dragover', (e) => {
      e.preventDefault();
      dom.docDropZone.classList.add('dragover');
    });
    dom.docDropZone?.addEventListener('dragleave', () => dom.docDropZone.classList.remove('dragover'));
    dom.docDropZone?.addEventListener('drop', (e) => {
      e.preventDefault();
      dom.docDropZone.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) handleDocFileSelected(e.dataTransfer.files[0]);
    });
    dom.orderRequiredBtn?.addEventListener('click', handleOrderRequiredItems);
    dom.reAnalyseMemoBtn?.addEventListener('click', extractFromPhotoWithTesseract);
    dom.retryOcrBtn?.addEventListener('click', extractFromPhotoWithTesseract);
    dom.exportPhotoXlsxBtn?.addEventListener('click', exportExtractedRowsToXlsx);
    dom.addMissingRowBtn?.addEventListener('click', () => {
      state.docAnalysis.items.push({
        rawSku: '',
        productName: '',
        specs: '',
        targetHub: state.docAnalysis.memoMeta.defaultHub || '',
        orderQty: 0,
        uom: 'Units',
        unitPrice: 0,
        supplier: '',
        reorderPoint: 20,
        confidence: 1,
        selected: true
      });
      renderDocumentAnalysis();
    });

    [dom.memoDocTitle, dom.memoDocDate, dom.memoSender, dom.memoDept, dom.memoDefaultHub, dom.memoApprovalSigner, dom.memoApprovalDate, dom.memoStatedTotal, dom.memoOverrideReason].forEach((el) => {
      el?.addEventListener('input', () => {
        syncMemoInputsToState();
        if (state.docAnalysis.items.length > 0) renderDocumentAnalysis();
      });
      el?.addEventListener('change', () => {
        syncMemoInputsToState();
        if (state.docAnalysis.items.length > 0) renderDocumentAnalysis();
      });
    });

    dom.jumpMissingFieldBtn?.addEventListener('click', () => {
      const firstInvalid = dom.docReviewTableBody?.querySelector('.field-invalid, .field-warning');
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstInvalid.focus();
      } else if (dom.memoOverrideReason) {
        dom.docPhotoMemoSplit?.classList.remove('hidden');
        dom.memoOverrideReason.scrollIntoView({ behavior: 'smooth', block: 'center' });
        dom.memoOverrideReason.focus();
      }
    });

    dom.docBboxOverlay?.addEventListener('click', (e) => {
      const box = e.target.closest('[data-bbox-idx]');
      if (!box) return;
      dom.docBboxOverlay.querySelectorAll('.bbox-rect.active').forEach((b) => b.classList.remove('active'));
      box.classList.add('active');
      const rowEl = dom.docReviewTableBody?.querySelector(`tr[data-doc-row="${box.dataset.bboxIdx}"]`);
      rowEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    dom.docReviewTableBody?.addEventListener('change', (e) => {
      const cb = e.target.closest('[data-doc-idx]');
      if (cb) {
        const idx = parseInt(cb.dataset.docIdx, 10);
        if (state.docAnalysis.items[idx]) {
          state.docAnalysis.items[idx].selected = cb.checked;
          updateDocSummaryStats();
        }
        return;
      }
      const fieldEl = e.target.closest('[data-doc-field]');
      if (fieldEl) {
        const idx = parseInt(fieldEl.dataset.docRowIdx, 10);
        const field = fieldEl.dataset.docField;
        const item = state.docAnalysis.items[idx];
        if (!item) return;
        const prevVal = item[field];
        let nextVal = fieldEl.value;
        if (field === 'orderQty' || field === 'reorderPoint') nextVal = Math.max(0, parseInt(nextVal, 10) || 0);
        else if (field === 'unitPrice') nextVal = Math.max(0, parseFloat(nextVal) || 0);
        else if (field === 'sku') nextVal = String(nextVal).trim().toUpperCase();
        else nextVal = String(nextVal).trim();
        item[field] = nextVal;
        if (field === 'targetHub') item.hubSuggested = false;

        if (window.BtpStore && String(prevVal) !== String(nextVal)) {
          window.BtpStore.logAudit({
            action: 'Field Edited',
            actor: state.currentUser ? state.currentUser.displayName : 'User',
            actorRole: state.currentUser ? state.currentUser.role : 'Manager',
            targetSku: item.sku,
            warehouse: item.targetHub || 'Unassigned',
            details: `Row ${idx + 1} ${field}: "${prevVal}" -> "${nextVal}"`
          });
        }
        renderDocumentAnalysis();
      }
    });

    dom.docReviewTableBody?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-doc-action]');
      if (!btn) return;
      const idx = parseInt(btn.dataset.docRowIdx, 10);
      const item = state.docAnalysis.items[idx];
      if (!item) return;
      const actor = state.currentUser ? state.currentUser.displayName : 'User';
      const role = state.currentUser ? state.currentUser.role : 'Manager';
      const act = btn.dataset.docAction;

      if (act === 'confirm-match' && item.suggestedMatchSku) {
        const prev = item.sku;
        item.sku = item.suggestedMatchSku;
        item.matchConfirmed = true;
        window.BtpStore?.logAudit({ action: 'SKU Match Confirmed', actor, actorRole: role, targetSku: item.sku, warehouse: item.targetHub || 'Unassigned', details: `Confirmed ${prev} -> ${item.sku}` });
        renderDocumentAnalysis();
      } else if (act === 'verify-ocr') {
        item.ocrVerified = true;
        window.BtpStore?.logAudit({ action: 'Reading Verified', actor, actorRole: role, targetSku: item.sku, warehouse: item.targetHub || 'Unassigned', details: `Verified OCR reading for Row ${idx + 1}` });
        renderDocumentAnalysis();
      } else if (act === 'link-sku') {
        openLinkSkuModal(idx);
      } else if (act === 'create-sku') {
        const newSku = `SKU-${Date.now().toString().slice(-5)}`;
        const prev = item.sku;
        item.sku = newSku;
        window.BtpStore?.logAudit({ action: 'SKU Created', actor, actorRole: role, targetSku: newSku, warehouse: item.targetHub || 'Unassigned', details: `Assigned new catalog SKU ${newSku} (was ${prev})` });
        renderDocumentAnalysis();
      } else if (act === 'delete-row') {
        state.docAnalysis.items.splice(idx, 1);
        renderDocumentAnalysis();
      } else if (act === 'toggle-exclude') {
        item.excluded = !item.excluded;
        if (item.excluded) item.selected = false;
        renderDocumentAnalysis();
      }
    });

    dom.closeLinkSkuBtn?.addEventListener('click', () => dom.linkSkuModal?.classList.add('hidden'));
    dom.linkSkuSearchInput?.addEventListener('input', (e) => renderLinkSkuResults(e.target.value));
    dom.linkSkuResultsList?.addEventListener('click', (e) => {
      const pick = e.target.closest('[data-pick-catalog-sku]');
      if (!pick) return;
      const idx = state.docAnalysis.activeLinkIdx;
      const item = state.docAnalysis.items[idx];
      const cat = state.inventory.find((i) => i.sku === pick.dataset.pickCatalogSku);
      if (item && cat) {
        const prev = item.sku;
        item.sku = cat.sku;
        if (!item.productName) item.productName = cat.name;
        if (!item.supplier) item.supplier = cat.supplier;
        if (!item.targetHub) item.targetHub = cat.warehouse;
        if (!item.unitPrice) item.unitPrice = cat.unitPrice;
        item.matchConfirmed = true;
        window.BtpStore?.logAudit({
          action: 'SKU Linked',
          actor: state.currentUser ? state.currentUser.displayName : 'User',
          actorRole: state.currentUser ? state.currentUser.role : 'Manager',
          targetSku: cat.sku,
          warehouse: item.targetHub || cat.warehouse,
          details: `Linked ${prev} -> catalog ${cat.sku} (${cat.name})`
        });
        dom.linkSkuModal?.classList.add('hidden');
        renderDocumentAnalysis();
      }
    });

    dom.closeAccessDeniedBtn?.addEventListener('click', () => dom.accessDeniedModal?.classList.add('hidden'));
    dom.okAccessDeniedBtn?.addEventListener('click', () => dom.accessDeniedModal?.classList.add('hidden'));

    dom.openAddItemBtn?.addEventListener('click', openAddItemModal);
    dom.emptyAddItemBtn?.addEventListener('click', openAddItemModal);
    dom.closeAddItemBtn?.addEventListener('click', closeAddItemModal);
    dom.cancelAddItemBtn?.addEventListener('click', closeAddItemModal);
    dom.addItemModal?.addEventListener('click', (e) => {
      if (e.target === dom.addItemModal) closeAddItemModal();
    });
    dom.addItemForm?.addEventListener('submit', handleAddItemSubmit);

    dom.closeAdjustModalBtn?.addEventListener('click', closeAdjustModal);
    dom.cancelAdjustModalBtn?.addEventListener('click', closeAdjustModal);
    dom.adjDeltaQty?.addEventListener('input', updateAdjustPreview);
    dom.adjustForm?.addEventListener('submit', handleAdjustSubmit);

    dom.globalSearchInput?.addEventListener('input', (e) => setSearchFilter(e.target.value));
    dom.tableSearchInput?.addEventListener('input', (e) => setSearchFilter(e.target.value));
    dom.warehouseSelect?.addEventListener('change', (e) => {
      state.filters.warehouse = e.target.value;
      renderAll();
    });
    dom.statusFilterSelect?.addEventListener('change', (e) => setStatusFilter(e.target.value));
    dom.categoryPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        dom.categoryPills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        state.filters.category = pill.dataset.category;
        renderAll();
      });
    });

    [dom.kpiLowStockCard, dom.kpiOutOfStockCard].forEach((card) => {
      if (!card) return;
      const targetStatus = card.dataset.filterStatus;
      const toggle = () => setStatusFilter(state.filters.status === targetStatus ? 'All' : targetStatus);
      card.addEventListener('click', toggle);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });
    });

    dom.notificationBellBtn?.addEventListener('click', () => {
      setStatusFilter(state.filters.status === 'Out of Stock' ? 'All' : 'Out of Stock');
    });

    dom.inventoryTableBody?.addEventListener('click', (e) => {
      const restockBtn = e.target.closest('[data-restock-sku]');
      if (restockBtn && !restockBtn.disabled) {
        openRestockModal(restockBtn.dataset.restockSku);
        return;
      }
      const adjustBtn = e.target.closest('[data-adjust-sku]');
      if (adjustBtn && !adjustBtn.disabled) {
        openAdjustModal(adjustBtn.dataset.adjustSku);
        return;
      }
      const deleteBtn = e.target.closest('[data-delete-sku]');
      if (deleteBtn) handleDeleteItem(deleteBtn.dataset.deleteSku);
    });

    dom.closeModalBtn?.addEventListener('click', closeRestockModal);
    dom.cancelModalBtn?.addEventListener('click', closeRestockModal);
    dom.restockModal?.addEventListener('click', (e) => {
      if (e.target === dom.restockModal) closeRestockModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!dom.restockModal?.classList.contains('hidden')) closeRestockModal();
        if (!dom.addItemModal?.classList.contains('hidden')) closeAddItemModal();
        if (!dom.adjustModal?.classList.contains('hidden')) closeAdjustModal();
        if (!dom.docSummaryModal?.classList.contains('hidden')) dom.docSummaryModal?.classList.add('hidden');
        if (!dom.accessDeniedModal?.classList.contains('hidden')) dom.accessDeniedModal?.classList.add('hidden');
        if (!dom.linkSkuModal?.classList.contains('hidden')) dom.linkSkuModal?.classList.add('hidden');
      }
    });
    dom.poOrderQty?.addEventListener('input', updateModalTotalCost);
    dom.restockForm?.addEventListener('submit', handlePoSubmit);

    dom.exportCsvBtn?.addEventListener('click', exportFilteredCsv);
    dom.resetFiltersBtn?.addEventListener('click', resetAllFilters);
    dom.inlineResetBtn?.addEventListener('click', resetAllFilters);
    dom.toggleActivityBtn?.addEventListener('click', () => {
      const collapsed = dom.activityPanel?.classList.toggle('collapsed');
      dom.toggleActivityBtn.setAttribute('aria-expanded', String(!collapsed));
    });
  }

  function init() {
    bindEvents();
    try {
      const remembered = localStorage.getItem('stockpulse_remembered_email');
      if (remembered && dom.loginUsername) dom.loginUsername.value = remembered;
    } catch (_) {}

    const existingSession = window.BtpStore ? window.BtpStore.getSession() : null;
    if (existingSession) {
      applySession(existingSession);
    } else {
      dom.loginView?.classList.remove('hidden');
      dom.appView?.classList.add('hidden');
      switchAuthMode('signin');
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
