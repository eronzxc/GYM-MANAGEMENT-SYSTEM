// ============================================================
// Members.js — MEMBERS COMPONENT
// Handle ang pagdagdag, paghanap, at pagtanggal ng members.
// ============================================================

import { members, PLANS, getMemberStatus, computeExpiry, formatDate } from '../data/store.js';

export function renderMembers(container) {
  container.innerHTML = `
    <div class="action-bar">
      <div class="search-box">
        <i class="ti ti-search"></i>
        <input id="member-search" placeholder="Search member..." />
      </div>
      <button class="btn btn-primary" id="open-add-member">
        <i class="ti ti-plus"></i> Add Member
      </button>
    </div>

    <div class="card">
      <table class="tbl">
        <thead>
          <tr>
            <th>Name</th><th>Plan</th><th>Start</th><th>Expiry</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody id="members-tbody"></tbody>
      </table>
    </div>

    <!-- ADD MEMBER FORM (hidden by default) -->
    <div id="add-member-form" style="display:none" class="card" style="margin-top:16px">
      <div class="section-title"><i class="ti ti-user-plus"></i> New Member</div>
      <div class="form-row">
        <div class="form-group"><label>First Name</label><input id="m-fname" placeholder="Juan"></div>
        <div class="form-group"><label>Last Name</label><input id="m-lname" placeholder="Dela Cruz"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Email</label><input id="m-email" placeholder="juan@email.com"></div>
        <div class="form-group"><label>Phone</label><input id="m-phone" placeholder="09XX XXX XXXX"></div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Plan</label>
          <select id="m-plan">
            <option value="Monthly">Monthly — ₱1,500</option>
            <option value="Quarterly">Quarterly — ₱4,000</option>
            <option value="Annual">Annual — ₱14,000</option>
          </select>
        </div>
        <div class="form-group"><label>Start Date</label><input id="m-start" type="date"></div>
      </div>
      <div style="display:flex;gap:10px;margin-top:8px">
        <button class="btn btn-primary" id="save-member"><i class="ti ti-check"></i> Save</button>
        <button class="btn btn-ghost" id="cancel-member">Cancel</button>
      </div>
    </div>
  `;

  // Set default start date to today
  document.getElementById('m-start').value = new Date().toISOString().split('T')[0];

  // Render the members table
  buildTable(members);

  // --- EVENT LISTENERS ---

  // Open/close add form
  document.getElementById('open-add-member').addEventListener('click', () => {
    document.getElementById('add-member-form').style.display = 'block';
  });

  document.getElementById('cancel-member').addEventListener('click', () => {
    document.getElementById('add-member-form').style.display = 'none';
  });

  // Search filter
  document.getElementById('member-search').addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = members.filter(m =>
      (m.fname + ' ' + m.lname + m.email).toLowerCase().includes(query)
    );
    buildTable(filtered);
  });

  // Save new member
  document.getElementById('save-member').addEventListener('click', () => {
    const fname = document.getElementById('m-fname').value.trim();
    const lname = document.getElementById('m-lname').value.trim();
    const plan  = document.getElementById('m-plan').value;
    const start = document.getElementById('m-start').value;

    // Basic validation
    if (!fname || !lname || !start) {
      alert('Pangalan at start date ay required!');
      return;
    }

    // Add to the shared members array (from store.js)
    members.push({
      id:     Date.now(),
      fname,
      lname,
      email:  document.getElementById('m-email').value,
      phone:  document.getElementById('m-phone').value,
      plan,
      start,
      expiry: computeExpiry(start, plan),   // auto-compute expiry!
    });

    document.getElementById('add-member-form').style.display = 'none';
    buildTable(members);
  });
}

// ============================================================
// buildTable() — helper na nag-rerender ng members table
// Ginawa nating hiwalay para magamit ng search filter at save
// ============================================================
function buildTable(list) {
  const tbody = document.getElementById('members-tbody');

  tbody.innerHTML = list.map(m => {
    const status = getMemberStatus(m.expiry);
    return `
      <tr>
        <td>
          <span style="color:#e0e0e0;font-weight:500">${m.fname} ${m.lname}</span><br>
          <span style="font-size:11px;color:#555">${m.email}</span>
        </td>
        <td style="color:#aaa">${m.plan}</td>
        <td style="color:#666">${formatDate(m.start)}</td>
        <td style="color:#666">${formatDate(m.expiry)}</td>
        <td><span class="badge ${status}">${status}</span></td>
        <td>
          <button class="btn btn-danger btn-sm delete-btn" data-id="${m.id}">
            <i class="ti ti-trash"></i>
          </button>
        </td>
      </tr>
    `;
  }).join('');

  // Delete button listeners
  tbody.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      const idx = members.findIndex(m => m.id === id);
      if (idx !== -1) members.splice(idx, 1);    // tanggalin sa array
      buildTable(members);
    });
  });
}
