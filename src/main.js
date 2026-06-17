// ============================================================
// main.js — MAIN ENTRY POINT
//
// Ito ang "konduktor" ng buong system.
// Hindi ito nag-aasikaso ng sariling logic — ang trabaho niya
// ay i-import ang bawat component at i-decide kung sino ang
// ire-render depende sa pinili ng user sa navigation.
//
// FLOW:
//   User clicks nav  →  showPage()  →  calls the right render fn
//   Each render fn   →  builds HTML into #app-content
// ============================================================

import { renderDashboard } from './components/Dashboard.js';
import { renderMembers }   from './components/Members.js';
import { renderAttendance } from './components/Attendance.js';
import { renderPayments }  from './components/Payments.js';
import { renderClasses }   from './components/Classes.js';

// The main content div — lahat ng components ay nire-render dito
const appContent = document.getElementById('app-content');

// ============================================================
// showPage() — i-render ang tamang component
// Tinatawag ng navigation buttons sa index.html
// ============================================================
window.showPage = function(pageId, clickedBtn) {
  // 1. I-update ang active nav button
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  clickedBtn.classList.add('active');

  // 2. I-clear ang content area
  appContent.innerHTML = '';

  // 3. I-render ang tamang component
  //    Bawat case = isang imported function mula sa components/
  switch (pageId) {
    case 'dashboard':  renderDashboard(appContent);  break;
    case 'members':    renderMembers(appContent);    break;
    case 'attendance': renderAttendance(appContent); break;
    case 'payments':   renderPayments(appContent);   break;
    case 'classes':    renderClasses(appContent);    break;
  }
};

// Load dashboard on startup
renderDashboard(appContent);
