// ===== JanVoice AI - Extended Pages & Global Interactivity =====
// Loaded BEFORE dashboard.js — defines all supplementary render functions

// ===== MOCK DATA =====
const MOCK_MPS = [
  { id:'MP001', name:'Rajesh Kumar Singh', constituency:'Lucknow East', state:'Uttar Pradesh', party:'INC', performance:92, issues:142, resolved:131, status:'Active', phone:'+91-9876543210' },
  { id:'MP002', name:'Meena Devi Sharma', constituency:'Bhopal South', state:'Madhya Pradesh', party:'BJP', performance:88, issues:98, resolved:86, status:'Active', phone:'+91-9876543211' },
  { id:'MP003', name:'Anil Ramesh Desai', constituency:'Mumbai North', state:'Maharashtra', party:'SS', performance:74, issues:215, resolved:159, status:'Warning', phone:'+91-9876543212' },
  { id:'MP004', name:'Priya Nair', constituency:'Patna West', state:'Bihar', party:'RJD', performance:95, issues:67, resolved:64, status:'Active', phone:'+91-9876543213' },
  { id:'MP005', name:'Suresh Patel', constituency:'Ahmedabad Central', state:'Gujarat', party:'BJP', performance:81, issues:189, resolved:153, status:'Active', phone:'+91-9876543214' },
  { id:'MP006', name:'Kavitha Reddy', constituency:'Hyderabad West', state:'Telangana', party:'TRS', performance:69, issues:301, resolved:208, status:'Warning', phone:'+91-9876543215' },
  { id:'MP007', name:'Ajay Chauhan', constituency:'Jaipur Rural', state:'Rajasthan', party:'BJP', performance:90, issues:125, resolved:113, status:'Active', phone:'+91-9876543216' },
  { id:'MP008', name:'Lakshmi Iyer', constituency:'Chennai South', state:'Tamil Nadu', party:'DMK', performance:97, issues:78, resolved:76, status:'Active', phone:'+91-9876543217' },
];

const MOCK_COMPLAINTS = [
  { id:'CMP-2024-001', title:'Broken Street Light on MG Road', category:'Infrastructure', subcategory:'Road Lighting', status:'resolved', severity:'High', priority:87, affected:1200, citizen:'Ravi Verma', date:'2024-06-15' },
  { id:'CMP-2024-002', title:'Water Supply Disruption - Sector 12', category:'Water Supply', subcategory:'Pipeline Damage', status:'in-progress', severity:'Critical', priority:95, affected:4500, citizen:'Sunita Mehta', date:'2024-06-18' },
  { id:'CMP-2024-003', title:'Garbage Collection Irregular - Ward 7', category:'Sanitation', subcategory:'Waste Management', status:'pending', severity:'Medium', priority:62, affected:800, citizen:'Prakash Joshi', date:'2024-06-20' },
  { id:'CMP-2024-004', title:'Government School Roof Leaking', category:'Education', subcategory:'Infrastructure Maintenance', status:'resolved', severity:'High', priority:88, affected:350, citizen:'Ananya Gupta', date:'2024-06-10' },
  { id:'CMP-2024-005', title:'Pothole Causing Accidents Near Bus Stop', category:'Infrastructure', subcategory:'Road Maintenance', status:'in-progress', severity:'Critical', priority:93, affected:2100, citizen:'Kiran Patel', date:'2024-06-22' },
];

const MOCK_NOTIFICATIONS = [
  { id:'N001', type:'critical', icon:'🚨', title:'Critical Infrastructure Alert', message:'Water supply disruption reported in 3 constituencies. Immediate action required.', time:'5 min ago', read:false, category:'AI Alert' },
  { id:'N002', type:'info', icon:'🤖', title:'AI Analysis Complete', message:'Monthly constituency health report is ready for review. 94.2% accuracy achieved.', time:'18 min ago', read:false, category:'AI Alert' },
  { id:'N003', type:'warning', icon:'⚠️', title:'Complaint Escalation', message:'CMP-2024-002 has been escalated to Ministry of Jal Shakti due to inaction.', time:'1 hour ago', read:false, category:'Complaint Update' },
  { id:'N004', type:'success', icon:'✅', title:'Issue Resolved', message:'CMP-2024-001 (Broken Street Light on MG Road) has been marked resolved.', time:'3 hours ago', read:true, category:'Complaint Update' },
  { id:'N005', type:'info', icon:'📊', title:'Weekly Analytics Ready', message:'Your weekly performance report covering June 17–23 is now available.', time:'Yesterday', read:true, category:'System Update' },
  { id:'N006', type:'warning', icon:'🔒', title:'Security Alert', message:'Failed login attempt detected from IP 203.0.113.45. Account secured.', time:'Yesterday', read:true, category:'System Update' },
  { id:'N007', type:'info', icon:'📢', title:'New MP Registered', message:'MP Lakshmi Iyer (Chennai South) has joined the platform.', time:'2 days ago', read:true, category:'System Update' },
];

const MOCK_AUDIT_LOGS = [
  { time:'2024-06-23 10:42:15', user:'Anita Mehta', role:'Admin', action:'Modified AI Confidence Threshold to 92%', ip:'10.0.1.5', type:'admin', status:'success' },
  { time:'2024-06-23 10:15:08', user:'System Bot', role:'AI Engine', action:'Automated nightly backup completed (2.3 GB)', ip:'Internal', type:'system', status:'success' },
  { time:'2024-06-23 09:30:22', user:'Toka Nani', role:'Team Lead', action:'Exported Monthly Analytics Report (June 2024)', ip:'10.0.1.12', type:'user', status:'success' },
  { time:'2024-06-23 08:45:03', user:'Unknown', role:'—', action:'Failed admin login attempt (3 retries)', ip:'203.0.113.45', type:'security', status:'failed' },
  { time:'2024-06-22 17:30:11', user:'Rajesh Kumar Singh', role:'MP', action:'Viewed AI Intelligence Report for CMP-2024-002', ip:'10.0.2.8', type:'user', status:'success' },
  { time:'2024-06-22 14:12:44', user:'Anita Mehta', role:'Admin', action:'Escalated CMP-2024-002 to Ministry level', ip:'10.0.1.5', type:'admin', status:'success' },
  { time:'2024-06-22 11:05:30', user:'AI Engine', role:'AI Engine', action:'Recategorized 47 complaints with improved accuracy', ip:'Internal', type:'ai', status:'success' },
  { time:'2024-06-22 09:22:18', user:'Priya Nair', role:'MP', action:'Updated constituency development priority list', ip:'10.0.2.15', type:'user', status:'success' },
];

// ===== TOAST NOTIFICATION SYSTEM =====
function showToast(message, type = 'success') {
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.style.cssText = `position:fixed;top:80px;right:24px;z-index:99999;display:flex;flex-direction:column;gap:12px;pointer-events:none;`;
    document.body.appendChild(toastContainer);
  }
  const colors = { success:'#10B981', error:'#EF4444', warning:'#F59E0B', info:'#06B6D4' };
  const icons = { success:'✅', error:'❌', warning:'⚠️', info:'ℹ️' };
  const toast = document.createElement('div');
  toast.style.cssText = `background:rgba(17,24,39,0.95);backdrop-filter:blur(20px);border:1px solid ${colors[type]};border-left:4px solid ${colors[type]};border-radius:12px;padding:14px 18px;color:#fff;font-size:14px;display:flex;align-items:center;gap:10px;max-width:340px;box-shadow:0 8px 32px rgba(0,0,0,0.4);pointer-events:all;animation:toastIn 0.4s cubic-bezier(0.34,1.56,0.64,1);`;
  toast.innerHTML = `<span style="font-size:18px;">${icons[type]}</span><span>${message}</span>`;
  toastContainer.appendChild(toast);
  setTimeout(() => { toast.style.animation = 'toastOut 0.3s ease forwards'; setTimeout(() => toast.remove(), 300); }, 3500);
}

// ===== GLOBAL SEARCH =====
function initGlobalSearch() {
  const searchInput = document.querySelector('.topbar-search input');
  const searchWrapper = document.querySelector('.topbar-search');
  if (!searchInput || !searchWrapper) return;

  const searchData = [
    { type:'Complaint', icon:'📋', title:'Water Supply Issue - Sector 12', id:'CMP-2024-002', action:() => {} },
    { type:'Complaint', icon:'📋', title:'Broken Street Light MG Road', id:'CMP-2024-001', action:() => {} },
    { type:'MP', icon:'🏛️', title:'Rajesh Kumar Singh — Lucknow East', id:'MP001', action:() => { switchPortal('mp'); } },
    { type:'MP', icon:'🏛️', title:'Lakshmi Iyer — Chennai South', id:'MP008', action:() => {} },
    { type:'Report', icon:'📊', title:'Monthly Analytics — June 2024', id:'RPT-001', action:() => { if(currentPortal==='admin') loadPage('reports'); } },
    { type:'Setting', icon:'⚙️', title:'AI Configuration Settings', id:'SET-001', action:() => { loadPage('settings'); } },
    { type:'Setting', icon:'⚙️', title:'System Security Settings', id:'SET-002', action:() => { loadPage('settings'); } },
    { type:'AI Insight', icon:'🤖', title:'Critical Infrastructure Cluster Detected', id:'AI-001', action:() => {} },
    { type:'User', icon:'👤', title:'Toka Nani — Team Lead', id:'USR-001', action:() => { loadPage('profile'); } },
    { type:'Analytics', icon:'📈', title:'Complaint Resolution Trend — 76.2%', id:'ANL-001', action:() => { if(currentPortal==='admin') loadPage('analytics'); } },
  ];

  let dropdown = null;

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (dropdown) { dropdown.remove(); dropdown = null; }
    if (!q) return;
    const results = searchData.filter(d => d.title.toLowerCase().includes(q) || d.type.toLowerCase().includes(q) || d.id.toLowerCase().includes(q)).slice(0, 6);
    dropdown = document.createElement('div');
    dropdown.id = 'search-dropdown';
    dropdown.style.cssText = `position:absolute;top:calc(100% + 8px);left:0;right:0;background:rgba(17,24,39,0.98);backdrop-filter:blur(30px);border:1px solid rgba(99,102,241,0.4);border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,0.5);z-index:9999;overflow:hidden;animation:fadeInDown 0.2s ease;`;
    if (results.length === 0) {
      dropdown.innerHTML = `<div style="padding:20px;text-align:center;color:rgba(255,255,255,0.4);font-size:13px;">No results found for "<strong>${q}</strong>"</div>`;
    } else {
      dropdown.innerHTML = results.map((r, i) => `
        <div data-idx="${i}" style="padding:12px 16px;display:flex;align-items:center;gap:12px;cursor:pointer;border-bottom:1px solid rgba(255,255,255,0.05);transition:background 0.2s;" onmouseenter="this.style.background='rgba(99,102,241,0.15)'" onmouseleave="this.style.background='transparent'" onclick="handleSearchResult(${i})">
          <span style="font-size:20px;">${r.icon}</span>
          <div style="flex:1;min-width:0;">
            <div style="font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${r.title}</div>
            <div style="font-size:11px;color:rgba(255,255,255,0.4);margin-top:2px;">${r.type} · ${r.id}</div>
          </div>
          <span style="font-size:10px;background:rgba(99,102,241,0.2);color:rgba(99,102,241,1);padding:2px 8px;border-radius:20px;">${r.type}</span>
        </div>
      `).join('');
    }
    searchWrapper.style.position = 'relative';
    searchWrapper.appendChild(dropdown);
    window._searchResults = results;
  });

  window.handleSearchResult = function(idx) {
    const r = window._searchResults[idx];
    if (r && r.action) { r.action(); }
    searchInput.value = '';
    if (dropdown) { dropdown.remove(); dropdown = null; }
    showToast(`Navigating to: ${r.title}`, 'info');
  };

  document.addEventListener('click', (e) => {
    if (!searchWrapper.contains(e.target) && dropdown) { dropdown.remove(); dropdown = null; }
  });
}

// ===== NOTIFICATION CENTER =====
function initNotificationCenter() {
  const notifBtn = document.querySelector('.notif-btn');
  if (!notifBtn) return;

  let notifPanel = null;
  let unreadCount = MOCK_NOTIFICATIONS.filter(n => !n.read).length;
  updateNotifBadge(unreadCount);

  notifBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (notifPanel) { notifPanel.remove(); notifPanel = null; return; }
    notifPanel = buildNotifPanel();
    document.body.appendChild(notifPanel);
  });

  document.addEventListener('click', (e) => {
    if (notifPanel && !notifPanel.contains(e.target) && e.target !== notifBtn) {
      notifPanel.remove(); notifPanel = null;
    }
  });
}

function updateNotifBadge(count) {
  const badge = document.querySelector('.notif-badge');
  if (!badge) return;
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';
}

function buildNotifPanel() {
  const panel = document.createElement('div');
  panel.id = 'notif-panel';
  panel.style.cssText = `position:fixed;top:68px;right:16px;width:400px;max-height:580px;background:rgba(10,15,30,0.97);backdrop-filter:blur(30px);border:1px solid rgba(99,102,241,0.4);border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,0.6);z-index:10000;overflow:hidden;animation:fadeInDown 0.3s ease;display:flex;flex-direction:column;`;
  
  const unread = MOCK_NOTIFICATIONS.filter(n => !n.read);
  const read = MOCK_NOTIFICATIONS.filter(n => n.read);

  panel.innerHTML = `
    <div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:space-between;background:linear-gradient(135deg,rgba(99,102,241,0.15),rgba(6,182,212,0.1));">
      <div>
        <div style="font-size:16px;font-weight:700;">Notification Center</div>
        <div style="font-size:12px;color:rgba(255,255,255,0.5);margin-top:2px;">${unread.length} unread alerts</div>
      </div>
      <button onclick="markAllRead()" style="background:rgba(99,102,241,0.2);border:1px solid rgba(99,102,241,0.4);color:#a5b4fc;padding:6px 12px;border-radius:8px;cursor:pointer;font-size:12px;">Mark All Read</button>
    </div>
    <div style="overflow-y:auto;flex:1;">
      ${unread.length > 0 ? `<div style="padding:10px 16px 6px;font-size:11px;font-weight:700;color:rgba(255,255,255,0.4);letter-spacing:1px;">UNREAD</div>` : ''}
      ${unread.map(n => renderNotifItem(n)).join('')}
      ${read.length > 0 ? `<div style="padding:10px 16px 6px;font-size:11px;font-weight:700;color:rgba(255,255,255,0.3);letter-spacing:1px;">READ</div>` : ''}
      ${read.map(n => renderNotifItem(n)).join('')}
    </div>
  `;
  return panel;
}

function renderNotifItem(n) {
  const typeColors = { critical:'#EF4444', warning:'#F59E0B', success:'#10B981', info:'#06B6D4' };
  const bg = n.read ? 'transparent' : 'rgba(99,102,241,0.06)';
  return `
    <div style="padding:14px 16px;border-bottom:1px solid rgba(255,255,255,0.04);background:${bg};cursor:pointer;transition:background 0.2s;" onmouseenter="this.style.background='rgba(255,255,255,0.04)'" onmouseleave="this.style.background='${bg}'">
      <div style="display:flex;align-items:flex-start;gap:12px;">
        <div style="font-size:22px;flex-shrink:0;">${n.icon}</div>
        <div style="flex:1;min-width:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <span style="font-size:13px;font-weight:${n.read ? 500 : 700};">${n.title}</span>
            ${!n.read ? `<span style="width:8px;height:8px;background:#4F46E5;border-radius:50%;flex-shrink:0;"></span>` : ''}
          </div>
          <div style="font-size:12px;color:rgba(255,255,255,0.5);line-height:1.5;">${n.message}</div>
          <div style="margin-top:6px;display:flex;align-items:center;gap:8px;">
            <span style="font-size:11px;color:rgba(255,255,255,0.35);">${n.time}</span>
            <span style="font-size:10px;background:rgba(${typeColors[n.type]==='#EF4444'?'239,68,68':'99,102,241'},0.15);color:${typeColors[n.type]||'#a5b4fc'};padding:2px 8px;border-radius:20px;">${n.category}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

window.markAllRead = function() {
  MOCK_NOTIFICATIONS.forEach(n => n.read = true);
  updateNotifBadge(0);
  const panel = document.getElementById('notif-panel');
  if (panel) { panel.remove(); setTimeout(() => { const p = buildNotifPanel(); document.body.appendChild(p); }, 100); }
  showToast('All notifications marked as read', 'success');
};

// ===== ADMIN PAGES =====

function renderMPManagement(main) {
  let mpData = [...MOCK_MPS];
  main.innerHTML = buildMPManagementHTML(mpData, '');
  initMPManagementSearch(main, mpData);
}

function buildMPManagementHTML(mps, query) {
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">MP Management</h1>
        <p class="page-subtitle">Manage Member of Parliament profiles, performance, and constituency assignments.</p>
      </div>
      <button class="btn btn-primary" onclick="showToast('MP Registration form opened','info')">+ Register New MP</button>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-card-glow" style="background:#4F46E5"></div><div class="kpi-label">Total MPs</div><div class="kpi-value">543</div></div>
      <div class="kpi-card"><div class="kpi-card-glow" style="background:#10B981"></div><div class="kpi-label">Active on Platform</div><div class="kpi-value">412</div><div class="kpi-change up">↑ 12 this month</div></div>
      <div class="kpi-card"><div class="kpi-card-glow" style="background:#F59E0B"></div><div class="kpi-label">Avg AI Performance</div><div class="kpi-value">84%</div></div>
      <div class="kpi-card"><div class="kpi-card-glow" style="background:#EF4444"></div><div class="kpi-label">MPs needing attention</div><div class="kpi-value">23</div></div>
    </div>

    <div class="card" style="margin-top:24px;">
      <div class="card-header">
        <div class="card-title">MP Directory</div>
        <div style="display:flex;gap:12px;">
          <div class="topbar-search" style="width:220px;position:relative;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input type="text" id="mp-search" placeholder="Search MPs..." value="${query}" oninput="filterMPs(this.value)" style="font-size:13px;">
          </div>
          <select onchange="filterMPsByState(this.value)" style="background:var(--bg-dark);border:1px solid var(--border);color:#fff;padding:8px 12px;border-radius:8px;font-size:13px;">
            <option value="">All States</option>
            <option>Uttar Pradesh</option><option>Maharashtra</option><option>Bihar</option>
            <option>Gujarat</option><option>Telangana</option><option>Rajasthan</option><option>Tamil Nadu</option>
          </select>
        </div>
      </div>
      <div class="card-body" style="padding:0;" id="mp-table-body">
        ${buildMPTable(mps)}
      </div>
    </div>
  `;
}

function buildMPTable(mps) {
  if (mps.length === 0) return `<div style="padding:40px;text-align:center;color:rgba(255,255,255,0.3);">No MPs found matching your criteria.</div>`;
  return `
    <table style="width:100%;border-collapse:collapse;">
      <thead>
        <tr style="background:rgba(255,255,255,0.03);">
          <th style="padding:14px 16px;text-align:left;font-size:11px;font-weight:700;color:rgba(255,255,255,0.4);letter-spacing:1px;">MP NAME</th>
          <th style="padding:14px 16px;text-align:left;font-size:11px;font-weight:700;color:rgba(255,255,255,0.4);letter-spacing:1px;">CONSTITUENCY</th>
          <th style="padding:14px 16px;text-align:left;font-size:11px;font-weight:700;color:rgba(255,255,255,0.4);letter-spacing:1px;">STATE</th>
          <th style="padding:14px 16px;text-align:left;font-size:11px;font-weight:700;color:rgba(255,255,255,0.4);letter-spacing:1px;">ISSUES</th>
          <th style="padding:14px 16px;text-align:left;font-size:11px;font-weight:700;color:rgba(255,255,255,0.4);letter-spacing:1px;">AI SCORE</th>
          <th style="padding:14px 16px;text-align:left;font-size:11px;font-weight:700;color:rgba(255,255,255,0.4);letter-spacing:1px;">STATUS</th>
          <th style="padding:14px 16px;text-align:left;font-size:11px;font-weight:700;color:rgba(255,255,255,0.4);letter-spacing:1px;">ACTIONS</th>
        </tr>
      </thead>
      <tbody>
        ${mps.map(mp => `
          <tr style="border-top:1px solid rgba(255,255,255,0.05);transition:background 0.2s;" onmouseenter="this.style.background='rgba(255,255,255,0.03)'" onmouseleave="this.style.background='transparent'">
            <td style="padding:16px;">
              <div style="display:flex;align-items:center;gap:12px;">
                <div style="width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#4F46E5,#06B6D4);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;flex-shrink:0;">${mp.name.split(' ').map(w=>w[0]).slice(0,2).join('')}</div>
                <div><div style="font-weight:600;font-size:14px;">${mp.name}</div><div style="font-size:11px;color:rgba(255,255,255,0.4);">${mp.id} · ${mp.party}</div></div>
              </div>
            </td>
            <td style="padding:16px;font-size:13px;">${mp.constituency}</td>
            <td style="padding:16px;font-size:13px;color:rgba(255,255,255,0.6);">${mp.state}</td>
            <td style="padding:16px;font-size:13px;"><span style="font-weight:700;">${mp.resolved}</span><span style="color:rgba(255,255,255,0.4);">/${mp.issues}</span></td>
            <td style="padding:16px;">
              <div style="display:flex;align-items:center;gap:8px;">
                <div style="flex:1;background:rgba(255,255,255,0.1);height:6px;border-radius:3px;overflow:hidden;"><div style="width:${mp.performance}%;background:${mp.performance>=85?'var(--success)':mp.performance>=70?'var(--warning)':'var(--danger)'};height:100%;border-radius:3px;"></div></div>
                <span style="font-size:12px;font-weight:700;color:${mp.performance>=85?'#10B981':mp.performance>=70?'#F59E0B':'#EF4444'}">${mp.performance}%</span>
              </div>
            </td>
            <td style="padding:16px;">
              <span style="padding:4px 10px;border-radius:20px;font-size:11px;font-weight:700;background:${mp.status==='Active'?'rgba(16,185,129,0.2)':'rgba(245,158,11,0.2)'};color:${mp.status==='Active'?'#10B981':'#F59E0B'};">${mp.status}</span>
            </td>
            <td style="padding:16px;">
              <div style="display:flex;gap:8px;">
                <button onclick="showToast('Opening profile for ${mp.name}','info')" style="background:rgba(99,102,241,0.2);border:1px solid rgba(99,102,241,0.4);color:#a5b4fc;padding:6px 12px;border-radius:6px;cursor:pointer;font-size:12px;transition:all 0.2s;" onmouseenter="this.style.background='rgba(99,102,241,0.35)'" onmouseleave="this.style.background='rgba(99,102,241,0.2)'">View</button>
                <button onclick="showToast('Sending message to ${mp.name}','success')" style="background:transparent;border:1px solid rgba(255,255,255,0.15);color:rgba(255,255,255,0.6);padding:6px 12px;border-radius:6px;cursor:pointer;font-size:12px;transition:all 0.2s;" onmouseenter="this.style.background='rgba(255,255,255,0.08)'" onmouseleave="this.style.background='transparent'">Message</button>
              </div>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
    <div style="padding:16px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid rgba(255,255,255,0.05);">
      <div style="font-size:13px;color:rgba(255,255,255,0.4);">Showing ${mps.length} of 543 MPs</div>
      <div style="display:flex;gap:8px;">
        ${[1,2,3,'...',54].map(p => `<button style="width:32px;height:32px;border-radius:6px;${p===1?'background:rgba(99,102,241,0.4);border:1px solid rgba(99,102,241,0.6);color:#a5b4fc;':'background:transparent;border:1px solid rgba(255,255,255,0.1);color:rgba(255,255,255,0.5);'}cursor:pointer;font-size:12px;" onclick="showToast('Page ${p}','info')">${p}</button>`).join('')}
      </div>
    </div>
  `;
}

function initMPManagementSearch(main, mpData) {
  window.filterMPs = (q) => {
    const filtered = mpData.filter(mp => mp.name.toLowerCase().includes(q.toLowerCase()) || mp.constituency.toLowerCase().includes(q.toLowerCase()));
    const tableBody = document.getElementById('mp-table-body');
    if (tableBody) tableBody.innerHTML = buildMPTable(filtered);
  };
  window.filterMPsByState = (state) => {
    const filtered = state ? mpData.filter(mp => mp.state === state) : mpData;
    const tableBody = document.getElementById('mp-table-body');
    if (tableBody) tableBody.innerHTML = buildMPTable(filtered);
  };
}

function renderAIMonitor(main) {
  main.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Real-Time AI Monitor</h1>
        <p class="page-subtitle">Live AI engine performance, processing queues, and system health metrics.</p>
      </div>
      <div style="display:flex;align-items:center;gap:8px;padding:8px 16px;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);border-radius:20px;">
        <span style="width:8px;height:8px;background:#10B981;border-radius:50%;animation:pulse 2s infinite;"></span>
        <span style="font-size:13px;color:#10B981;font-weight:600;">All Systems Operational</span>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-card-glow" style="background:#10B981"></div><div class="kpi-label">API Status</div><div class="kpi-value" style="color:#10B981;">Online</div></div>
      <div class="kpi-card"><div class="kpi-card-glow" style="background:#4F46E5"></div><div class="kpi-label">Requests (Today)</div><div class="kpi-value">48,291</div><div class="kpi-change up">↑ 12%</div></div>
      <div class="kpi-card"><div class="kpi-card-glow" style="background:#06B6D4"></div><div class="kpi-label">Avg Response Time</div><div class="kpi-value">1.24s</div><div class="kpi-change up">↓ 8% faster</div></div>
      <div class="kpi-card"><div class="kpi-card-glow" style="background:#7C3AED"></div><div class="kpi-label">AI Accuracy</div><div class="kpi-value">98.7%</div></div>
      <div class="kpi-card"><div class="kpi-card-glow" style="background:#F59E0B"></div><div class="kpi-label">Active Sessions</div><div class="kpi-value" id="session-count">1,402</div></div>
      <div class="kpi-card"><div class="kpi-card-glow" style="background:#EF4444"></div><div class="kpi-label">Error Rate</div><div class="kpi-value">0.013%</div><div class="kpi-change up">↓ healthy</div></div>
    </div>

    <div style="display:grid;grid-template-columns:3fr 2fr;gap:24px;margin-top:24px;">
      <div class="card">
        <div class="card-header">
          <div class="card-title">🟢 Processing Queue (Live)</div>
          <span style="font-size:12px;color:rgba(255,255,255,0.4);">Updates every 5s</span>
        </div>
        <div class="card-body">
          <div style="display:flex;flex-direction:column;gap:12px;" id="ai-queue">
            ${['Complaint Classification — CMP-2024-018','Sentiment Analysis — Batch #447','Department Routing — CMP-2024-019','Priority Scoring — Batch #448','Executive Report Generation'].map((task,i)=>`
              <div style="display:flex;align-items:center;gap:12px;padding:12px;background:rgba(255,255,255,0.03);border-radius:8px;border:1px solid rgba(255,255,255,0.06);">
                <div style="width:8px;height:8px;border-radius:50%;background:${i<2?'#10B981':'#4F46E5'};flex-shrink:0;${i<2?'':'animation:pulse 1.5s infinite;'}"></div>
                <div style="flex:1;font-size:13px;">${task}</div>
                <span style="font-size:11px;padding:3px 10px;border-radius:20px;background:${i<2?'rgba(16,185,129,0.15)':'rgba(99,102,241,0.15)'};color:${i<2?'#10B981':'#a5b4fc'};">${i<2?'Complete':'Processing'}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><div class="card-title">⚠️ Error Logs</div></div>
        <div class="card-body" style="display:flex;flex-direction:column;gap:12px;">
          <div style="padding:12px;background:rgba(239,68,68,0.08);border-left:3px solid #EF4444;border-radius:6px;">
            <div style="font-size:12px;font-weight:700;color:#EF4444;margin-bottom:4px;">[10:42:15] Timeout ERR 0x992A</div>
            <div style="font-size:11px;color:rgba(255,255,255,0.5);">API Gateway latency exceeded 5000ms. Retried × 3. Resolved automatically.</div>
          </div>
          <div style="padding:12px;background:rgba(245,158,11,0.08);border-left:3px solid #F59E0B;border-radius:6px;">
            <div style="font-size:12px;font-weight:700;color:#F59E0B;margin-bottom:4px;">[09:15:02] Model WARN 0x112B</div>
            <div style="font-size:11px;color:rgba(255,255,255,0.5);">Confidence drop detected in 'Water Supply' categorization (78% → 91%). Re-training triggered.</div>
          </div>
          <div style="padding:12px;background:rgba(99,102,241,0.08);border-left:3px solid #4F46E5;border-radius:6px;">
            <div style="font-size:12px;font-weight:700;color:#a5b4fc;margin-bottom:4px;">[08:30:00] INFO — Daily Model Sync</div>
            <div style="font-size:11px;color:rgba(255,255,255,0.5);">Synchronization with central AI model registry completed. v3.2.1 active.</div>
          </div>
        </div>
      </div>
    </div>

    <div class="card" style="margin-top:24px;">
      <div class="card-header"><div class="card-title">Performance Graph (Last 12 Hours)</div></div>
      <div class="card-body">
        <div style="display:flex;align-items:flex-end;gap:6px;height:160px;padding:0 8px;">
          ${[55,72,60,85,50,92,78,40,68,88,55,73].map((h,i)=>`
            <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;">
              <div style="font-size:9px;color:rgba(255,255,255,0.35);">${h*100}</div>
              <div style="width:100%;background:linear-gradient(to top,#4F46E5,#06B6D4);border-radius:4px 4px 0 0;height:${h}%;transition:height 0.5s ease;" title="${h*100} reqs"></div>
              <div style="font-size:9px;color:rgba(255,255,255,0.35);">${i*2}:00</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  // Animate session count
  let count = 1402;
  const el = document.getElementById('session-count');
  setInterval(()=>{
    if (!document.getElementById('session-count')) return;
    count += Math.floor(Math.random()*5)-2;
    if(el) el.textContent = count.toLocaleString();
  }, 2000);
}

function renderAnalytics(main) {
  main.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Enterprise Analytics</h1>
        <p class="page-subtitle">Comprehensive data intelligence across complaints, departments, and AI performance.</p>
      </div>
      <button class="btn btn-primary" onclick="showToast('Analytics report exported!','success')">Export Analytics</button>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-card-glow" style="background:#4F46E5"></div><div class="kpi-label">Total Complaints (MTD)</div><div class="kpi-value">12,450</div><div class="kpi-change up">↑ 8.4%</div></div>
      <div class="kpi-card"><div class="kpi-card-glow" style="background:#10B981"></div><div class="kpi-label">Resolution Rate</div><div class="kpi-value">76.2%</div><div class="kpi-change up">↑ 2.1%</div></div>
      <div class="kpi-card"><div class="kpi-card-glow" style="background:#06B6D4"></div><div class="kpi-label">Avg Resolution Time</div><div class="kpi-value">14.3d</div><div class="kpi-change up">↓ 3 days faster</div></div>
      <div class="kpi-card"><div class="kpi-card-glow" style="background:#7C3AED"></div><div class="kpi-label">New Citizens</div><div class="kpi-value">3,210</div><div class="kpi-change up">↑ 22%</div></div>
    </div>

    <div style="display:grid;grid-template-columns:3fr 2fr;gap:24px;margin-top:24px;">
      <div class="card">
        <div class="card-header"><div class="card-title">Monthly Complaint Trend</div></div>
        <div class="card-body">
          <div style="display:flex;align-items:flex-end;gap:8px;height:180px;padding-bottom:8px;">
            ${[
              {m:'Jan',v:68},{m:'Feb',v:72},{m:'Mar',v:65},{m:'Apr',v:80},
              {m:'May',v:88},{m:'Jun',v:95},{m:'Jul',v:78},{m:'Aug',v:85},
              {m:'Sep',v:92},{m:'Oct',v:100},{m:'Nov',v:82},{m:'Dec',v:76}
            ].map(d=>`
              <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;">
                <div style="width:100%;background:linear-gradient(to top,rgba(99,102,241,0.8),rgba(6,182,212,0.6));border-radius:4px 4px 0 0;height:${d.v}%;transition:height 0.8s ease;"></div>
                <div style="font-size:10px;color:rgba(255,255,255,0.4);">${d.m}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><div class="card-title">Category Distribution</div></div>
        <div class="card-body" style="display:flex;flex-direction:column;gap:12px;">
          ${[
            {cat:'Infrastructure',pct:35,color:'#4F46E5'},
            {cat:'Electricity',pct:28,color:'#F59E0B'},
            {cat:'Water Supply',pct:20,color:'#06B6D4'},
            {cat:'Sanitation',pct:10,color:'#10B981'},
            {cat:'Healthcare',pct:7,color:'#EF4444'},
          ].map(c=>`
            <div>
              <div style="display:flex;justify-content:space-between;margin-bottom:4px;font-size:12px;">
                <span>${c.cat}</span><span style="font-weight:700;color:${c.color};">${c.pct}%</span>
              </div>
              <div style="background:rgba(255,255,255,0.08);height:8px;border-radius:4px;overflow:hidden;">
                <div style="width:${c.pct}%;background:${c.color};height:100%;border-radius:4px;transition:width 1s ease;"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="card" style="margin-top:24px;">
      <div class="card-header"><div class="card-title">Department Performance Matrix</div></div>
      <div class="card-body" style="padding:0;">
        <table style="width:100%;border-collapse:collapse;">
          <thead><tr style="background:rgba(255,255,255,0.03);">
            ${['Department','Complaints Received','Resolved','Pending','Resolution %','Avg Days'].map(h=>`<th style="padding:12px 16px;text-align:left;font-size:11px;font-weight:700;color:rgba(255,255,255,0.4);letter-spacing:1px;">${h}</th>`).join('')}
          </tr></thead>
          <tbody>
            ${[
              ['Public Works',4210,3350,860,'79.6%',12],['Jal Shakti',2890,2100,790,'72.7%',18],
              ['DISCOM',2100,1760,340,'83.8%',8],['Health Dept',1450,1050,400,'72.4%',21],
              ['Education',980,810,170,'82.7%',14]
            ].map(r=>`
              <tr style="border-top:1px solid rgba(255,255,255,0.05);transition:background 0.2s;" onmouseenter="this.style.background='rgba(255,255,255,0.03)'" onmouseleave="this.style.background='transparent'">
                ${r.map((v,i)=>`<td style="padding:14px 16px;font-size:13px;${i===0?'font-weight:600;':i===4?'color:#10B981;font-weight:700;':''}">${v}</td>`).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderAuditLogs(main) {
  main.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Audit Logs</h1>
        <p class="page-subtitle">Immutable, tamper-proof record of all system and user activities.</p>
      </div>
      <button class="btn btn-primary" onclick="showToast('Audit log CSV downloaded!','success')">Download CSV</button>
    </div>

    <div class="kpi-grid" style="grid-template-columns:repeat(4,1fr);">
      <div class="kpi-card"><div class="kpi-label">Total Log Entries</div><div class="kpi-value">148,922</div></div>
      <div class="kpi-card"><div class="kpi-label">Security Events</div><div class="kpi-value" style="color:#EF4444;">47</div><div class="kpi-change">Last 24 hours</div></div>
      <div class="kpi-card"><div class="kpi-label">Admin Actions</div><div class="kpi-value">312</div></div>
      <div class="kpi-card"><div class="kpi-label">AI Actions</div><div class="kpi-value">9,840</div></div>
    </div>

    <div class="card" style="margin-top:24px;">
      <div class="card-header">
        <div class="card-title">Activity Timeline</div>
        <div style="display:flex;gap:8px;">
          <select style="background:var(--bg-dark);border:1px solid var(--border);color:#fff;padding:8px 12px;border-radius:8px;font-size:12px;">
            <option>All Types</option><option>Admin</option><option>User</option><option>AI</option><option>Security</option>
          </select>
          <div class="topbar-search" style="width:200px;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input type="text" placeholder="Search logs..." style="font-size:12px;">
          </div>
        </div>
      </div>
      <div class="card-body" style="padding:0;">
        <table style="width:100%;border-collapse:collapse;">
          <thead><tr style="background:rgba(255,255,255,0.03);">
            ${['Timestamp','Actor','Role','Action','IP Address','Status'].map(h=>`<th style="padding:12px 16px;text-align:left;font-size:11px;font-weight:700;color:rgba(255,255,255,0.4);letter-spacing:1px;">${h}</th>`).join('')}
          </tr></thead>
          <tbody>
            ${MOCK_AUDIT_LOGS.map(log=>`
              <tr style="border-top:1px solid rgba(255,255,255,0.05);transition:background 0.2s;" onmouseenter="this.style.background='rgba(255,255,255,0.03)'" onmouseleave="this.style.background='transparent'">
                <td style="padding:14px 16px;font-size:12px;color:rgba(255,255,255,0.5);font-family:monospace;">${log.time}</td>
                <td style="padding:14px 16px;font-size:13px;font-weight:600;">${log.user}</td>
                <td style="padding:14px 16px;"><span style="font-size:11px;padding:3px 8px;border-radius:20px;background:rgba(99,102,241,0.15);color:#a5b4fc;">${log.role}</span></td>
                <td style="padding:14px 16px;font-size:13px;max-width:280px;">${log.action}</td>
                <td style="padding:14px 16px;font-size:12px;font-family:monospace;color:rgba(255,255,255,0.5);">${log.ip}</td>
                <td style="padding:14px 16px;">
                  <span style="padding:4px 10px;border-radius:20px;font-size:11px;font-weight:700;background:${log.status==='failed'?'rgba(239,68,68,0.2)':'rgba(16,185,129,0.15)'};color:${log.status==='failed'?'#EF4444':'#10B981'};">${log.status==='failed'?'Failed':'Success'}</span>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderSystemSettings(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">System Settings</h1>
      <p class="page-subtitle">Configure global platform parameters, security policies, and AI thresholds.</p>
    </div>

    <div style="display:grid;grid-template-columns:220px 1fr;gap:24px;">
      <div class="card" style="padding:8px;">
        <div id="settings-nav" style="display:flex;flex-direction:column;gap:4px;">
          ${['General','Security','AI Configuration','Notifications','Theme','Language','Backup'].map((tab,i)=>`
            <div onclick="switchSettingsTab('${tab}')" id="stab-${tab}" class="nav-item ${i===0?'active':''}" style="cursor:pointer;padding:10px 14px;border-radius:8px;font-size:13px;">${tab}</div>
          `).join('')}
        </div>
      </div>

      <div class="card" id="settings-content">
        <div class="card-header">
          <div class="card-title">General Settings</div>
        </div>
        <div class="card-body" style="display:flex;flex-direction:column;gap:20px;">
          <div><label style="display:block;margin-bottom:8px;font-size:13px;color:rgba(255,255,255,0.6);">Platform Name</label>
            <input type="text" value="JanVoice AI Decision Intelligence Platform" style="width:100%;padding:10px 14px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:#fff;border-radius:8px;font-size:13px;box-sizing:border-box;"></div>
          <div><label style="display:block;margin-bottom:8px;font-size:13px;color:rgba(255,255,255,0.6);">Default Language</label>
            <select style="width:100%;padding:10px 14px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:#fff;border-radius:8px;font-size:13px;">
              <option>English (US)</option><option>Hindi</option><option>Bengali</option><option>Tamil</option>
            </select></div>
          <div><label style="display:block;margin-bottom:8px;font-size:13px;color:rgba(255,255,255,0.6);">Session Timeout (minutes)</label>
            <input type="number" value="30" style="width:100%;padding:10px 14px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:#fff;border-radius:8px;font-size:13px;box-sizing:border-box;"></div>
          <div style="display:flex;align-items:center;gap:12px;padding:14px;background:rgba(255,255,255,0.03);border-radius:8px;border:1px solid rgba(255,255,255,0.06);">
            <input type="checkbox" id="particles-toggle" checked style="width:18px;height:18px;accent-color:#4F46E5;">
            <div><label for="particles-toggle" style="font-size:13px;cursor:pointer;">Enable Particle Background Animation</label>
              <div style="font-size:11px;color:rgba(255,255,255,0.4);">Futuristic animated particle canvas in the background</div></div>
          </div>
          <div style="display:flex;gap:12px;">
            <button class="btn btn-primary" onclick="showToast('Settings saved successfully!','success')">Save Changes</button>
            <button class="btn btn-secondary" onclick="showToast('Settings reset to defaults','warning')">Reset to Defaults</button>
          </div>
        </div>
      </div>
    </div>
  `;

  window.switchSettingsTab = (tab) => {
    document.querySelectorAll('[id^=stab-]').forEach(el => el.classList.remove('active'));
    document.getElementById(`stab-${tab}`)?.classList.add('active');
    const content = document.getElementById('settings-content');
    const tabContents = {
      'Security': `<div class="card-header"><div class="card-title">Security Settings</div></div><div class="card-body" style="display:flex;flex-direction:column;gap:16px;">
        <div style="padding:14px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);border-radius:8px;"><div style="font-size:13px;font-weight:600;color:#EF4444;margin-bottom:6px;">⚠️ Security Alert Active</div><div style="font-size:12px;color:rgba(255,255,255,0.5);">1 failed login attempt detected in the last 24 hours from IP 203.0.113.45.</div></div>
        <div><label style="display:block;margin-bottom:8px;font-size:13px;color:rgba(255,255,255,0.6);">Minimum Password Length</label><input type="number" value="12" style="width:100%;padding:10px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:#fff;border-radius:8px;box-sizing:border-box;"></div>
        <div style="display:flex;align-items:center;gap:12px;padding:14px;background:rgba(255,255,255,0.03);border-radius:8px;border:1px solid rgba(255,255,255,0.06);"><input type="checkbox" checked style="width:18px;height:18px;accent-color:#4F46E5;"><label style="font-size:13px;">Enable Two-Factor Authentication (2FA)</label></div>
        <div style="display:flex;align-items:center;gap:12px;padding:14px;background:rgba(255,255,255,0.03);border-radius:8px;border:1px solid rgba(255,255,255,0.06);"><input type="checkbox" checked style="width:18px;height:18px;accent-color:#4F46E5;"><label style="font-size:13px;">Log all admin actions to immutable audit trail</label></div>
        <button class="btn btn-primary" onclick="showToast('Security settings updated!','success')">Save Security Settings</button>
      </div>`,
      'AI Configuration': `<div class="card-header"><div class="card-title">AI Configuration</div></div><div class="card-body" style="display:flex;flex-direction:column;gap:16px;">
        <div><label style="display:block;margin-bottom:8px;font-size:13px;color:rgba(255,255,255,0.6);">AI Confidence Threshold (%)</label><input type="range" min="70" max="99" value="92" oninput="document.getElementById('conf-val').textContent=this.value+'%'" style="width:100%;accent-color:#4F46E5;"><div style="font-size:13px;font-weight:700;color:#a5b4fc;" id="conf-val">92%</div></div>
        <div><label style="display:block;margin-bottom:8px;font-size:13px;color:rgba(255,255,255,0.6);">Model Version</label><select style="width:100%;padding:10px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:#fff;border-radius:8px;"><option>v3.2.1 (Current)</option><option>v3.1.0 (Stable)</option><option>v3.3.0-beta</option></select></div>
        <div style="display:flex;align-items:center;gap:12px;padding:14px;background:rgba(255,255,255,0.03);border-radius:8px;border:1px solid rgba(255,255,255,0.06);"><input type="checkbox" checked style="width:18px;height:18px;accent-color:#4F46E5;"><label style="font-size:13px;">Enable Continuous Learning from resolved complaints</label></div>
        <button class="btn btn-primary" onclick="showToast('AI configuration saved!','success')">Save AI Settings</button>
      </div>`,
      'Notifications': `<div class="card-header"><div class="card-title">Notification Settings</div></div><div class="card-body" style="display:flex;flex-direction:column;gap:12px;">
        ${['Critical Infrastructure Alerts','AI Analysis Completion','New Complaint Escalation','Weekly Performance Reports','Security Events','System Maintenance Windows'].map(n=>`
          <div style="display:flex;align-items:center;justify-content:space-between;padding:14px;background:rgba(255,255,255,0.03);border-radius:8px;border:1px solid rgba(255,255,255,0.06);">
            <span style="font-size:13px;">${n}</span>
            <input type="checkbox" checked style="width:18px;height:18px;accent-color:#4F46E5;">
          </div>
        `).join('')}
        <button class="btn btn-primary" onclick="showToast('Notification preferences saved!','success')" style="margin-top:8px;">Save Preferences</button>
      </div>`,
      'Backup': `<div class="card-header"><div class="card-title">Backup & Restore</div></div><div class="card-body" style="display:flex;flex-direction:column;gap:16px;">
        <div style="padding:16px;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.2);border-radius:8px;"><div style="font-size:13px;font-weight:600;color:#10B981;margin-bottom:4px;">✅ Last Backup: Today 02:00 AM</div><div style="font-size:12px;color:rgba(255,255,255,0.5);">Size: 2.3 GB · Location: AWS S3 (Mumbai Region)</div></div>
        <div><label style="display:block;margin-bottom:8px;font-size:13px;color:rgba(255,255,255,0.6);">Backup Frequency</label><select style="width:100%;padding:10px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:#fff;border-radius:8px;"><option>Daily (2:00 AM)</option><option>Every 12 Hours</option><option>Weekly</option></select></div>
        <div style="display:flex;gap:12px;">
          <button class="btn btn-primary" onclick="showToast('Manual backup initiated!','info')">Run Manual Backup</button>
          <button class="btn btn-secondary" onclick="showToast('Select a backup file to restore','warning')">Restore from Backup</button>
        </div>
      </div>`,
    };
    content.innerHTML = tabContents[tab] || `<div class="card-header"><div class="card-title">${tab} Settings</div></div><div class="card-body"><p style="color:rgba(255,255,255,0.5);">Configure ${tab} preferences here.</p><div style="display:flex;gap:12px;margin-top:20px;"><button class="btn btn-primary" onclick="showToast('${tab} settings saved!','success')">Save Changes</button><button class="btn btn-secondary" onclick="showToast('Reset to defaults','warning')">Reset</button></div></div>`;
  };
}

function renderReportsCenter(main) {
  const reports = [
    { title:'Executive Summary — June 2024', type:'Executive', date:'2024-06-23', size:'4.2 MB', status:'Ready', icon:'📈' },
    { title:'Monthly Complaint Analytics', type:'Monthly', date:'2024-06-20', size:'8.1 MB', status:'Ready', icon:'📊' },
    { title:'Critical Infrastructure Report', type:'AI Report', date:'2024-06-19', size:'2.3 MB', status:'Ready', icon:'🚨' },
    { title:'Department Performance Matrix', type:'Performance', date:'2024-06-18', size:'5.7 MB', status:'Ready', icon:'🏛️' },
    { title:'MP Constituency Health Index', type:'AI Report', date:'2024-06-15', size:'3.4 MB', status:'Ready', icon:'🤖' },
    { title:'Weekly Digest — Week 25', type:'Weekly', date:'2024-06-16', size:'1.2 MB', status:'Ready', icon:'📅' },
  ];

  main.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Reports Center</h1>
        <p class="page-subtitle">Generate, preview, and download AI-curated executive and compliance reports.</p>
      </div>
      <button class="btn btn-primary" onclick="showToast('Generating new report...','info')">Generate New Report</button>
    </div>

    <div class="kpi-grid" style="grid-template-columns:repeat(4,1fr);">
      <div class="kpi-card"><div class="kpi-label">Total Reports</div><div class="kpi-value">142</div></div>
      <div class="kpi-card"><div class="kpi-label">Generated This Month</div><div class="kpi-value">23</div></div>
      <div class="kpi-card"><div class="kpi-label">Total Downloads</div><div class="kpi-value">1,840</div></div>
      <div class="kpi-card"><div class="kpi-label">Pending Generation</div><div class="kpi-value">3</div></div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-top:24px;">
      ${reports.map(r=>`
        <div class="ai-insight-card" style="cursor:default;">
          <div style="font-size:32px;margin-bottom:12px;">${r.icon}</div>
          <div style="font-size:14px;font-weight:700;margin-bottom:6px;line-height:1.4;">${r.title}</div>
          <div style="font-size:11px;color:rgba(255,255,255,0.4);margin-bottom:4px;">${r.type} · ${r.date}</div>
          <div style="font-size:11px;color:rgba(255,255,255,0.4);margin-bottom:16px;">${r.size}</div>
          <div style="display:flex;gap:8px;">
            <button onclick="showToast('Opening preview for: ${r.title}','info')" style="flex:1;padding:8px;background:rgba(99,102,241,0.2);border:1px solid rgba(99,102,241,0.4);color:#a5b4fc;border-radius:8px;cursor:pointer;font-size:12px;">Preview</button>
            <button onclick="showToast('Downloading: ${r.title}','success')" style="flex:1;padding:8px;background:var(--gradient-primary);border:none;color:#fff;border-radius:8px;cursor:pointer;font-size:12px;font-weight:600;">Download</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

// ===== USER MANAGEMENT =====
function renderUserManagement(main) {
  const users = [
    { name:'Toka Nani', email:'tokanani@example.com', role:'Team Lead', status:'Active', joined:'2024-01-15', complaints:12 },
    { name:'Ravi Verma', email:'ravi.v@citizen.gov.in', role:'Citizen', status:'Active', joined:'2024-03-20', complaints:5 },
    { name:'Sunita Mehta', email:'sunita.m@citizen.gov.in', role:'Citizen', status:'Active', joined:'2024-04-10', complaints:8 },
    { name:'Prakash Joshi', email:'prakash.j@citizen.gov.in', role:'Citizen', status:'Inactive', joined:'2024-02-28', complaints:3 },
    { name:'Ananya Gupta', email:'ananya.g@citizen.gov.in', role:'Citizen', status:'Active', joined:'2024-05-05', complaints:2 },
  ];

  main.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">User Management</h1>
        <p class="page-subtitle">Manage citizen and MP accounts across the platform.</p>
      </div>
      <button class="btn btn-primary" onclick="showToast('User invitation sent!','success')">Invite User</button>
    </div>
    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">Total Users</div><div class="kpi-value">24,810</div><div class="kpi-change up">↑ 340 this week</div></div>
      <div class="kpi-card"><div class="kpi-label">Active Today</div><div class="kpi-value">3,420</div></div>
      <div class="kpi-card"><div class="kpi-label">New This Month</div><div class="kpi-value">3,210</div></div>
      <div class="kpi-card"><div class="kpi-label">Inactive Accounts</div><div class="kpi-value" style="color:#F59E0B;">1,240</div></div>
    </div>
    <div class="card" style="margin-top:24px;">
      <div class="card-header">
        <div class="card-title">User Directory</div>
        <div class="topbar-search" style="width:220px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          <input type="text" placeholder="Search users..." style="font-size:13px;">
        </div>
      </div>
      <div class="card-body" style="padding:0;">
        <table style="width:100%;border-collapse:collapse;">
          <thead><tr style="background:rgba(255,255,255,0.03);">
            ${['User','Email','Role','Status','Joined','Complaints','Actions'].map(h=>`<th style="padding:12px 16px;text-align:left;font-size:11px;font-weight:700;color:rgba(255,255,255,0.4);letter-spacing:1px;">${h}</th>`).join('')}
          </tr></thead>
          <tbody>
            ${users.map(u=>`
              <tr style="border-top:1px solid rgba(255,255,255,0.05);transition:background 0.2s;" onmouseenter="this.style.background='rgba(255,255,255,0.03)'" onmouseleave="this.style.background='transparent'">
                <td style="padding:14px 16px;"><div style="display:flex;align-items:center;gap:10px;"><div style="width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#4F46E5,#7C3AED);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;flex-shrink:0;">${u.name.split(' ').map(w=>w[0]).join('')}</div><span style="font-weight:600;font-size:13px;">${u.name}</span></div></td>
                <td style="padding:14px 16px;font-size:12px;color:rgba(255,255,255,0.5);">${u.email}</td>
                <td style="padding:14px 16px;"><span style="font-size:11px;padding:3px 8px;border-radius:20px;background:rgba(99,102,241,0.15);color:#a5b4fc;">${u.role}</span></td>
                <td style="padding:14px 16px;"><span style="font-size:11px;padding:3px 8px;border-radius:20px;background:${u.status==='Active'?'rgba(16,185,129,0.2)':'rgba(255,255,255,0.08)'};color:${u.status==='Active'?'#10B981':'rgba(255,255,255,0.4)'};">${u.status}</span></td>
                <td style="padding:14px 16px;font-size:12px;color:rgba(255,255,255,0.5);">${u.joined}</td>
                <td style="padding:14px 16px;font-size:13px;font-weight:600;">${u.complaints}</td>
                <td style="padding:14px 16px;"><button onclick="showToast('Opening profile for ${u.name}','info')" style="background:rgba(99,102,241,0.2);border:1px solid rgba(99,102,241,0.4);color:#a5b4fc;padding:6px 12px;border-radius:6px;cursor:pointer;font-size:12px;">View</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ===== PROFILE PAGE =====
function renderProfilePage(main) {
  const portal = PORTALS[currentPortal];
  const user = portal.user;
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">My Profile</h1>
      <p class="page-subtitle">Manage your account information, preferences, and security settings.</p>
    </div>

    <div style="display:grid;grid-template-columns:300px 1fr;gap:24px;">
      <!-- Profile Card -->
      <div style="display:flex;flex-direction:column;gap:20px;">
        <div class="card" style="text-align:center;padding:32px 20px;">
          <div style="width:100px;height:100px;border-radius:50%;background:${user.color};display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:800;margin:0 auto 16px;box-shadow:0 0 30px rgba(99,102,241,0.4);">${user.initials}</div>
          <div style="font-size:20px;font-weight:700;margin-bottom:4px;">${user.name}</div>
          <div style="font-size:13px;color:rgba(255,255,255,0.5);margin-bottom:8px;">${user.role}</div>
          <div style="font-size:12px;color:rgba(255,255,255,0.4);">${user.email || 'tokanani@example.com'}</div>
          <button onclick="showToast('Profile photo upload not available in demo','warning')" style="margin-top:20px;width:100%;padding:10px;background:rgba(99,102,241,0.2);border:1px solid rgba(99,102,241,0.4);color:#a5b4fc;border-radius:8px;cursor:pointer;font-size:13px;">Upload Photo</button>
        </div>

        <div class="card">
          <div class="card-header" style="padding:16px 20px;"><div class="card-title" style="font-size:13px;">Achievements</div></div>
          <div class="card-body" style="display:flex;flex-direction:column;gap:10px;">
            ${[
              {icon:'🏆', label:'Top Contributor', desc:'Submitted 10+ issues'},
              {icon:'⚡', label:'Quick Responder', desc:'Responded within 24h'},
              {icon:'🤝', label:'Community Leader', desc:'5 community votes'},
            ].map(a=>`
              <div style="display:flex;align-items:center;gap:10px;padding:10px;background:rgba(255,255,255,0.03);border-radius:8px;">
                <span style="font-size:22px;">${a.icon}</span>
                <div><div style="font-size:12px;font-weight:600;">${a.label}</div><div style="font-size:10px;color:rgba(255,255,255,0.4);">${a.desc}</div></div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Main Details -->
      <div style="display:flex;flex-direction:column;gap:20px;">
        <div class="card">
          <div class="card-header"><div class="card-title">Personal Information</div></div>
          <div class="card-body" style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
            ${[['Full Name', user.name],['Display Name', user.name],['Role', user.role],['Email', user.email||'tokanani@example.com'],['Phone','+91-9876543000'],['Location','New Delhi, India'],['Joined','January 15, 2024'],['Language','English (US)']].map(([label,val])=>`
              <div>
                <label style="display:block;font-size:11px;font-weight:700;color:rgba(255,255,255,0.4);margin-bottom:6px;letter-spacing:1px;">${label.toUpperCase()}</label>
                <input type="text" value="${val}" style="width:100%;padding:10px 14px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:#fff;border-radius:8px;font-size:13px;box-sizing:border-box;transition:border-color 0.2s;" onfocus="this.style.borderColor='rgba(99,102,241,0.6)'" onblur="this.style.borderColor='rgba(255,255,255,0.1)'">
              </div>
            `).join('')}
          </div>
          <div style="padding:0 20px 20px;display:flex;gap:12px;">
            <button class="btn btn-primary" onclick="showToast('Profile updated successfully!','success')">Save Changes</button>
            <button class="btn btn-secondary" onclick="showToast('Changes discarded','warning')">Cancel</button>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title">AI Usage Statistics</div></div>
          <div class="card-body" style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;">
            ${[['AI Reports Viewed','47'],['Searches Made','183'],['Complaints Filed','12']].map(([label,val])=>`
              <div style="text-align:center;padding:20px;background:rgba(99,102,241,0.08);border:1px solid rgba(99,102,241,0.2);border-radius:12px;">
                <div style="font-size:28px;font-weight:800;background:var(--gradient-primary);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">${val}</div>
                <div style="font-size:12px;color:rgba(255,255,255,0.5);margin-top:4px;">${label}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title">Recent Activity</div></div>
          <div class="card-body" style="display:flex;flex-direction:column;gap:12px;">
            ${[
              {icon:'📋', action:'Submitted complaint CMP-2024-005 (Pothole)', time:'2 hours ago'},
              {icon:'🔍', action:'Searched for "water supply issues sector 12"', time:'Yesterday'},
              {icon:'📊', action:'Viewed AI Intelligence Report for CMP-2024-002', time:'Yesterday'},
              {icon:'✅', action:'Confirmed resolution of CMP-2024-001', time:'2 days ago'},
            ].map(a=>`
              <div style="display:flex;align-items:center;gap:12px;padding:12px;background:rgba(255,255,255,0.02);border-radius:8px;border:1px solid rgba(255,255,255,0.05);">
                <span style="font-size:20px;">${a.icon}</span>
                <div style="flex:1;"><div style="font-size:13px;">${a.action}</div><div style="font-size:11px;color:rgba(255,255,255,0.4);margin-top:2px;">${a.time}</div></div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

// ===== CITIZEN — TRACK STATUS =====
function renderTrackStatus(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Track Issue Status</h1>
      <p class="page-subtitle">Real-time tracking for all your submitted issues.</p>
    </div>

    <div class="card" style="margin-bottom:24px;">
      <div class="card-body">
        <div style="display:flex;gap:12px;">
          <div class="topbar-search" style="flex:1;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input type="text" id="track-input" placeholder="Enter Complaint ID (e.g., CMP-2024-002)..." style="font-size:14px;">
          </div>
          <button class="btn btn-primary" onclick="trackComplaint()">Track Now</button>
        </div>
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:16px;" id="tracked-issues">
      ${MOCK_COMPLAINTS.map(c => renderTrackCard(c)).join('')}
    </div>
  `;

  window.trackComplaint = () => {
    const val = document.getElementById('track-input').value.trim();
    const found = MOCK_COMPLAINTS.find(c => c.id.toLowerCase() === val.toLowerCase());
    if (found) {
      showToast(`Found: ${found.title}`, 'success');
      document.getElementById('tracked-issues').innerHTML = renderTrackCard(found);
    } else {
      showToast('Complaint ID not found. Showing all your issues.', 'warning');
      document.getElementById('tracked-issues').innerHTML = MOCK_COMPLAINTS.map(c => renderTrackCard(c)).join('');
    }
  };
}

function renderTrackCard(c) {
  const statusMap = { resolved: { color:'#10B981', label:'Resolved', step:4 }, 'in-progress': { color:'#F59E0B', label:'In Progress', step:3 }, pending: { color:'#4F46E5', label:'Pending', step:2 } };
  const s = statusMap[c.status] || statusMap.pending;
  const steps = ['Submitted','AI Analysis','Assigned','In Progress','Resolved'];
  return `
    <div class="card">
      <div style="padding:20px 24px;border-bottom:1px solid rgba(255,255,255,0.06);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;">
          <div>
            <div style="font-size:16px;font-weight:700;margin-bottom:4px;">${c.title}</div>
            <div style="font-size:12px;color:rgba(255,255,255,0.4);">${c.id} · Filed ${c.date} · Category: ${c.category}</div>
          </div>
          <span style="padding:6px 16px;border-radius:20px;font-size:12px;font-weight:700;background:${s.color}22;color:${s.color};">${s.label}</span>
        </div>
      </div>
      <div style="padding:24px;">
        <div style="display:flex;gap:0;position:relative;">
          ${steps.map((step, i) => `
            <div style="flex:1;text-align:center;position:relative;">
              ${i < steps.length-1 ? `<div style="position:absolute;top:14px;left:50%;right:-50%;height:2px;background:${i < s.step?s.color:'rgba(255,255,255,0.1)'};z-index:0;"></div>` : ''}
              <div style="width:28px;height:28px;border-radius:50%;background:${i < s.step?s.color:'rgba(255,255,255,0.1)'};border:2px solid ${i < s.step?s.color:'rgba(255,255,255,0.2)'};display:flex;align-items:center;justify-content:center;margin:0 auto 8px;position:relative;z-index:1;font-size:12px;font-weight:700;color:${i<s.step?'#fff':'rgba(255,255,255,0.3)'};">${i<s.step?'✓':i+1}</div>
              <div style="font-size:11px;color:${i<s.step?'rgba(255,255,255,0.8)':'rgba(255,255,255,0.3)'};">${step}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// ===== CITIZEN — COMMUNITY =====
function renderCommunityPage(main) {
  const posts = [
    { author:'Ravi V.', initials:'RV', time:'2h ago', content:'The water supply issue in Sector 12 is now under investigation by the Jal Shakti ministry. Kudos to everyone who raised this!', votes:42, comments:8, tag:'Infrastructure' },
    { author:'Sunita M.', initials:'SM', time:'5h ago', content:'Has anyone else noticed the new traffic lights on MG Road? Great improvement since we all reported the signal issues together.', votes:31, comments:5, tag:'Traffic' },
    { author:'Prakash J.', initials:'PJ', time:'1d ago', content:'Our ward\u2019s garbage collection has improved from every 4 days to daily after the joint complaint we filed. Keep up the pressure!', votes:87, comments:21, tag:'Sanitation' },
  ];

  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Community Forum</h1>
      <p class="page-subtitle">Connect with citizens in your constituency. Share updates and organize collective action.</p>
    </div>

    <div style="display:grid;grid-template-columns:2fr 1fr;gap:24px;">
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="card">
          <div class="card-body">
            <textarea placeholder="Share an update with your community..." rows="3" style="width:100%;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:#fff;border-radius:8px;padding:12px;font-size:13px;resize:none;box-sizing:border-box;" onfocus="this.style.borderColor='rgba(99,102,241,0.6)'" onblur="this.style.borderColor='rgba(255,255,255,0.1)'"></textarea>
            <div style="display:flex;justify-content:flex-end;margin-top:10px;">
              <button class="btn btn-primary" onclick="showToast('Post shared with your community!','success')">Post to Community</button>
            </div>
          </div>
        </div>

        ${posts.map(p=>`
          <div class="card" style="cursor:default;">
            <div class="card-body">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">
                <div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#4F46E5,#06B6D4);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;flex-shrink:0;">${p.initials}</div>
                <div><div style="font-size:13px;font-weight:600;">${p.author}</div><div style="font-size:11px;color:rgba(255,255,255,0.4);">${p.time}</div></div>
                <span style="margin-left:auto;font-size:11px;padding:3px 10px;background:rgba(6,182,212,0.15);color:#06B6D4;border-radius:20px;">${p.tag}</span>
              </div>
              <p style="font-size:13px;line-height:1.6;color:rgba(255,255,255,0.8);margin:0 0 16px;">${p.content}</p>
              <div style="display:flex;gap:16px;">
                <button onclick="showToast('Upvoted!','success')" style="background:transparent;border:1px solid rgba(255,255,255,0.1);color:rgba(255,255,255,0.5);padding:6px 14px;border-radius:6px;cursor:pointer;font-size:12px;display:flex;align-items:center;gap:6px;">👍 ${p.votes}</button>
                <button onclick="showToast('Comments not available in demo','info')" style="background:transparent;border:1px solid rgba(255,255,255,0.1);color:rgba(255,255,255,0.5);padding:6px 14px;border-radius:6px;cursor:pointer;font-size:12px;display:flex;align-items:center;gap:6px;">💬 ${p.comments}</button>
                <button onclick="showToast('Link copied!','success')" style="background:transparent;border:1px solid rgba(255,255,255,0.1);color:rgba(255,255,255,0.5);padding:6px 14px;border-radius:6px;cursor:pointer;font-size:12px;">Share</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="card">
          <div class="card-header"><div class="card-title">Trending Issues</div></div>
          <div class="card-body" style="display:flex;flex-direction:column;gap:10px;">
            ${[['🚰','Water Supply in Sector 12','4,521 citizens'],['🛣️','Pothole near Central Bus Stop','2,105 citizens'],['💡','Street Light Coverage','1,840 citizens']].map(([icon,title,count])=>`
              <div style="display:flex;align-items:center;gap:10px;padding:10px;background:rgba(255,255,255,0.03);border-radius:8px;cursor:pointer;transition:background 0.2s;" onmouseenter="this.style.background='rgba(99,102,241,0.08)'" onmouseleave="this.style.background='rgba(255,255,255,0.03)'" onclick="showToast('Viewing: ${title}','info')">
                <span style="font-size:20px;">${icon}</span>
                <div><div style="font-size:12px;font-weight:600;">${title}</div><div style="font-size:11px;color:rgba(255,255,255,0.4);">${count} affected</div></div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

// ===== CITIZEN — NOTIFICATIONS =====
function renderNotificationsPage(main) {
  main.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Notifications</h1>
        <p class="page-subtitle">Stay updated on your complaints, AI alerts, and system announcements.</p>
      </div>
      <button class="btn btn-secondary" onclick="markAllRead()">Mark All as Read</button>
    </div>

    <div class="card">
      <div class="card-body" style="display:flex;flex-direction:column;gap:0;">
        ${MOCK_NOTIFICATIONS.map(n => {
          const typeColors = { critical:'#EF4444', warning:'#F59E0B', success:'#10B981', info:'#06B6D4' };
          return `
            <div style="display:flex;align-items:flex-start;gap:14px;padding:16px;border-bottom:1px solid rgba(255,255,255,0.05);background:${n.read?'transparent':'rgba(99,102,241,0.04)'};transition:background 0.2s;cursor:pointer;" onmouseenter="this.style.background='rgba(255,255,255,0.03)'" onmouseleave="this.style.background='${n.read?'transparent':'rgba(99,102,241,0.04)'}'">
              <div style="font-size:28px;flex-shrink:0;">${n.icon}</div>
              <div style="flex:1;">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:4px;">
                  <span style="font-size:14px;font-weight:${n.read?'500':'700'};">${n.title}</span>
                  ${!n.read?`<span style="width:8px;height:8px;background:#4F46E5;border-radius:50%;flex-shrink:0;margin-top:4px;"></span>`:''}
                </div>
                <p style="font-size:13px;color:rgba(255,255,255,0.6);margin:0 0 6px;line-height:1.5;">${n.message}</p>
                <div style="display:flex;align-items:center;gap:10px;">
                  <span style="font-size:11px;color:rgba(255,255,255,0.35);">${n.time}</span>
                  <span style="font-size:10px;padding:2px 8px;background:rgba(${typeColors[n.type]==='#EF4444'?'239,68,68':'99,102,241'},0.15);color:${typeColors[n.type]||'#a5b4fc'};border-radius:20px;">${n.category}</span>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

// ===== MP PORTAL — SETTINGS & VOICE =====
function renderMPSettingsPage(main) { renderSystemSettings(main); }

function renderVoiceAssistant(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">🎤 AI Voice Assistant</h1>
      <p class="page-subtitle">Query the AI intelligence platform using natural language voice commands.</p>
    </div>

    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:300px;gap:32px;">
      <div id="voice-orb" style="width:140px;height:140px;border-radius:50%;background:linear-gradient(135deg,#4F46E5,#06B6D4);display:flex;align-items:center;justify-content:center;font-size:52px;cursor:pointer;box-shadow:0 0 40px rgba(99,102,241,0.4);transition:all 0.3s;" onclick="toggleVoice()" title="Click to speak">
        🎤
      </div>
      <div id="voice-status" style="font-size:16px;font-weight:600;color:rgba(255,255,255,0.7);">Click the microphone to start speaking</div>
      <div id="voice-text" style="font-size:14px;color:rgba(255,255,255,0.4);max-width:500px;text-align:center;"></div>
    </div>

    <div class="card" style="margin-top:24px;">
      <div class="card-header"><div class="card-title">Try These Commands</div></div>
      <div class="card-body" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        ${['"Show me critical complaints this week"','"What is the constituency health score?"','"How many issues are unresolved in Water Supply?"','"Generate my weekly briefing report"'].map(cmd=>`
          <div onclick="showToast('Voice command: ${cmd}','info')" style="padding:14px;background:rgba(99,102,241,0.08);border:1px solid rgba(99,102,241,0.2);border-radius:10px;font-size:13px;color:#a5b4fc;cursor:pointer;transition:all 0.2s;" onmouseenter="this.style.background='rgba(99,102,241,0.15)'" onmouseleave="this.style.background='rgba(99,102,241,0.08)'">${cmd}</div>
        `).join('')}
      </div>
    </div>
  `;

  let isListening = false;
  window.toggleVoice = () => {
    const orb = document.getElementById('voice-orb');
    const status = document.getElementById('voice-status');
    const text = document.getElementById('voice-text');
    isListening = !isListening;
    if (isListening) {
      orb.style.animation = 'pulseCore 0.8s ease-in-out infinite alternate';
      orb.style.boxShadow = '0 0 60px rgba(6,182,212,0.7)';
      status.textContent = 'Listening… Speak now';
      status.style.color = '#06B6D4';
      setTimeout(() => {
        isListening = false;
        orb.style.animation = '';
        orb.style.boxShadow = '0 0 40px rgba(99,102,241,0.4)';
        status.textContent = 'AI is processing your query…';
        status.style.color = '#F59E0B';
        setTimeout(() => {
          text.textContent = 'Result: "There are 3 critical water supply complaints this week. The highest priority is CMP-2024-002 affecting 4,500 citizens."';
          status.textContent = 'Query complete. Click microphone to ask again.';
          status.style.color = '#10B981';
          showToast('Voice query processed successfully!', 'success');
        }, 1800);
      }, 3000);
    }
  };
}


// ===== CSS ANIMATIONS =====
const extraStyles = document.createElement('style');
extraStyles.textContent = `
@keyframes toastIn { from { transform: translateX(100px); opacity:0; } to { transform: translateX(0); opacity:1; } }
@keyframes toastOut { from { transform: translateX(0); opacity:1; } to { transform: translateX(100px); opacity:0; } }
@keyframes fadeInDown { from { opacity:0; transform:translateY(-12px); } to { opacity:1; transform:translateY(0); } }
@keyframes pulse { 0%,100%{box-shadow:0 0 0 0 rgba(16,185,129,0.5);} 50%{box-shadow:0 0 0 8px rgba(16,185,129,0);} }
`;
document.head.appendChild(extraStyles);

// ===== INIT GLOBAL FEATURES =====
// Use window.onload so dashboard.js has fully executed first
window.addEventListener('load', () => {
  setTimeout(() => {
    initGlobalSearch();
    initNotificationCenter();
  }, 600);
});

