// ---- Storage Helpers ----

function getClients() {
  return JSON.parse(localStorage.getItem('crm_clients') || '[]');
}

function saveClients(clients) {
  localStorage.setItem('crm_clients', JSON.stringify(clients));
}

function getConsultations() {
  return JSON.parse(localStorage.getItem('crm_consultations') || '[]');
}

function saveConsultations(consultations) {
  localStorage.setItem('crm_consultations', JSON.stringify(consultations));
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

// ---- Navigation ----

function showSection(id) {
  document.querySelectorAll('main section').forEach(s => s.style.display = 'none');
  document.getElementById(id).style.display = 'block';

  if (id === 'clients') renderClients();
  if (id === 'consultations') renderConsultations();
  if (id === 'add-consultation') populateClientDropdown();
}

// ---- Clients ----

function renderClients() {
  const query = (document.getElementById('search-input').value || '').toLowerCase();
  let clients = getClients();

  if (query) {
    clients = clients.filter(c => c.name.toLowerCase().includes(query));
  }

  const tbody = document.getElementById('client-tbody');
  tbody.innerHTML = '';

  if (clients.length === 0) {
    document.getElementById('no-clients').style.display = 'block';
    document.getElementById('client-table').style.display = 'none';
    return;
  }

  document.getElementById('no-clients').style.display = 'none';
  document.getElementById('client-table').style.display = 'table';

  clients.forEach(client => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${client.name}</td>
      <td>${client.dob || '-'}</td>
      <td>${client.phone || '-'}</td>
      <td>${client.zodiac || '-'}</td>
      <td>
        <button class="btn-edit" onclick="openEditModal('${client.id}')">Edit</button>
        <button class="btn-delete" onclick="deleteClient('${client.id}')">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

document.getElementById('client-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const client = {
    id: generateId(),
    name: document.getElementById('c-name').value.trim(),
    dob: document.getElementById('c-dob').value,
    phone: document.getElementById('c-phone').value.trim(),
    zodiac: document.getElementById('c-zodiac').value,
    notes: document.getElementById('c-notes').value.trim()
  };

  const clients = getClients();
  clients.push(client);
  saveClients(clients);

  document.getElementById('client-msg').textContent = 'Client saved!';
  this.reset();
  setTimeout(() => document.getElementById('client-msg').textContent = '', 2000);
});

function deleteClient(id) {
  if (!confirm('Delete this client?')) return;
  let clients = getClients().filter(c => c.id !== id);
  saveClients(clients);
  renderClients();
}

// ---- Edit Modal ----

function openEditModal(id) {
  const client = getClients().find(c => c.id === id);
  if (!client) return;

  document.getElementById('e-id').value = client.id;
  document.getElementById('e-name').value = client.name;
  document.getElementById('e-dob').value = client.dob || '';
  document.getElementById('e-phone').value = client.phone || '';
  document.getElementById('e-zodiac').value = client.zodiac || '';
  document.getElementById('e-notes').value = client.notes || '';

  document.getElementById('edit-modal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('edit-modal').style.display = 'none';
}

document.getElementById('edit-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const id = document.getElementById('e-id').value;
  let clients = getClients();
  const idx = clients.findIndex(c => c.id === id);
  if (idx === -1) return;

  clients[idx] = {
    id,
    name: document.getElementById('e-name').value.trim(),
    dob: document.getElementById('e-dob').value,
    phone: document.getElementById('e-phone').value.trim(),
    zodiac: document.getElementById('e-zodiac').value,
    notes: document.getElementById('e-notes').value.trim()
  };

  saveClients(clients);
  closeModal();
  renderClients();
});

// ---- Consultations ----

function populateClientDropdown() {
  const sel = document.getElementById('co-client');
  sel.innerHTML = '<option value="">-- Select Client --</option>';
  getClients().forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = c.name;
    sel.appendChild(opt);
  });
}

function renderConsultations() {
  const consultations = getConsultations();
  const clients = getClients();
  const tbody = document.getElementById('consult-tbody');
  tbody.innerHTML = '';

  if (consultations.length === 0) {
    document.getElementById('no-consults').style.display = 'block';
    document.getElementById('consult-table').style.display = 'none';
    return;
  }

  document.getElementById('no-consults').style.display = 'none';
  document.getElementById('consult-table').style.display = 'table';

  consultations.forEach(con => {
    const client = clients.find(c => c.id === con.clientId);
    const clientName = client ? client.name : 'Unknown';
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${clientName}</td>
      <td>${con.date || '-'}</td>
      <td>${con.type || '-'}</td>
      <td>${con.summary || '-'}</td>
      <td>${con.fee ? '₹' + con.fee : '-'}</td>
      <td>
        <button class="btn-delete" onclick="deleteConsultation('${con.id}')">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

document.getElementById('consult-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const clientId = document.getElementById('co-client').value;
  if (!clientId) {
    alert('Please select a client.');
    return;
  }

  const consultation = {
    id: generateId(),
    clientId,
    date: document.getElementById('co-date').value,
    type: document.getElementById('co-type').value,
    summary: document.getElementById('co-summary').value.trim(),
    fee: document.getElementById('co-fee').value
  };

  const consultations = getConsultations();
  consultations.push(consultation);
  saveConsultations(consultations);

  document.getElementById('consult-msg').textContent = 'Consultation saved!';
  this.reset();
  setTimeout(() => document.getElementById('consult-msg').textContent = '', 2000);
});

function deleteConsultation(id) {
  if (!confirm('Delete this consultation?')) return;
  let cons = getConsultations().filter(c => c.id !== id);
  saveConsultations(cons);
  renderConsultations();
}

// ---- Init ----
showSection('clients');
