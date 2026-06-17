// ============================================================
// Classes.js — CLASSES / SCHEDULE COMPONENT
// Nagpapakita ng class schedule cards.
// May capacity tracker — pula kung puno, berde kung may slot.
// ============================================================

import { classes } from '../data/store.js';

export function renderClasses(container) {
  container.innerHTML = `
    <div class="action-bar">
      <div class="section-title" style="margin:0">
        <i class="ti ti-calendar-event"></i> Class Schedule
      </div>
      <button class="btn btn-primary" id="open-add-class">
        <i class="ti ti-plus"></i> Add Class
      </button>
    </div>

    <!-- ADD CLASS FORM -->
    <div id="add-class-form" style="display:none" class="card">
      <div class="section-title"><i class="ti ti-calendar-plus"></i> New Class</div>
      <div class="form-row">
        <div class="form-group"><label>Class Name</label><input id="c-name" placeholder="Zumba, Yoga, Boxing..."></div>
        <div class="form-group"><label>Trainer</label><input id="c-trainer" placeholder="Trainer name"></div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Day</label>
          <select id="c-day">
            <option>Monday</option><option>Tuesday</option><option>Wednesday</option>
            <option>Thursday</option><option>Friday</option><option>Saturday</option><option>Sunday</option>
          </select>
        </div>
        <div class="form-group"><label>Time</label><input id="c-time" placeholder="6:00 AM"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Max Capacity</label><input id="c-capacity" type="number" placeholder="20"></div>
        <div class="form-group"><label>Currently Enrolled</label><input id="c-enrolled" type="number" placeholder="0"></div>
      </div>
      <div style="display:flex;gap:10px;margin-top:8px">
        <button class="btn btn-primary" id="save-class"><i class="ti ti-check"></i> Add Class</button>
        <button class="btn btn-ghost" id="cancel-class">Cancel</button>
      </div>
    </div>

    <div class="sched-grid" id="classes-grid"></div>
  `;

  buildClassCards();

  // Open/close form
  document.getElementById('open-add-class').addEventListener('click', () => {
    document.getElementById('add-class-form').style.display = 'block';
  });

  document.getElementById('cancel-class').addEventListener('click', () => {
    document.getElementById('add-class-form').style.display = 'none';
  });

  // Save new class
  document.getElementById('save-class').addEventListener('click', () => {
    const name     = document.getElementById('c-name').value.trim();
    const trainer  = document.getElementById('c-trainer').value.trim();
    const capacity = parseInt(document.getElementById('c-capacity').value) || 20;
    const enrolled = parseInt(document.getElementById('c-enrolled').value) || 0;

    if (!name || !trainer) {
      alert('Class name at trainer ay required!');
      return;
    }

    classes.push({
      name,
      trainer,
      day:      document.getElementById('c-day').value,
      time:     document.getElementById('c-time').value,
      capacity,
      enrolled,
    });

    document.getElementById('add-class-form').style.display = 'none';
    buildClassCards();
  });
}

// ============================================================
// buildClassCards() — i-render ang class schedule cards
// ============================================================
function buildClassCards() {
  const grid = document.getElementById('classes-grid');
  if (!grid) return;

  grid.innerHTML = classes.map(c => {
    const pct  = Math.round((c.enrolled / c.capacity) * 100);
    const full = c.enrolled >= c.capacity;
    const barColor = full ? '#e05c2a' : '#4caf50';

    return `
      <div class="sched-card">
        <div class="class-name">${c.name}</div>
        <div class="class-info"><i class="ti ti-user"></i> ${c.trainer}</div>
        <div class="class-info"><i class="ti ti-calendar"></i> ${c.day}</div>
        <div class="class-info"><i class="ti ti-clock"></i> ${c.time}</div>
        <div class="capacity-bar">
          <div class="capacity-fill" style="width:${pct}%; background:${barColor}"></div>
        </div>
        <div class="class-info" style="margin-top:4px">
          <i class="ti ti-users"></i> ${c.enrolled}/${c.capacity}
          ${full ? '<span style="color:#e05c2a;margin-left:4px">Full</span>' : ''}
        </div>
      </div>
    `;
  }).join('');
}
