// ============================================================
// Attendance.js — ATTENDANCE COMPONENT
// Handle ang check-in ng members.
// May validation: expired members hindi pwedeng mag-check in.
// ============================================================

import { members, attendance, getMemberStatus, getCurrentTime } from '../data/store.js';

export function renderAttendance(container) {
  container.innerHTML = `
    <div class="checkin-card">
      <h3>Member Check-in</h3>
      <div class="checkin-input">
        <input id="checkin-input" placeholder="Enter member name or ID..." />
        <button class="btn btn-primary" id="checkin-btn">
          <i class="ti ti-scan"></i> Check In
        </button>
      </div>
      <div class="checkin-result" id="checkin-result"></div>
    </div>

    <div class="card">
      <div class="section-title"><i class="ti ti-list"></i> Today's Attendance Log</div>
      <table class="tbl">
        <thead><tr><th>Member</th><th>Time In</th><th>Status</th></tr></thead>
        <tbody id="attend-tbody"></tbody>
      </table>
    </div>
  `;

  buildAttendanceLog();

  // Check in on button click OR Enter key
  document.getElementById('checkin-btn').addEventListener('click', doCheckin);
  document.getElementById('checkin-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') doCheckin();
  });
}

// ============================================================
// doCheckin() — main logic ng attendance check-in
// ============================================================
function doCheckin() {
  const input  = document.getElementById('checkin-input');
  const result = document.getElementById('checkin-result');
  const val    = input.value.trim().toLowerCase();

  // 1. Walang input
  if (!val) {
    showResult(result, 'Mag-enter ng pangalan o ID.', 'error');
    return;
  }

  // 2. Hanapin ang member sa store
  const member = members.find(m =>
    (m.fname + ' ' + m.lname).toLowerCase().includes(val) ||
    String(m.id) === val
  );

  // 3. Hindi makita
  if (!member) {
    showResult(result, 'Member not found. Check the name or ID.', 'error');
    return;
  }

  // 4. Expired membership
  if (getMemberStatus(member.expiry) === 'expired') {
    showResult(result, `${member.fname}'s membership is expired. Please renew first.`, 'error');
    return;
  }

  // 5. Naka-check in na ngayong araw
  const alreadyIn = attendance.find(a => a.memberId === member.id);
  if (alreadyIn) {
    showResult(result, `${member.fname} already checked in at ${alreadyIn.time}.`, 'warning');
    return;
  }

  // 6. SUCCESS — idagdag sa attendance log
  const time = getCurrentTime();
  attendance.push({
    memberId: member.id,
    name:     `${member.fname} ${member.lname}`,
    time,
  });

  showResult(result, `✓ ${member.fname} ${member.lname} checked in at ${time}!`, 'success');
  input.value = '';
  buildAttendanceLog();
}

// ============================================================
// buildAttendanceLog() — i-render ang attendance table
// ============================================================
function buildAttendanceLog() {
  const tbody = document.getElementById('attend-tbody');
  if (!tbody) return;

  tbody.innerHTML = attendance.map(a => `
    <tr>
      <td style="color:#e0e0e0">${a.name}</td>
      <td style="color:#aaa">${a.time}</td>
      <td><span class="badge active">Checked In</span></td>
    </tr>
  `).join('');
}

// ============================================================
// showResult() — helper para magpakita ng check-in messages
// ============================================================
function showResult(el, message, type) {
  const colors = { success: '#4caf50', error: '#e05c2a', warning: '#f0a030' };
  el.style.color   = colors[type];
  el.textContent   = message;
}
