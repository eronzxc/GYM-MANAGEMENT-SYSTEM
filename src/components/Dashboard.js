// ============================================================
// Dashboard.js — DASHBOARD COMPONENT
// Ipinapakita ang summary ng buong gym system.
// Nag-iimport ng data mula sa store.js
// ============================================================

import { members, attendance, payments, getMemberStatus, formatPeso, formatDate } from '../data/store.js';

export function renderDashboard(container) {

  // --- COMPUTE STATS ---
  const today = new Date();

  // Ilang members ang active (hindi pa expired)
  const activeCount = members.filter(m => getMemberStatus(m.expiry) === 'active').length;

  // Total revenue ngayong buwan
  const monthlyRevenue = payments
    .filter(p => {
      const d = new Date(p.date);
      return d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
    })
    .reduce((total, p) => total + p.amount, 0);

  // Members na mag-eexpire sa loob ng 14 days
  const expiringSoon = members.filter(m => {
    const daysLeft = (new Date(m.expiry) - today) / (1000 * 60 * 60 * 24);
    return daysLeft >= 0 && daysLeft <= 14;
  });

  // --- BUILD HTML ---
  container.innerHTML = `
    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-label"><i class="ti ti-users"></i> Total Members</div>
        <div class="stat-value">${members.length}</div>
        <div class="stat-sub">All registered</div>
      </div>
      <div class="stat-card">
        <div class="stat-label"><i class="ti ti-user-check"></i> Active</div>
        <div class="stat-value">${activeCount}</div>
        <div class="stat-sub">Valid membership</div>
      </div>
      <div class="stat-card">
        <div class="stat-label"><i class="ti ti-scan"></i> Today's Check-ins</div>
        <div class="stat-value">${attendance.length}</div>
        <div class="stat-sub">${today.toLocaleDateString('en-PH', { month: 'short', day: 'numeric' })}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label"><i class="ti ti-cash"></i> Monthly Revenue</div>
        <div class="stat-value">${formatPeso(monthlyRevenue)}</div>
        <div class="stat-sub">This month</div>
      </div>
    </div>

    <div class="two-col">
      <div class="card">
        <div class="section-title"><i class="ti ti-clock"></i> Recent Check-ins</div>
        <table class="tbl">
          <thead><tr><th>Member</th><th>Time</th><th>Status</th></tr></thead>
          <tbody>
            ${attendance.slice(-4).reverse().map(a => `
              <tr>
                <td>${a.name}</td>
                <td>${a.time}</td>
                <td><span class="badge active">In</span></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>

      <div class="card">
        <div class="section-title"><i class="ti ti-alert-triangle"></i> Expiring Soon</div>
        <table class="tbl">
          <thead><tr><th>Member</th><th>Plan</th><th>Expires</th></tr></thead>
          <tbody>
            ${expiringSoon.length
              ? expiringSoon.map(m => `
                  <tr>
                    <td>${m.fname} ${m.lname}</td>
                    <td>${m.plan}</td>
                    <td style="color:#e05c2a">${formatDate(m.expiry)}</td>
                  </tr>`).join('')
              : '<tr><td colspan="3" style="color:#444;text-align:center;padding:16px">No expiring memberships</td></tr>'
            }
          </tbody>
        </table>
      </div>
    </div>
  `;
}
