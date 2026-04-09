// Request details data structure
const requestDetails = {
  '001': {
    id: '001',
    name: 'Juan Dela Cruz',
    purok: 'Purok 1',
    items: [
      { item: 'Rice (5kg)', quantity: 1 },
      { item: 'Canned Goods', quantity: 2 },
      { item: 'Coffee (1)', quantity: 1 }
    ]
  },
  '002': {
    id: '002',
    name: 'Maria Santos',
    purok: 'Purok 2',
    items: [
      { item: 'Rice (10kg)', quantity: 1 },
      { item: 'Instant Noodles', quantity: 5 },
      { item: 'Canned Goods', quantity: 1 }
    ]
  },
  '003': {
    id: '003',
    name: 'Pedro Reyes',
    purok: 'Purok 3',
    items: [
      { item: 'Rice (5kg)', quantity: 1 },
      { item: 'Coffee (1)', quantity: 2 }
    ]
  },
  '004': {
    id: '004',
    name: 'Ana Garcia',
    purok: 'Purok 4',
    items: [
      { item: 'Instant Noodles', quantity: 10 },
      { item: 'Canned Goods', quantity: 3 },
      { item: 'Rice (5kg)', quantity: 2 }
    ]
  },
  '005': {
    id: '005',
    name: 'Jose Fernandez',
    purok: 'Purok 5',
    items: [
      { item: 'Rice (10kg)', quantity: 1 },
      { item: 'Coffee (1)', quantity: 1 },
      { item: 'Canned Goods', quantity: 2 }
    ]
  }
};

// Toggle details view for request row (REPLACED WITH MODAL)
function openDetailsModal(requestId, event) {
  event.stopPropagation();
  
  const details = requestDetails[requestId];
  if (!details) return;

  // Get the master list status from the table
  const row = event.target.closest('tr');
  const statusBadge = row.querySelector('.badge');
  let status = 'Not Listed';
  if (statusBadge.classList.contains('green-badge')) {
    status = 'Listed';
  } else if (statusBadge.classList.contains('yellow-badge')) {
    status = 'Pending';
  } else if (statusBadge.classList.contains('red-badge')) {
    status = 'Not Listed';
  }

  // Populate modal fields
  document.getElementById('modalId').textContent = details.id;
  document.getElementById('modalName').textContent = details.name;
  document.getElementById('modalPurok').textContent = details.purok;
  document.getElementById('modalStatus').textContent = status;
  
  // Populate items list
  const itemsHtml = details.items.map(item => 
    `<li><strong>${item.item}</strong> - Qty: ${item.quantity}</li>`
  ).join('');
  document.getElementById('modalItemsList').innerHTML = itemsHtml;
  
  // Store current request ID for approve/reject
  document.getElementById('detailsModal').dataset.currentRequestId = requestId;
  
  // Show modal
  document.getElementById('detailsModal').style.display = 'flex';
}

function closeDetailsModal() {
  document.getElementById('detailsModal').style.display = 'none';
}

function approveRequest() {
  const modal = document.getElementById('detailsModal');
  const requestId = modal.dataset.currentRequestId;
  const requestName = document.getElementById('modalName').textContent;
  
  alert(`✅ Request from ${requestName} (ID: ${requestId}) has been APPROVED!`);
  closeDetailsModal();
  
  // Remove the row from the table
  const rows = document.querySelectorAll('#requestTableBody tr');
  rows.forEach(row => {
    if (row.querySelector('td').textContent.trim() === requestId) {
      row.style.opacity = '0.5';
      row.style.pointerEvents = 'none';
    }
  });
}

function rejectRequest() {
  const modal = document.getElementById('detailsModal');
  const requestId = modal.dataset.currentRequestId;
  const requestName = document.getElementById('modalName').textContent;
  
  alert(`❌ Request from ${requestName} (ID: ${requestId}) has been REJECTED!`);
  closeDetailsModal();
  
  // Remove the row from the table
  const rows = document.querySelectorAll('#requestTableBody tr');
  rows.forEach(row => {
    if (row.querySelector('td').textContent.trim() === requestId) {
      row.style.opacity = '0.5';
      row.style.pointerEvents = 'none';
    }
  });
}

// Close all details rows (DEPRECATED - using modal now)
function closeAllDetails() {
  document.querySelectorAll('.details-row').forEach(row => {
    row.remove();
  });
  document.querySelectorAll('tbody tr').forEach(row => {
    row.classList.remove('expanded');
  });
}

// Close modal when clicking outside of it
window.addEventListener('click', function(event) {
  const detailsModal = document.getElementById('detailsModal');
  if (event.target === detailsModal) {
    closeDetailsModal();
  }
});

function handleLogout() {
  const main = document.querySelector('.main');
  const sidebar = document.querySelector('.sidebar');
  const topbar = document.querySelector('.topbar');
  
  main.style.animation = 'fadeOut 0.5s ease-in forwards';
  sidebar.style.animation = 'fadeOut 0.5s ease-in forwards';
  topbar.style.animation = 'fadeOut 0.5s ease-in forwards';
  
  const spinner = document.getElementById('loadingSpinner');
  spinner.style.display = 'flex';
  
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1500);
}

function showSection(name, el) {
  const currentActive = document.querySelector('.section.active');
  const newSection = document.getElementById('section-' + name);
  
  if (currentActive && currentActive !== newSection) {
    currentActive.classList.add('fade-out');
    
    setTimeout(() => {
      currentActive.classList.remove('active', 'fade-out');
      newSection.classList.add('active');
    }, 300);
  } else {
    newSection.classList.add('active');
  }
  
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  el.classList.add('active');
}

function selectPurok(el, name) {
  const purokData = {
    'Purok 1': {
      households: 35,
      members: 78,
      list: [
        { head: 'Juan Dela Cruz', members: 5 },
        { head: 'Maria Santos', members: 4 },
        { head: 'Pedro Reyes', members: 6 },
        { head: 'Ana Garcia', members: 3 },
        { head: 'Jose Fernandez', members: 7 }
      ]
    },
    'Purok 2': {
      households: 28,
      members: 62,
      list: [
        { head: 'Luis Gonzales', members: 4 },
        { head: 'Rosa Villegas', members: 5 },
        { head: 'Filemon Tomas', members: 3 },
        { head: 'Carmen Rodriguez', members: 6 },
        { head: 'Daniel Cruz', members: 4 }
      ]
    },
    'Purok 3': {
      households: 42,
      members: 95,
      list: [
        { head: 'Ricardo Flores', members: 7 },
        { head: 'Elena Santos', members: 5 },
        { head: 'Marcus Aquino', members: 6 },
        { head: 'Nina Moreno', members: 4 },
        { head: 'Victor Pascual', members: 8 }
      ]
    },
    'Purok 4': {
      households: 22,
      members: 51,
      list: [
        { head: 'Gabriel Torres', members: 3 },
        { head: 'Sophia Fernandes', members: 4 },
        { head: 'Adrian Navarro', members: 5 },
        { head: 'Linda Castro', members: 4 },
        { head: 'Edward Perez', members: 3 }
      ]
    },
    'Purok 5': {
      households: 31,
      members: 72,
      list: [
        { head: 'Francisco Romero', members: 5 },
        { head: 'Gloria Salazar', members: 6 },
        { head: 'Hector Medina', members: 4 },
        { head: 'Isabel Lim', members: 5 },
        { head: 'Jerome Quinones', members: 4 }
      ]
    },
    'Purok 6': {
      households: 26,
      members: 58,
      list: [
        { head: 'Alice Reyes', members: 4 },
        { head: 'Bruno Santos', members: 5 },
        { head: 'Claudia Flores', members: 3 },
        { head: 'Diana Gutierrez', members: 6 },
        { head: 'Eduardo Ramos', members: 4 }
      ]
    },
    'Purok 7': {
      households: 38,
      members: 85,
      list: [
        { head: 'Fernando Lopez', members: 6 },
        { head: 'Gina Martinez', members: 5 },
        { head: 'Henry Valdez', members: 7 },
        { head: 'Iris Castillo', members: 4 },
        { head: 'Jose Ramirez', members: 6 }
      ]
    },
    'Purok 8': {
      households: 29,
      members: 66,
      list: [
        { head: 'Kevin Cortez', members: 5 },
        { head: 'Laura Soto', members: 4 },
        { head: 'Manuel Jimenez', members: 6 },
        { head: 'Nora Fuentes', members: 5 },
        { head: 'Oscar Herrera', members: 4 }
      ]
    },
    'Purok 9': {
      households: 33,
      members: 76,
      list: [
        { head: 'Patricia Dominguez', members: 5 },
        { head: 'Quinton Delgado', members: 6 },
        { head: 'Rosa Campos', members: 5 },
        { head: 'Samuel Ortiz', members: 4 },
        { head: 'Teresa Rojas', members: 5 }
      ]
    },
    'Purok 10': {
      households: 24,
      members: 55,
      list: [
        { head: 'Ulysses Medrano', members: 4 },
        { head: 'Vanessa Guerrero', members: 5 },
        { head: 'Walter Morales', members: 3 },
        { head: 'Ximena Pacheco', members: 5 },
        { head: 'Yolanda Silva', members: 4 }
      ]
    }
  };

  const data = purokData[name];
  if (!data) return;

  // Update active state
  document.querySelectorAll('.purok-item').forEach(p => p.classList.remove('active'));
  el.classList.add('active');

  // Update title and stats
  document.getElementById('purok-title').textContent = name;
  document.getElementById('purok-stats').textContent = `Total Households: ${data.households} | Total Members: ${data.members}`;

  // Update table
  const tbody = document.getElementById('purok-tbody');
  tbody.innerHTML = data.list.map((h, idx) => 
    `<tr><td>${idx + 1}</td><td>${h.head}</td><td>${h.members}</td><td><a class="link-btn">Edit</a> <a class="link-btn red">Delete</a></td></tr>`
  ).join('');
}

let currentPurok = 'Purok 1';

const householdHistory = {
  'Purok 1': [
    { name: 'Juan Dela Cruz', total: 7, approved: 6, pending: 1 },
    { name: 'Maria Santos', total: 5, approved: 4, pending: 1 },
    { name: 'Pedro Reyes', total: 8, approved: 7, pending: 1 },
    { name: 'Ana Garcia', total: 4, approved: 4, pending: 0 },
    { name: 'Jose Fernandez', total: 9, approved: 8, pending: 1 }
  ],
  'Purok 2': [
    { name: 'Luis Gonzales', total: 6, approved: 5, pending: 1 },
    { name: 'Rosa Villegas', total: 7, approved: 6, pending: 1 },
    { name: 'Filemon Tomas', total: 4, approved: 3, pending: 1 },
    { name: 'Carmen Rodriguez', total: 8, approved: 7, pending: 1 },
    { name: 'Daniel Cruz', total: 5, approved: 5, pending: 0 }
  ],
  'Purok 3': [
    { name: 'Ricardo Flores', total: 10, approved: 9, pending: 1 },
    { name: 'Elena Santos', total: 6, approved: 5, pending: 1 },
    { name: 'Marcus Aquino', total: 7, approved: 6, pending: 1 },
    { name: 'Nina Moreno', total: 5, approved: 4, pending: 1 },
    { name: 'Victor Pascual', total: 9, approved: 8, pending: 1 }
  ],
  'Purok 4': [
    { name: 'Gabriel Torres', total: 4, approved: 3, pending: 1 },
    { name: 'Sophia Fernandes', total: 5, approved: 4, pending: 1 },
    { name: 'Adrian Navarro', total: 6, approved: 5, pending: 1 },
    { name: 'Linda Castro', total: 5, approved: 4, pending: 1 },
    { name: 'Edward Perez', total: 3, approved: 3, pending: 0 }
  ],
  'Purok 5': [
    { name: 'Francisco Romero', total: 7, approved: 6, pending: 1 },
    { name: 'Gloria Salazar', total: 8, approved: 7, pending: 1 },
    { name: 'Hector Medina', total: 5, approved: 4, pending: 1 },
    { name: 'Isabel Lim', total: 6, approved: 5, pending: 1 },
    { name: 'Jerome Quinones', total: 4, approved: 4, pending: 0 }
  ],
  'Purok 6': [
    { name: 'Alice Reyes', total: 5, approved: 4, pending: 1 },
    { name: 'Bruno Santos', total: 6, approved: 5, pending: 1 },
    { name: 'Claudia Flores', total: 4, approved: 3, pending: 1 },
    { name: 'Diana Gutierrez', total: 7, approved: 6, pending: 1 }
  ],
  'Purok 7': [
    { name: 'Fernando Lopez', total: 8, approved: 7, pending: 1 },
    { name: 'Gina Martinez', total: 6, approved: 5, pending: 1 },
    { name: 'Henry Valdez', total: 9, approved: 8, pending: 1 },
    { name: 'Iris Castillo', total: 5, approved: 4, pending: 1 }
  ],
  'Purok 8': [
    { name: 'Kevin Cortez', total: 7, approved: 6, pending: 1 },
    { name: 'Laura Soto', total: 5, approved: 4, pending: 1 },
    { name: 'Manuel Jimenez', total: 6, approved: 5, pending: 1 },
    { name: 'Nora Fuentes', total: 5, approved: 4, pending: 1 }
  ],
  'Purok 9': [
    { name: 'Patricia Dominguez', total: 7, approved: 6, pending: 1 },
    { name: 'Quinton Delgado', total: 8, approved: 7, pending: 1 },
    { name: 'Rosa Campos', total: 6, approved: 5, pending: 1 },
    { name: 'Samuel Ortiz', total: 5, approved: 4, pending: 1 }
  ],
  'Purok 10': [
    { name: 'Ulysses Medrano', total: 6, approved: 5, pending: 1 },
    { name: 'Vanessa Guerrero', total: 5, approved: 4, pending: 1 },
    { name: 'Walter Morales', total: 4, approved: 3, pending: 1 },
    { name: 'Ximena Pacheco', total: 6, approved: 5, pending: 1 }
  ]
};

function openHouseholdModal(purok) {
  const modal = document.getElementById('householdModal');
  const data = householdHistory[purok] || [];
  currentPurok = purok;
  
  document.getElementById('modalTitle').textContent = purok + ' - Household History';
  
  const htmlContent = data.map(h => `
    <div class="household-card">
      <h3>${h.name}</h3>
      <hr style="border:none;border-top:2px solid #f97316;margin:12px 0;">
      <div class="household-stat">
        <div class="stat-item">
          <div class="stat-icon blue">📋</div>
          <div>
            <div class="stat-label">Total Requests</div>
            <div class="stat-num">${h.total}</div>
          </div>
        </div>
        <div class="stat-item">
          <div class="stat-icon green">✔️</div>
          <div>
            <div class="stat-label">Approved Requests</div>
            <div class="stat-num">${h.approved}</div>
          </div>
        </div>
        <div class="stat-item">
          <div class="stat-icon yellow">⏳</div>
          <div>
            <div class="stat-label">Pending Requests</div>
            <div class="stat-num">${h.pending}</div>
          </div>
        </div>
      </div>
    </div>
  `).join('');
  
  document.getElementById('householdsList').innerHTML = htmlContent;
  modal.style.display = 'flex';
}

function closeHouseholdModal() {
  document.getElementById('householdModal').style.display = 'none';
}

function viewPurokReport() {
  const notification = document.getElementById('notification');
  document.getElementById('notificationText').textContent = `Opening ${currentPurok} report...`;
  notification.style.display = 'block';
  
  // Get household data
  const purokData = {
    'Purok 1': { households: 35, members: 78 },
    'Purok 2': { households: 28, members: 62 },
    'Purok 3': { households: 42, members: 95 },
    'Purok 4': { households: 22, members: 51 },
    'Purok 5': { households: 31, members: 72 },
    'Purok 6': { households: 26, members: 58 },
    'Purok 7': { households: 38, members: 85 },
    'Purok 8': { households: 29, members: 66 },
    'Purok 9': { households: 33, members: 76 },
    'Purok 10': { households: 24, members: 55 }
  };

  const historyData = householdHistory[currentPurok] || [];
  const data = purokData[currentPurok];

  // Calculate total stats
  let totalRequests = 0, approvedRequests = 0, pendingRequests = 0;
  historyData.forEach(h => {
    totalRequests += h.total;
    approvedRequests += h.approved;
    pendingRequests += h.pending;
  });

  // Update report header
  document.getElementById('reportPurokTitle').textContent = `${currentPurok} - Household Request Report`;
  document.getElementById('reportGeneratedDate').textContent = `Report generated on ${new Date().toLocaleDateString('en-US', {year: 'numeric', month: 'numeric', day: 'numeric'})}`;

  // Update summary stats
  document.getElementById('reportTotalRequests').textContent = totalRequests;
  document.getElementById('reportApprovedRequests').textContent = approvedRequests;
  document.getElementById('reportPendingRequests').textContent = pendingRequests;

  // Generate household cards
  const householdHTML = historyData.map((h, idx) => `
    <div class="report-household-card">
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px;">
        <h3 style="font-size:18px;color:#1a1a1a;margin:0;">${h.name}</h3>
        <span style="color:#666;font-size:13px;">Household #${idx + 1}</span>
      </div>
      <hr style="border:none;border-top:2px solid #f97316;margin:12px 0;">
      <div class="report-household-stats">
        <div class="report-household-stat-item">
          <div class="report-stat-icon blue">📋</div>
          <div>
            <div class="report-stat-label">Total</div>
            <div class="report-stat-number">${h.total}</div>
          </div>
        </div>
        <div class="report-household-stat-item">
          <div class="report-stat-icon green">✔️</div>
          <div>
            <div class="report-stat-label">Approved</div>
            <div class="report-stat-number">${h.approved}</div>
          </div>
        </div>
        <div class="report-household-stat-item">
          <div class="report-stat-icon yellow">⏳</div>
          <div>
            <div class="report-stat-label">Pending</div>
            <div class="report-stat-number">${h.pending}</div>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  document.getElementById('reportHouseholdDetails').innerHTML = householdHTML;

  // Close household modal and show report modal
  setTimeout(() => {
    notification.style.display = 'none';
    closeHouseholdModal();
    document.getElementById('fullReportModal').style.display = 'flex';
  }, 1500);
}

function closeFullReportModal() {
  document.getElementById('fullReportModal').style.display = 'none';
}

function downloadPurokReport() {
  const notification = document.getElementById('notification');
  document.getElementById('notificationText').textContent = `Downloading ${currentPurok} report...`;
  notification.style.display = 'block';
  
  setTimeout(() => {
    notification.style.display = 'none';
  }, 3000);
}

window.onclick = function(event) {
  const householdModal = document.getElementById('householdModal');
  const reportModal = document.getElementById('reportModal');
  const fullReportModal = document.getElementById('fullReportModal');
  if (event.target === householdModal) {
    householdModal.style.display = 'none';
  }
  if (event.target === reportModal) {
    reportModal.style.display = 'none';
  }
  if (event.target === fullReportModal) {
    fullReportModal.style.display = 'none';
  }
}

function openReportModal() {
  document.getElementById('reportModal').style.display = 'flex';
}

function closeReportModal() {
  document.getElementById('reportModal').style.display = 'none';
}

function viewFullReport() {
  const notification = document.getElementById('notification');
  document.getElementById('notificationText').textContent = 'Opening full report...';
  notification.style.display = 'block';
  
  setTimeout(() => {
    notification.style.display = 'none';
    closeReportModal();
  }, 2000);
}

function downloadReportFile() {
  const notification = document.getElementById('notification');
  document.getElementById('notificationText').textContent = 'Downloading report...';
  notification.style.display = 'block';
  
  setTimeout(() => {
    notification.style.display = 'none';
    closeReportModal();
  }, 3000);
}

function downloadReport() {
  const notification = document.getElementById('notification');
  notification.style.display = 'block';
  
  setTimeout(() => {
    notification.style.display = 'none';
  }, 3000);
}

function switchTab(btn, id) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(id).classList.add('active');
}

// Filter Distribution Records by Status
function filterDistributionByStatus(selectedStatus) {
  const tbody = document.querySelector('#section-distribution tbody');
  const rows = tbody.querySelectorAll('tr');
  
  rows.forEach(row => {
    const statusCell = row.querySelector('td:nth-child(6)'); // Status is in 6th column
    const statusText = statusCell.textContent.trim();
    
    if (selectedStatus === 'All Status') {
      row.style.display = '';
    } else if (selectedStatus === 'Pending' && statusText.includes('Pending')) {
      row.style.display = '';
    } else if (selectedStatus === 'Released/Delivered' && statusText.includes('Released/Delivered')) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
}

// Initialize filter listeners on page load
document.addEventListener('DOMContentLoaded', function() {
  const statusFilterSelects = document.querySelectorAll('#section-distribution .filter-select');
  
  // Get the second filter select (status filter)
  if (statusFilterSelects.length > 1) {
    const statusSelect = statusFilterSelects[1];
    statusSelect.addEventListener('change', function() {
      filterDistributionByStatus(this.value);
    });
  }
});
