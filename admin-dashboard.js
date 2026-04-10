// Request details data structure
const requestDetails = {
  '001': {
    id: '001',
    name: 'Juan Dela Cruz',
    purok: 'Purok 1',
    reason: 'Unable to work due to illness. Medical expenses have depleted savings.',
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
    reason: 'Husband lost job. No stable income for 2 months.',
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
    reason: 'Family of 6 needs food assistance. Low monthly income.',
    items: [
      { item: 'Rice (5kg)', quantity: 1 },
      { item: 'Coffee (1)', quantity: 2 }
    ]
  },
  '004': {
    id: '004',
    name: 'Ana Garcia',
    purok: 'Purok 4',
    reason: 'Single mother with 3 children. Cannot afford enough food.',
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
    reason: 'Senior citizen. Pension not enough for basic needs.',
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
  document.getElementById('modalReason').textContent = details.reason;
  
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
    window.location.href = 'role-selection.html';
  }, 1500);
}

// Mobile sidebar toggle
function toggleSidebar() {
  document.querySelector('.sidebar').classList.toggle('open');
}

function checkMobile() {
  const btn = document.querySelector('.hamburger-btn');
  if (window.innerWidth <= 768) {
    btn.style.display = 'flex';
  } else {
    btn.style.display = 'none';
    document.querySelector('.sidebar').classList.remove('open');
  }
}
checkMobile();
window.addEventListener('resize', checkMobile);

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

  // Close sidebar on mobile after nav click
  if (window.innerWidth <= 768) {
    document.querySelector('.sidebar').classList.remove('open');
  }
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
    { name: 'Juan Dela Cruz', total: 7, approved: 6, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 3, status: 'approved' },
      { name: 'Cooking Oil', qty: 1, status: 'approved' },
      { name: 'Coffee', qty: 1, status: 'pending' }
    ]},
    { name: 'Maria Santos', total: 5, approved: 4, pending: 1, items: [
      { name: 'Rice - 10kg', qty: 1, status: 'approved' },
      { name: 'Sugar', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 1, status: 'approved' },
      { name: 'Cooking Oil', qty: 1, status: 'pending' }
    ]},
    { name: 'Pedro Reyes', total: 8, approved: 7, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 3, status: 'approved' },
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Coffee', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'pending' }
    ]},
    { name: 'Ana Garcia', total: 4, approved: 4, pending: 0, items: [
      { name: 'Rice - 5kg', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 2, status: 'approved' }
    ]},
    { name: 'Jose Fernandez', total: 9, approved: 8, pending: 1, items: [
      { name: 'Rice - 10kg', qty: 2, status: 'approved' },
      { name: 'Coffee', qty: 3, status: 'approved' },
      { name: 'Sugar', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 1, status: 'approved' },
      { name: 'Cooking Oil', qty: 1, status: 'pending' }
    ]}
  ],
  'Purok 2': [
    { name: 'Luis Gonzales', total: 6, approved: 5, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'approved' },
      { name: 'Coffee', qty: 1, status: 'pending' }
    ]},
    { name: 'Rosa Villegas', total: 7, approved: 6, pending: 1, items: [
      { name: 'Rice - 10kg', qty: 2, status: 'approved' },
      { name: 'Cooking Oil', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'pending' }
    ]},
    { name: 'Filemon Tomas', total: 4, approved: 3, pending: 1, items: [
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'approved' },
      { name: 'Rice - 5kg', qty: 1, status: 'pending' }
    ]},
    { name: 'Carmen Rodriguez', total: 8, approved: 7, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 3, status: 'approved' },
      { name: 'Coffee', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Cooking Oil', qty: 1, status: 'pending' }
    ]},
    { name: 'Daniel Cruz', total: 5, approved: 5, pending: 0, items: [
      { name: 'Rice - 10kg', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 1, status: 'approved' }
    ]}
  ],
  'Purok 3': [
    { name: 'Ricardo Flores', total: 10, approved: 9, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 3, status: 'approved' },
      { name: 'Canned Goods', qty: 3, status: 'approved' },
      { name: 'Coffee', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'approved' },
      { name: 'Cooking Oil', qty: 1, status: 'pending' }
    ]},
    { name: 'Elena Santos', total: 6, approved: 5, pending: 1, items: [
      { name: 'Rice - 10kg', qty: 2, status: 'approved' },
      { name: 'Cooking Oil', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 1, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'pending' }
    ]},
    { name: 'Marcus Aquino', total: 7, approved: 6, pending: 1, items: [
      { name: 'Canned Goods', qty: 3, status: 'approved' },
      { name: 'Sugar', qty: 2, status: 'approved' },
      { name: 'Coffee', qty: 1, status: 'approved' },
      { name: 'Rice - 5kg', qty: 1, status: 'pending' }
    ]},
    { name: 'Nina Moreno', total: 5, approved: 4, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Coffee', qty: 1, status: 'pending' }
    ]},
    { name: 'Victor Pascual', total: 9, approved: 8, pending: 1, items: [
      { name: 'Rice - 10kg', qty: 3, status: 'approved' },
      { name: 'Cooking Oil', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 1, status: 'approved' },
      { name: 'Coffee', qty: 1, status: 'pending' }
    ]}
  ],
  'Purok 4': [
    { name: 'Gabriel Torres', total: 4, approved: 3, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 1, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'pending' }
    ]},
    { name: 'Sophia Fernandes', total: 5, approved: 4, pending: 1, items: [
      { name: 'Rice - 10kg', qty: 2, status: 'approved' },
      { name: 'Coffee', qty: 1, status: 'approved' },
      { name: 'Canned Goods', qty: 1, status: 'approved' },
      { name: 'Cooking Oil', qty: 1, status: 'pending' }
    ]},
    { name: 'Adrian Navarro', total: 6, approved: 5, pending: 1, items: [
      { name: 'Canned Goods', qty: 3, status: 'approved' },
      { name: 'Cooking Oil', qty: 2, status: 'approved' },
      { name: 'Rice - 5kg', qty: 1, status: 'pending' }
    ]},
    { name: 'Linda Castro', total: 5, approved: 4, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 2, status: 'approved' },
      { name: 'Coffee', qty: 1, status: 'pending' }
    ]},
    { name: 'Edward Perez', total: 3, approved: 3, pending: 0, items: [
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Coffee', qty: 1, status: 'approved' }
    ]}
  ],
  'Purok 5': [
    { name: 'Francisco Romero', total: 7, approved: 6, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 3, status: 'approved' },
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'approved' },
      { name: 'Cooking Oil', qty: 1, status: 'pending' }
    ]},
    { name: 'Gloria Salazar', total: 8, approved: 7, pending: 1, items: [
      { name: 'Rice - 10kg', qty: 3, status: 'approved' },
      { name: 'Cooking Oil', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'pending' }
    ]},
    { name: 'Hector Medina', total: 5, approved: 4, pending: 1, items: [
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Coffee', qty: 2, status: 'approved' },
      { name: 'Rice - 5kg', qty: 1, status: 'pending' }
    ]},
    { name: 'Isabel Lim', total: 6, approved: 5, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 1, status: 'approved' },
      { name: 'Coffee', qty: 1, status: 'pending' }
    ]},
    { name: 'Jerome Quinones', total: 4, approved: 4, pending: 0, items: [
      { name: 'Rice - 10kg', qty: 2, status: 'approved' },
      { name: 'Coffee', qty: 2, status: 'approved' }
    ]}
  ],
  'Purok 6': [
    { name: 'Alice Reyes', total: 5, approved: 4, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'pending' }
    ]},
    { name: 'Bruno Santos', total: 6, approved: 5, pending: 1, items: [
      { name: 'Rice - 10kg', qty: 2, status: 'approved' },
      { name: 'Cooking Oil', qty: 2, status: 'approved' },
      { name: 'Coffee', qty: 1, status: 'approved' },
      { name: 'Canned Goods', qty: 1, status: 'pending' }
    ]},
    { name: 'Claudia Flores', total: 4, approved: 3, pending: 1, items: [
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'approved' },
      { name: 'Rice - 5kg', qty: 1, status: 'pending' }
    ]},
    { name: 'Diana Gutierrez', total: 7, approved: 6, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 3, status: 'approved' },
      { name: 'Coffee', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 1, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'pending' }
    ]}
  ],
  'Purok 7': [
    { name: 'Fernando Lopez', total: 8, approved: 7, pending: 1, items: [
      { name: 'Rice - 10kg', qty: 3, status: 'approved' },
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 2, status: 'approved' },
      { name: 'Coffee', qty: 1, status: 'pending' }
    ]},
    { name: 'Gina Martinez', total: 6, approved: 5, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 3, status: 'approved' },
      { name: 'Cooking Oil', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 1, status: 'pending' }
    ]},
    { name: 'Henry Valdez', total: 9, approved: 8, pending: 1, items: [
      { name: 'Canned Goods', qty: 3, status: 'approved' },
      { name: 'Coffee', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 2, status: 'approved' },
      { name: 'Rice - 5kg', qty: 1, status: 'approved' },
      { name: 'Cooking Oil', qty: 1, status: 'pending' }
    ]},
    { name: 'Iris Castillo', total: 5, approved: 4, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'pending' }
    ]}
  ],
  'Purok 8': [
    { name: 'Kevin Cortez', total: 7, approved: 6, pending: 1, items: [
      { name: 'Rice - 10kg', qty: 3, status: 'approved' },
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'approved' },
      { name: 'Coffee', qty: 1, status: 'pending' }
    ]},
    { name: 'Laura Soto', total: 5, approved: 4, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 2, status: 'approved' },
      { name: 'Coffee', qty: 1, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'approved' },
      { name: 'Canned Goods', qty: 1, status: 'pending' }
    ]},
    { name: 'Manuel Jimenez', total: 6, approved: 5, pending: 1, items: [
      { name: 'Canned Goods', qty: 3, status: 'approved' },
      { name: 'Cooking Oil', qty: 2, status: 'approved' },
      { name: 'Rice - 5kg', qty: 1, status: 'pending' }
    ]},
    { name: 'Nora Fuentes', total: 5, approved: 4, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 2, status: 'approved' },
      { name: 'Coffee', qty: 1, status: 'pending' }
    ]}
  ],
  'Purok 9': [
    { name: 'Patricia Dominguez', total: 7, approved: 6, pending: 1, items: [
      { name: 'Rice - 10kg', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Coffee', qty: 2, status: 'approved' },
      { name: 'Cooking Oil', qty: 1, status: 'pending' }
    ]},
    { name: 'Quinton Delgado', total: 8, approved: 7, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 3, status: 'approved' },
      { name: 'Cooking Oil', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'pending' }
    ]},
    { name: 'Rosa Campos', total: 6, approved: 5, pending: 1, items: [
      { name: 'Canned Goods', qty: 3, status: 'approved' },
      { name: 'Sugar', qty: 2, status: 'approved' },
      { name: 'Rice - 5kg', qty: 1, status: 'pending' }
    ]},
    { name: 'Samuel Ortiz', total: 5, approved: 4, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 2, status: 'approved' },
      { name: 'Coffee', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 1, status: 'pending' }
    ]}
  ],
  'Purok 10': [
    { name: 'Ulysses Medrano', total: 6, approved: 5, pending: 1, items: [
      { name: 'Rice - 10kg', qty: 2, status: 'approved' },
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'approved' },
      { name: 'Coffee', qty: 1, status: 'pending' }
    ]},
    { name: 'Vanessa Guerrero', total: 5, approved: 4, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'approved' },
      { name: 'Coffee', qty: 1, status: 'approved' },
      { name: 'Canned Goods', qty: 1, status: 'pending' }
    ]},
    { name: 'Walter Morales', total: 4, approved: 3, pending: 1, items: [
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Cooking Oil', qty: 1, status: 'approved' },
      { name: 'Rice - 5kg', qty: 1, status: 'pending' }
    ]},
    { name: 'Ximena Pacheco', total: 6, approved: 5, pending: 1, items: [
      { name: 'Rice - 5kg', qty: 3, status: 'approved' },
      { name: 'Canned Goods', qty: 2, status: 'approved' },
      { name: 'Sugar', qty: 1, status: 'pending' }
    ]}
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
  const householdHTML = historyData.map((h, idx) => {
    const approvedItems = (h.items || []).filter(i => i.status === 'approved');
    const pendingItems = (h.items || []).filter(i => i.status === 'pending');
    return `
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
            <div class="report-stat-label">Total Items</div>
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

      ${approvedItems.length > 0 ? `
      <div style="margin-top:14px;">
        <div style="font-size:13px;font-weight:600;color:#16a34a;margin-bottom:8px;">✔️ Approved Items:</div>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead>
            <tr style="background:#f0fdf4;text-align:left;">
              <th style="padding:6px 10px;color:#166534;border-bottom:1px solid #bbf7d0;">Item</th>
              <th style="padding:6px 10px;color:#166534;border-bottom:1px solid #bbf7d0;text-align:center;">Qty</th>
            </tr>
          </thead>
          <tbody>
            ${approvedItems.map(item => `
              <tr>
                <td style="padding:6px 10px;border-bottom:1px solid #f0f0f0;">${item.name}</td>
                <td style="padding:6px 10px;border-bottom:1px solid #f0f0f0;text-align:center;font-weight:600;">${item.qty}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>` : ''}

      ${pendingItems.length > 0 ? `
      <div style="margin-top:12px;">
        <div style="font-size:13px;font-weight:600;color:#ca8a04;margin-bottom:8px;">⏳ Pending Items:</div>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead>
            <tr style="background:#fefce8;text-align:left;">
              <th style="padding:6px 10px;color:#854d0e;border-bottom:1px solid #fde68a;">Item</th>
              <th style="padding:6px 10px;color:#854d0e;border-bottom:1px solid #fde68a;text-align:center;">Qty</th>
            </tr>
          </thead>
          <tbody>
            ${pendingItems.map(item => `
              <tr>
                <td style="padding:6px 10px;border-bottom:1px solid #f0f0f0;">${item.name}</td>
                <td style="padding:6px 10px;border-bottom:1px solid #f0f0f0;text-align:center;font-weight:600;">${item.qty}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>` : ''}
    </div>
  `}).join('');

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