// ============================================================
// Payments.js — PAYMENTS COMPONENT
// Nagre-record ng payment at nagpapakita ng payment history.
// ============================================================

import { members, payments, PLANS, formatPeso, formatDate } from '../data/store.js';

export function renderPayments(container) {
  container.innerHTML = `
    <div class="action-bar">
      <div class="section-title" style="margin:0">
        <i class="ti ti-credit-card"></i> Payment Records
      </div>
      <button class="btn btn-primary" id="open-add-payment">
        <i class="ti ti-plus"></i> Record Payment
      </button>
    </div>

    <!-- ADD PAYMENT FORM -->
    <div id="add-payment-form" style="display:none" class="card">
      <div class="section-title"><i class="ti ti-cash"></i> New Payment</div>
      <div class="form-row">
        <div class="form-group">
          <label>Member</label>
          <select id="p-member">
            ${members.map(m => `<option value="${m.fname} ${m.lname}">${m.fname} ${m.lname}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>Plan</label>
          <select id="p-plan">
            <option value="Monthly">Monthly — ₱1,500</option>
            <option value="Quarterly">Quarterly — ₱4,000</option>
            <option value="Annual">Annual — ₱14,000</option>
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Amount (₱)</label>
          <input id="p-amount" type="number" placeholder="1500" />
        </div>
        <div class="form-group">
          <label>Date</label>
          <input id="p-date" type="date" />
        </div>
      </div>
      <div style="display:flex;gap:10px;margin-top:8px">
        <button class="btn btn-primary" id="save-payment"><i class="ti ti-check"></i> Record</button>
        <button class="btn btn-ghost" id="cancel-payment">Cancel</button>
      </div>
    </div>

    <div class="card">
      <table class="tbl">
        <thead>
          <tr><th>Member</th><th>Plan</th><th>Amount</th><th>Date</th><th>Status</th></tr>
        </thead>
        <tbody id="payments-tbody"></tbody>
      </table>
    </div>
  `;

  // Default date = today
  document.getElementById('p-date').value = new Date().toISOString().split('T')[0];

  // Auto-fill amount when plan changes
  document.getElementById('p-plan').addEventListener('change', (e) => {
    document.getElementById('p-amount').value = PLANS[e.target.value].price;
  });

  buildPaymentsTable();

  // Open/close form
  document.getElementById('open-add-payment').addEventListener('click', () => {
    document.getElementById('add-payment-form').style.display = 'block';
  });

  document.getElementById('cancel-payment').addEventListener('click', () => {
    document.getElementById('add-payment-form').style.display = 'none';
  });

  // Save payment
  document.getElementById('save-payment').addEventListener('click', () => {
    const member = document.getElementById('p-member').value;
    const plan   = document.getElementById('p-plan').value;
    const amount = parseInt(document.getElementById('p-amount').value);
    const date   = document.getElementById('p-date').value;

    if (!member || !amount || !date) {
      alert('Kumpletuhin ang lahat ng fields!');
      return;
    }

    payments.push({ member, plan, amount, date, status: 'paid' });
    document.getElementById('add-payment-form').style.display = 'none';
    buildPaymentsTable();
  });
}

// ============================================================
// buildPaymentsTable() — i-render ang payments table
// ============================================================
function buildPaymentsTable() {
  const tbody = document.getElementById('payments-tbody');
  if (!tbody) return;

  tbody.innerHTML = payments.map(p => `
    <tr>
      <td style="color:#e0e0e0">${p.member}</td>
      <td style="color:#aaa">${p.plan}</td>
      <td style="color:#4caf50;font-weight:500">${formatPeso(p.amount)}</td>
      <td style="color:#666">${formatDate(p.date)}</td>
      <td><span class="badge paid">paid</span></td>
    </tr>
  `).join('');
}
