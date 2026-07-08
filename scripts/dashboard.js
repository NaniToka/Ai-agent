
// ===== JanVoice AI Decision Intelligence Platform =====

// ---- State ----
let currentPortal = 'citizen';
let currentPage = 'dashboard';
let sidebarOpen = true;

// ---- Portal Config ----
const PORTALS = {
  citizen: {
    name: 'Citizen Portal',
    user: { name: 'Toka Nani', role: 'Team Lead', initials: 'TN', color: 'linear-gradient(135deg,#4F46E5,#7C3AED)', email: 'tokanani@example.com' },
    nav: [
      { id:'dashboard', label:'Dashboard', icon:'home' },
      { id:'submit', label:'Submit Issue', icon:'plus', badge:'New' },
      { id:'my-issues', label:'My Issues', icon:'list', badge:'5' },
      { id:'ai-reports', label:'AI Reports', icon:'ai', badge:'AI' },
      { id:'track', label:'Track Status', icon:'track' },
      { id:'community', label:'Community', icon:'users' },
      { id:'notifications', label:'Notifications', icon:'bell', badge:'3' },
      { id:'profile', label:'My Profile', icon:'user' },
    ]
  },
  mp: {
    name: 'MP Portal',
    user: { name: 'Toka Nani', role: 'MP, Lucknow East', initials: 'TN', color: 'linear-gradient(135deg,#06B6D4,#0EA5E9)' },
    nav: [
      { id:'live-monitoring', label:'Live Monitoring', icon:'monitor', badge:'LIVE' },
      { id:'daily-briefing', label:'AI Daily Briefing', icon:'briefing', badge:'NEW' },
      { id:'presentation-mode', label:'Executive Presentation', icon:'presentation', badge:'PREMIUM' },
      { id:'report-center', label:'AI Report Center', icon:'report', badge:'NEW' },
      { id:'smart-search', label:'Smart Search', icon:'search', badge:'NEW' },
      { id:'mission-control', label:'AI Mission Control', icon:'mission', badge:'NEW' },
      { id:'national-intelligence', label:'National Intelligence', icon:'national', badge:'PREMIUM' },
      { id:'knowledge-hub', label:'AI Knowledge Hub', icon:'knowledge', badge:'NEW' },
      { id:'voice-assistant', label:'Voice Assistant', icon:'voice', badge:'NEW' },
      { id:'profile', label:'Profile', icon:'user', badge:'NEW' },
      { id:'settings', label:'Settings', icon:'settings' },
    ]
  },
  admin: {
    name: 'Admin Portal',
    user: { name: 'Anita Mehta', role: 'System Administrator', initials: 'AM', color: 'linear-gradient(135deg,#10B981,#059669)' },
    nav: [
      { id:'dashboard', label:'System Overview', icon:'home' },
      { id:'ai-center', label:'AI Intelligence Center', icon:'ai', badge:'NEW' },
      { id:'users', label:'User Management', icon:'users' },
      { id:'mps', label:'MP Management', icon:'building' },
      { id:'ai-monitor', label:'AI Monitor', icon:'ai' },
      { id:'analytics', label:'Analytics', icon:'chart' },
      { id:'audit', label:'Audit Logs', icon:'shield' },
      { id:'settings', label:'System Settings', icon:'settings' },
      { id:'reports', label:'Reports', icon:'report' },
    ]
  }
};

// ---- Icons ----
const ICONS = {
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
  list: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
  track: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>`,
  bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  ai: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>`,
  map: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
  building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>`,
  report: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
};

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const portal = params.get('portal');
  if (portal && PORTALS[portal]) currentPortal = portal;
  
  buildSidebar();
  loadPage('dashboard');
  
  // Check screen width
  if (window.innerWidth < 768) {
    sidebarOpen = false;
    updateSidebarState();
  }

  createParticleBackground();
});

function buildSidebar() {
  const config = PORTALS[currentPortal];
  const nav = document.getElementById('sidebarNav');
  nav.innerHTML = config.nav.map(item => `
    <div class="nav-item ${item.id === currentPage ? 'active' : ''}" onclick="loadPage('${item.id}')" data-page="${item.id}">
      <span class="nav-icon">${ICONS[item.icon] || ICONS.list}</span>
      <span>${item.label}</span>
      ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}
    </div>
  `).join('');
  
  const user = config.user;
  document.getElementById('sidebarAvatar').textContent = user.initials;
  document.getElementById('sidebarAvatar').style.background = user.color;
  document.getElementById('sidebarUserName').textContent = user.name;
  document.getElementById('sidebarUserRole').textContent = user.role;
  document.getElementById('topbarPortal').textContent = config.name;
  document.getElementById('topbarAvatar').textContent = user.initials;
  document.getElementById('topbarAvatar').style.background = user.color;
  document.getElementById('topbarName').textContent = user.name;
  
  // Update portal buttons
  document.querySelectorAll('.portal-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.portal === currentPortal);
  });
}

function switchPortal(portal) {
  currentPortal = portal;
  buildSidebar();
  
  // Filter content based on portal
  const main = document.getElementById('mainContent');
  if (portal === 'admin') {
    main.innerHTML = `<div class="loading-screen"><div class="loading-spinner"></div></div>`;
    setTimeout(() => {
      renderAdminPage('dashboard', main);
    }, 250);
  } else {
    loadPage('dashboard');
  }
}

function loadPage(page) {
  currentPage = page;
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });
  document.getElementById('topbarPage').textContent = 
    PORTALS[currentPortal].nav.find(n => n.id === page)?.label || 'Dashboard';
  
  const main = document.getElementById('mainContent');
  main.innerHTML = `<div class="loading-screen"><div class="loading-spinner"></div></div>`;
  
  setTimeout(() => {
    if (currentPortal === 'citizen') renderCitizenPage(page, main);
    else if (currentPortal === 'mp') renderMPPage(page, main);
    else renderAdminPage(page, main);
  }, 250);
}

function toggleSidebar() {
  sidebarOpen = !sidebarOpen;
  updateSidebarState();
}

function updateSidebarState() {
  const sidebar = document.getElementById('sidebar');
  const topbar = document.querySelector('.topbar');
  const main = document.getElementById('mainContent');
  
  if (window.innerWidth < 768) {
    sidebar.classList.toggle('mobile-open', sidebarOpen);
    sidebar.classList.remove('collapsed');
  } else {
    sidebar.classList.toggle('collapsed', !sidebarOpen);
    topbar.classList.toggle('full-width', !sidebarOpen);
    main.classList.toggle('full-width', !sidebarOpen);
  }
}

function openModal(title, content) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = content;
  document.getElementById('modal').classList.add('open');
  document.getElementById('modalOverlay').classList.add('open');
}
function closeModal() {
  document.getElementById('modal').classList.remove('open');
  document.getElementById('modalOverlay').classList.remove('open');
}


// ===== SAMPLE DATA =====
const ISSUES = [
  { id:'JV-001', title:'Road potholes near Sector 7 market', cat:'Infrastructure', catColor:'#4F46E5', status:'progress', priority:'high', ward:'Ward 7', date:'2 hours ago', votes:142, desc:'Multiple potholes causing accidents on the main road near the market area.' },
  { id:'JV-002', title:'Street light outage — Gandhi Road', cat:'Electricity', catColor:'#F59E0B', status:'pending', priority:'high', ward:'Ward 12', date:'5 hours ago', votes:89, desc:'8 street lights non-functional for past 3 weeks. Safety risk at night.' },
  { id:'JV-003', title:'Water supply disruption — Block C', cat:'Water', catColor:'#06B6D4', status:'resolved', priority:'medium', ward:'Ward 3', date:'1 day ago', votes:67, desc:'Water supply was disrupted for 48 hours. Now resolved.' },
  { id:'JV-004', title:'Open drainage causing health hazard', cat:'Sanitation', catColor:'#10B981', status:'pending', priority:'high', ward:'Ward 9', date:'3 hours ago', votes:203, desc:'Exposed drainage channel near residential area causing mosquito breeding.' },
  { id:'JV-005', title:'School building repair urgent', cat:'Education', catColor:'#EC4899', status:'progress', priority:'medium', ward:'Ward 5', date:'2 days ago', votes:156, desc:'Cracks in school building walls. Needs immediate structural assessment.' },
  { id:'JV-006', title:'Hospital waiting room overcrowding', cat:'Healthcare', catColor:'#EF4444', status:'pending', priority:'high', ward:'Ward 1', date:'6 hours ago', votes:312, desc:'Community health centre has severe overcrowding. More staff needed.' },
];

const ACTIVITIES = [
  { color:'#4F46E5', text:'<strong>JV-001</strong> Infrastructure issue assigned to PWD Department', time:'2 min ago' },
  { color:'#10B981', text:'<strong>JV-003</strong> Water supply issue marked as <strong>Resolved</strong>', time:'1 hour ago' },
  { color:'#F59E0B', text:'<strong>89 citizens</strong> voted on Street Light issue in Ward 12', time:'3 hours ago' },
  { color:'#06B6D4', text:'AI Engine processed <strong>47 new issues</strong> and auto-categorized them', time:'5 hours ago' },
  { color:'#EC4899', text:'MP Rajesh Kumar responded to <strong>School Building</strong> issue', time:'8 hours ago' },
];

function statusBadge(s) {
  const map = { pending:'badge-pending', progress:'badge-progress', resolved:'badge-resolved', critical:'badge-critical' };
  const labels = { pending:'Pending', progress:'In Progress', resolved:'Resolved', critical:'Critical' };
  return `<span class="badge ${map[s]||'badge-pending'}"><span class="badge-dot"></span>${labels[s]||s}</span>`;
}

function priorityBadge(p) {
  const colors = { high:'#EF4444', medium:'#F59E0B', low:'#10B981' };
  return `<span style="color:${colors[p]||'#94A3B8'};font-weight:700;font-size:12px;">&#9679; ${p.charAt(0).toUpperCase()+p.slice(1)}</span>`;
}

function barChart(data, colors) {
  const max = Math.max(...data.map(d => d.val));
  return `<div class="bar-chart">${data.map((d,i) => `
    <div class="bar-group">
      <div class="bar-fill" style="height:${(d.val/max)*140}px;background:${colors[i%colors.length]}"></div>
      <div class="bar-label">${d.label}</div>
    </div>`).join('')}
  </div>`;
}

function donutChart(segments, total, centerLabel) {
  const size = 120; const r = 45; const cx = 60; const cy = 60;
  const circumference = 2 * Math.PI * r;
  let offset = 0;
  const paths = segments.map(seg => {
    const len = (seg.val / total) * circumference;
    const path = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${seg.color}" stroke-width="10" stroke-dasharray="${len} ${circumference}" stroke-dashoffset="${-offset}" stroke-linecap="round" style="transition:stroke-dashoffset 1s ease"/>`;
    offset += len;
    return path;
  });
  return `<div class="donut-wrap">
    <div class="donut-svg-wrap" style="width:${size}px;height:${size}px">
      <svg width="${size}" height="${size}" viewBox="0 0 120 120" style="transform:rotate(-90deg)">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="10"/>
        ${paths.join('')}
      </svg>
      <div class="donut-center">
        <span class="donut-center-value">${total}</span>
        <span class="donut-center-label">${centerLabel}</span>
      </div>
    </div>
    <div class="donut-legend">${segments.map(s => `
      <div class="legend-item">
        <span class="legend-dot" style="background:${s.color}"></span>
        <span>${s.label}</span>
        <span class="legend-val">${s.val}</span>
      </div>`).join('')}
    </div>
  </div>`;
}

function activityFeed(items) {
  return `<div class="activity-feed">${items.map(a => `
    <div class="activity-item">
      <div class="activity-dot-wrap">
        <div class="activity-dot" style="background:${a.color}"></div>
        <div class="activity-line"></div>
      </div>
      <div class="activity-content">
        <div class="activity-text">${a.text}</div>
        <div class="activity-time">${a.time}</div>
      </div>
    </div>`).join('')}
  </div>`;
}

// ===== AI INTELLIGENCE DATA =====

const AI_INSIGHTS = {
  mostCriticalIssue: {
    title: 'Road Infrastructure Crisis',
    value: '47 High-Priority Issues',
    trend: '+12% this week',
    severity: 'critical',
    location: 'Ward 7, 12, 15',
    description: 'Multiple road sections require immediate attention due to safety risks'
  },
  fastestGrowingProblem: {
    title: 'Water Supply Disruptions',
    value: '+34% Increase',
    trend: 'Rapidly escalating',
    severity: 'high',
    location: 'Blocks A, C, E',
    description: 'Water supply complaints have surged in the past 7 days'
  },
  highestImpactComplaint: {
    title: 'Hospital Overcrowding',
    value: '312 Affected Citizens',
    trend: 'High community impact',
    severity: 'high',
    location: 'Ward 1',
    description: 'Community health centre severely overcrowded affecting thousands'
  },
  mostCommonCategory: {
    title: 'Infrastructure Issues',
    value: '42% of Total',
    trend: 'Dominant category',
    severity: 'medium',
    location: 'Constituency-wide',
    description: 'Infrastructure remains the most reported issue category'
  },
  areaRequiringAttention: {
    title: 'Sector 7 Market Area',
    value: '23 Pending Issues',
    trend: 'Needs immediate action',
    severity: 'high',
    location: 'Sector 7',
    description: 'Commercial hub with multiple unresolved issues'
  },
  citizenSatisfaction: {
    title: 'Current Satisfaction Level',
    value: '78%',
    trend: '+5% from last month',
    severity: 'positive',
    location: 'Overall',
    description: 'Citizen satisfaction improving due to faster resolutions'
  },
  developmentTrend: {
    title: 'Development Progress',
    value: 'Positive Trajectory',
    trend: 'Steady improvement',
    severity: 'positive',
    location: 'Constituency-wide',
    description: 'Overall development indicators showing positive momentum'
  },
  emergencyRiskLevel: {
    title: 'Current Emergency Risk',
    value: 'Moderate',
    trend: 'Stable',
    severity: 'medium',
    location: 'Multiple wards',
    description: 'No critical emergencies, but 3 high-priority issues need attention'
  }
};

const CONSTITUENCY_HEALTH_SCORE = {
  overall: 78,
  infrastructure: 72,
  healthcare: 85,
  education: 88,
  sanitation: 76,
  publicSafety: 82,
  waterSupply: 70,
  electricity: 90
};

const AI_RECOMMENDATIONS = [
  {
    id: 'REC-001',
    title: 'Immediate Road Repair in Sector 7',
    why: '47 high-priority road issues reported in this area with increasing accident risk',
    expectedImpact: 'Reduce accidents by 40%, improve commute for 15,000 citizens',
    priority: 'critical',
    confidence: 94,
    executionOrder: 1,
    suggestedDepartment: 'Public Works Department',
    estimatedCost: '₹2.5 Cr',
    timeline: '2-3 weeks'
  },
  {
    id: 'REC-002',
    title: 'Deploy Additional Medical Staff at Community Health Centre',
    why: 'Hospital overcrowding affecting 312 citizens with wait times exceeding 4 hours',
    expectedImpact: 'Reduce wait times by 60%, improve healthcare access for 50,000 citizens',
    priority: 'high',
    confidence: 89,
    executionOrder: 2,
    suggestedDepartment: 'Health Department',
    estimatedCost: '₹45 Lakhs/month',
    timeline: '1-2 weeks'
  },
  {
    id: 'REC-003',
    title: 'Water Supply Infrastructure Upgrade in Block C',
    why: '34% increase in water complaints indicating aging infrastructure failure',
    expectedImpact: 'Restore reliable water supply for 8,000 residents, reduce complaints by 80%',
    priority: 'high',
    confidence: 87,
    executionOrder: 3,
    suggestedDepartment: 'Water Supply Department',
    estimatedCost: '₹1.8 Cr',
    timeline: '4-6 weeks'
  },
  {
    id: 'REC-004',
    title: 'Street Light Installation in Dark Spots',
    why: '8 street light outages reported creating safety hazards at night',
    expectedImpact: 'Improve night safety, reduce crime risk in affected areas',
    priority: 'medium',
    confidence: 92,
    executionOrder: 4,
    suggestedDepartment: 'Electricity Department',
    estimatedCost: '₹12 Lakhs',
    timeline: '1 week'
  },
  {
    id: 'REC-005',
    title: 'School Building Structural Assessment',
    why: 'Cracks detected in school building walls requiring immediate evaluation',
    expectedImpact: 'Ensure student safety, prevent potential structural failure',
    priority: 'high',
    confidence: 95,
    executionOrder: 2,
    suggestedDepartment: 'Education Department',
    estimatedCost: '₹5 Lakhs',
    timeline: '3-5 days'
  }
];

const TODAY_AI_INSIGHTS = [
  {
    type: 'trend',
    icon: '📈',
    title: 'Increasing Complaint Trend',
    insight: 'Road-related complaints have increased by 23% in the last 48 hours, primarily concentrated in Ward 7 and Ward 12. This pattern suggests accelerated infrastructure degradation requiring immediate attention.',
    action: 'Schedule emergency inspection of affected roads'
  },
  {
    type: 'pattern',
    icon: '🔄',
    title: 'Recurring Issue Detected',
    insight: 'Water supply disruptions in Block C show a recurring pattern every 14 days, indicating possible pump or pipeline scheduling issues rather than random failures.',
    action: 'Review maintenance schedules and pump operations'
  },
  {
    type: 'location',
    icon: '📍',
    title: 'Frequently Affected Location',
    insight: 'Sector 7 Market area has generated 23 complaints in the past week, making it the most problematic location. Issues range from sanitation to infrastructure to lighting.',
    action: 'Deploy multi-department task force to Sector 7'
  },
  {
    type: 'recommendation',
    icon: '🎯',
    title: 'Administrative Priority',
    insight: 'Based on AI analysis, the Hospital Overcrowding issue in Ward 1 deserves immediate administrative attention due to its high community impact score of 312 affected citizens.',
    action: 'Prioritize health department resource allocation'
  },
  {
    type: 'opportunity',
    icon: '💡',
    title: 'Improvement Opportunity',
    insight: 'Citizen satisfaction in Ward 3 has improved by 15% after the recent water supply resolution. This successful intervention model can be replicated in other wards.',
    action: 'Document and share best practices across wards'
  }
];

const AI_INTELLIGENCE_CENTER_DATA = {
  overallStatus: {
    status: 'Active',
    uptime: '99.8%',
    lastUpdate: '2 minutes ago',
    modelVersion: 'v3.2.1',
    processingSpeed: '1,247 issues/hour'
  },
  learningProgress: {
    totalProcessed: 12847,
    accuracyRate: 98.7,
    categoriesLearned: 47,
    patternsDetected: 234,
    confidenceScore: 94.2
  },
  analysisStats: {
    todayProcessed: 347,
    pendingAnalysis: 23,
    averageProcessingTime: '0.8 seconds',
    autoCategorized: 98.2,
    humanReviewRequired: 1.8
  },
  complaintIntelligence: {
    totalComplaints: 12847,
    resolved: 8947,
    inProgress: 2847,
    pending: 1053,
    avgResolutionTime: '47 hours',
    satisfactionRate: 78
  },
  trendIntelligence: {
    risingTrends: ['Road Infrastructure', 'Water Supply'],
    decliningTrends: ['Electricity', 'Sanitation'],
    seasonalPatterns: 12,
    anomalyDetected: true,
    predictedVolume: '+15% next week'
  },
  riskIntelligence: {
    criticalIssues: 23,
    highPriority: 147,
    mediumPriority: 423,
    lowPriority: 892,
    emergencyRisk: 'moderate',
    riskTrend: 'stable'
  },
  developmentIntelligence: {
    overallScore: 78,
    infrastructureScore: 72,
    healthcareScore: 85,
    educationScore: 88,
    sanitationScore: 76,
    publicSafetyScore: 82,
    developmentTrend: 'positive',
    projectedGrowth: '+8% this quarter'
  }
};

function generateAIReport(issue) {
  const categories = {
    'Infrastructure': { subcategory: 'Road Maintenance', department: 'Public Works Department' },
    'Electricity': { subcategory: 'Street Lighting', department: 'Electricity Department' },
    'Water': { subcategory: 'Supply Distribution', department: 'Water Supply Department' },
    'Sanitation': { subcategory: 'Drainage Management', department: 'Sanitation Department' },
    'Education': { subcategory: 'School Infrastructure', department: 'Education Department' },
    'Healthcare': { subcategory: 'Healthcare Facilities', department: 'Health Department' }
  };

  const catInfo = categories[issue.cat] || { subcategory: 'General', department: 'General Administration' };
  const severity = issue.priority === 'high' ? 'Critical' : issue.priority === 'medium' ? 'Moderate' : 'Low';
  const priorityScore = issue.priority === 'high' ? 85 + Math.floor(Math.random() * 15) : issue.priority === 'medium' ? 55 + Math.floor(Math.random() * 20) : 30 + Math.floor(Math.random() * 20);
  const citizensAffected = issue.votes * (50 + Math.floor(Math.random() * 100));

  return {
    executiveSummary: `This ${issue.cat.toLowerCase()} issue in ${issue.ward} requires immediate attention. ${issue.desc} The issue has garnered significant community attention with ${issue.votes} citizen votes, indicating widespread impact.`,
    problemCategory: issue.cat,
    subcategory: catInfo.subcategory,
    severityLevel: severity,
    priorityScore: priorityScore,
    aiConfidenceScore: 92 + Math.floor(Math.random() * 7),
    estimatedCitizensAffected: citizensAffected,
    shortTermImpact: severity === 'Critical' ? 'Immediate safety risk and daily inconvenience for residents' : 'Moderate disruption to daily activities',
    longTermImpact: severity === 'Critical' ? 'Potential for accidents, economic loss, and declining citizen trust' : 'Gradual deterioration of quality of life',
    rootCauseAnalysis: `Primary cause identified as ${catInfo.subcategory.toLowerCase()} infrastructure degradation. Contributing factors include delayed maintenance, weather exposure, and increased usage patterns.`,
    suggestedGovernmentDepartment: catInfo.department,
    recommendedImmediateActions: [
      'Deploy inspection team within 24 hours',
      'Implement temporary safety measures',
      'Allocate emergency repair funds',
      'Notify affected residents'
    ],
    longTermDevelopmentPlan: [
      'Comprehensive infrastructure assessment',
      'Preventive maintenance schedule implementation',
      'Budget allocation for permanent solutions',
      'Community monitoring system establishment'
    ],
    expectedBenefitsAfterResolution: [
      `Improved safety for ${citizensAffected} citizens`,
      'Enhanced quality of life',
      'Increased citizen satisfaction',
      'Reduced future maintenance costs'
    ],
    estimatedResolutionTimeline: severity === 'Critical' ? '7-14 days' : '14-30 days',
    aiGeneratedActionPlan: {
      phase1: { title: 'Immediate Response (Days 1-3)', actions: ['Site inspection', 'Safety assessment', 'Resource mobilization'] },
      phase2: { title: 'Intervention (Days 4-10)', actions: ['Repair execution', 'Progress monitoring', 'Community updates'] },
      phase3: { title: 'Resolution (Days 11-14)', actions: ['Quality verification', 'Final inspection', 'Closure documentation'] }
    }
  };
}

function renderCircularProgress(score, size = 120, strokeWidth = 8) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? '#10B981' : score >= 60 ? '#06B6D4' : score >= 40 ? '#F59E0B' : '#EF4444';
  
  return `
    <div class="circular-progress" style="width:${size}px;height:${size}px;">
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <circle cx="${size/2}" cy="${size/2}" r="${radius}" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="${strokeWidth}"/>
        <circle cx="${size/2}" cy="${size/2}" r="${radius}" fill="none" stroke="${color}" stroke-width="${strokeWidth}" 
                stroke-dasharray="${circumference}" stroke-dashoffset="${offset}" stroke-linecap="round"
                style="transform:rotate(-90deg);transform-origin:center;transition:stroke-dashoffset 1s ease-in-out;"/>
      </svg>
      <div class="progress-value">${score}</div>
      <div class="progress-label">Score</div>
    </div>
  `;
}

function renderAIInsightCard(insight, key) {
  const severityColors = {
    critical: '#EF4444',
    high: '#F59E0B',
    medium: '#06B6D4',
    low: '#10B981',
    positive: '#10B981'
  };
  
  return `
    <div class="ai-insight-card" data-insight="${key}">
      <div class="aic-header">
        <div class="aic-icon" style="background:${severityColors[insight.severity]}20;color:${severityColors[insight.severity]}">
          ${insight.severity === 'critical' ? '⚠' : insight.severity === 'high' ? '🔥' : insight.severity === 'positive' ? '✓' : '📊'}
        </div>
        <div class="aic-title">${insight.title}</div>
      </div>
      <div class="aic-value">${insight.value}</div>
      <div class="aic-trend">${insight.trend}</div>
      <div class="aic-location">📍 ${insight.location}</div>
      <div class="aic-description">${insight.description}</div>
      <div class="aic-severity" style="color:${severityColors[insight.severity]}">
        Severity: ${insight.severity.toUpperCase()}
      </div>
    </div>
  `;
}

function renderAIRecommendationCard(rec, index) {
  const priorityColors = {
    critical: 'linear-gradient(135deg,#EF4444,#DC2626)',
    high: 'linear-gradient(135deg,#F59E0B,#D97706)',
    medium: 'linear-gradient(135deg,#06B6D4,#0891B2)'
  };
  
  return `
    <div class="ai-recommendation-card" data-rec="${rec.id}">
      <div class="arc-header" onclick="toggleRecommendation('${rec.id}')">
        <div class="arc-order">${rec.executionOrder}</div>
        <div class="arc-title">${rec.title}</div>
        <div class="arc-priority" style="background:${priorityColors[rec.priority]}">${rec.priority.toUpperCase()}</div>
        <div class="arc-confidence">${rec.confidence}% confidence</div>
        <div class="arc-toggle">▼</div>
      </div>
      <div class="arc-body" id="arc-body-${rec.id}">
        <div class="arc-section">
          <div class="arc-section-label">Why Recommended</div>
          <div class="arc-section-content">${rec.why}</div>
        </div>
        <div class="arc-section">
          <div class="arc-section-label">Expected Impact</div>
          <div class="arc-section-content">${rec.expectedImpact}</div>
        </div>
        <div class="arc-grid">
          <div class="arc-grid-item">
            <div class="arc-grid-label">Department</div>
            <div class="arc-grid-value">${rec.suggestedDepartment}</div>
          </div>
          <div class="arc-grid-item">
            <div class="arc-grid-label">Estimated Cost</div>
            <div class="arc-grid-value">${rec.estimatedCost}</div>
          </div>
          <div class="arc-grid-item">
            <div class="arc-grid-label">Timeline</div>
            <div class="arc-grid-value">${rec.timeline}</div>
          </div>
          <div class="arc-grid-item">
            <div class="arc-grid-label">Priority</div>
            <div class="arc-grid-value" style="color:${priorityColors[rec.priority]}">${rec.priority.toUpperCase()}</div>
          </div>
        </div>
        <div class="arc-actions">
          <button class="btn btn-primary btn-sm" onclick="approveRecommendation('${rec.id}')">Approve</button>
          <button class="btn btn-secondary btn-sm" onclick="deferRecommendation('${rec.id}')">Defer</button>
          <button class="btn btn-secondary btn-sm" onclick="escalateRecommendation('${rec.id}')">Escalate</button>
        </div>
      </div>
    </div>
  `;
}

function renderTodayInsight(insight, index) {
  const typeColors = {
    trend: '#4F46E5',
    pattern: '#7C3AED',
    location: '#06B6D4',
    recommendation: '#F59E0B',
    opportunity: '#10B981'
  };
  
  return `
    <div class="today-insight-card" style="border-left:3px solid ${typeColors[insight.type]}">
      <div class="tic-header">
        <div class="tic-icon">${insight.icon}</div>
        <div class="tic-title">${insight.title}</div>
        <div class="tic-type" style="color:${typeColors[insight.type]}">${insight.type.toUpperCase()}</div>
      </div>
      <div class="tic-content">${insight.insight}</div>
      <div class="tic-action">
        <span class="tic-action-label">Suggested Action:</span>
        <span class="tic-action-text">${insight.action}</span>
      </div>
    </div>
  `;
}

function renderAITimeline(issue) {
  const timeline = [
    { stage: 'Submission', time: issue.date, status: 'completed', icon: '📝' },
    { stage: 'AI Analysis', time: '5 min after submission', status: 'completed', icon: '🤖' },
    { stage: 'Classification', time: '10 min after submission', status: 'completed', icon: '🏷️' },
    { stage: 'Department Routing', time: '15 min after submission', status: 'completed', icon: '📤' },
    { stage: 'MP Review', time: 'Pending', status: issue.status === 'resolved' ? 'completed' : issue.status === 'progress' ? 'in-progress' : 'pending', icon: '👤' },
    { stage: 'Action Initiated', time: 'Pending', status: issue.status === 'resolved' ? 'completed' : issue.status === 'progress' ? 'in-progress' : 'pending', icon: '⚡' },
    { stage: 'Resolution', time: 'Pending', status: issue.status === 'resolved' ? 'completed' : 'pending', icon: '✅' }
  ];
  
  return `
    <div class="ai-timeline">
      ${timeline.map((item, i) => `
        <div class="timeline-item ${item.status}">
          <div class="timeline-marker">
            <div class="timeline-icon">${item.icon}</div>
            ${i < timeline.length - 1 ? '<div class="timeline-line"></div>' : ''}
          </div>
          <div class="timeline-content">
            <div class="timeline-stage">${item.stage}</div>
            <div class="timeline-time">${item.time}</div>
            <div class="timeline-status">${item.status === 'completed' ? '✓ Completed' : item.status === 'in-progress' ? '⟳ In Progress' : '○ Pending'}</div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function toggleRecommendation(id) {
  const body = document.getElementById(`arc-body-${id}`);
  const card = document.querySelector(`[data-rec="${id}"]`);
  const toggle = document.querySelector(`[data-rec="${id}"] .arc-toggle`);
  
  if (body.style.display === 'block') {
    body.style.display = 'none';
    toggle.textContent = '▼';
    card.classList.remove('expanded');
  } else {
    body.style.display = 'block';
    toggle.textContent = '▲';
    card.classList.add('expanded');
  }
}

function approveRecommendation(id) {
  alert(`Recommendation ${id} approved for execution`);
}

function deferRecommendation(id) {
  alert(`Recommendation ${id} deferred for later review`);
}

function escalateRecommendation(id) {
  alert(`Recommendation ${id} escalated to higher authority`);
}

// ===== EXECUTIVE COMMAND CENTER DATA =====

const COMMAND_CENTER_DATA = {
  todaySituation: {
    overallHealth: 82,
    criticalIssues: 23,
    resolvedToday: 47,
    citizenSatisfaction: 78,
    aiConfidence: 94,
    summary: "Constituency showing positive development momentum with 82% overall health score. 23 critical issues require immediate attention, but resolution rate improved by 12% this week."
  },
  aiExecutiveBrief: {
    priorityAlerts: [
      { title: "Road Infrastructure Crisis in Sector 7", severity: "critical", impact: "47 high-priority complaints", time: "Immediate" },
      { title: "Healthcare Capacity Strain in Ward 1", severity: "high", impact: "312 citizens affected", time: "Within 48 hours" },
      { title: "Water Supply Pattern in Block C", severity: "medium", impact: "8,000 residents", time: "Within 7 days" }
    ],
    opportunities: [
      { title: "Ward 3 Success Model", description: "23% improvement in complaint reduction - can be replicated", potential: "High" },
      { title: "Public Works Efficiency", description: "38-hour average resolution time - best performing department", potential: "Medium" }
    ],
    recommendations: [
      { priority: 1, action: "Deploy emergency road repair team to Sector 7", expectedImpact: "Reduce accident risk by 40%", timeline: "24-48 hours" },
      { priority: 2, action: "Allocate additional medical staff to Ward 1", expectedImpact: "Resolve overcrowding for 312 citizens", timeline: "48-72 hours" },
      { priority: 3, action: "Schedule preventive maintenance for Block C water pumps", expectedImpact: "Prevent recurring disruptions", timeline: "7-10 days" }
    ]
  },
  focusAreas: [
    { id: 1, title: "Sector 7 Road Crisis", category: "Infrastructure", urgency: "critical", affected: "47 complaints", trend: "increasing", aiScore: 92 },
    { id: 2, title: "Ward 1 Healthcare Overcrowding", category: "Healthcare", urgency: "high", affected: "312 citizens", trend: "stable", aiScore: 87 },
    { id: 3, title: "Block C Water Supply Pattern", category: "Water", urgency: "medium", affected: "8,000 residents", trend: "recurring", aiScore: 78 }
  ],
  didYouKnow: [
    { fact: "Your constituency's citizen satisfaction has improved by 12% in the last 30 days, ranking in the top 15% nationwide." },
    { fact: "AI has successfully predicted 87% of infrastructure issues before they became critical, saving an estimated ₹2.4 crores in emergency repairs." },
    { fact: "Ward 3's successful water supply resolution model has been adopted by 4 neighboring constituencies." },
    { fact: "Average resolution time has decreased from 52 hours to 42 hours, a 19% improvement over the last quarter." }
  ],
  quickActions: [
    { id: 1, icon: "📝", label: "Submit New Issue", action: "openSubmitModal" },
    { id: 2, icon: "📊", label: "View Analytics", action: "loadPage('ai-analytics')" },
    { id: 3, icon: "🧠", label: "AI Briefing", action: "loadPage('executive-briefing')" },
    { id: 4, icon: "🗺️", label: "Constituency Map", action: "loadPage('constituency')" },
    { id: 5, icon: "📋", label: "Priority Inbox", action: "loadPage('ai-inbox')" },
    { id: 6, icon: "⚙️", label: "Settings", action: "loadPage('settings')" }
  ],
  recentActivity: [
    { time: "2 min ago", type: "complaint", message: "New road issue reported in Sector 7", user: "Citizen" },
    { time: "5 min ago", type: "resolution", message: "Water supply issue resolved in Block C", user: "System" },
    { time: "8 min ago", type: "insight", message: "AI detected pattern in healthcare complaints", user: "AI Engine" },
    { time: "12 min ago", type: "engagement", message: "Citizen voted on infrastructure issue", user: "Citizen" },
    { time: "15 min ago", type: "alert", message: "Early warning triggered for Sector 7", user: "AI System" }
  ],
  upcomingRisks: [
    { risk: "Monsoon season approaching", probability: 85, timeframe: "2-3 weeks", category: "Infrastructure", mitigation: "Pre-position emergency repair teams" },
    { risk: "Healthcare demand surge", probability: 72, timeframe: "1-2 weeks", category: "Healthcare", mitigation: "Increase temporary medical staff" },
    { risk: "Water infrastructure stress", probability: 68, timeframe: "3-4 weeks", category: "Water", mitigation: "Schedule preventive maintenance" }
  ],
  aiPerformance: {
    accuracy: 94.2,
    predictions: 87,
    patternsDetected: 156,
    confidenceScore: 92,
    learningProgress: 78,
    uptime: 99.8
  }
};

const PROFILE_DATA = {
  user: {
    name: "Rajesh Kumar",
    role: "MP, Lucknow East",
    avatar: "RK",
    color: "linear-gradient(135deg,#06B6D4,#0EA5E9)",
    joinedDate: "January 2024",
    constituency: "Lucknow East",
    term: "2024-2029"
  },
  statistics: {
    issuesSubmitted: 2347,
    issuesResolved: 2101,
    citizenEngagement: 89,
    aiAccuracy: 94,
    responseRate: 92,
    satisfactionScore: 82
  },
  achievements: [
    { title: "Rising Star", description: "Achieved 90%+ citizen satisfaction for 3 consecutive months", icon: "⭐", date: "June 2024" },
    { title: "AI Pioneer", description: "Among first 10 MPs to adopt AI-powered governance", icon: "🧠", date: "March 2024" },
    { title: "Efficiency Expert", description: "Reduced average resolution time by 30%", icon: "⚡", date: "May 2024" }
  ],
  recentActivities: [
    { date: "Today", activity: "Reviewed 23 critical issues", type: "review" },
    { date: "Yesterday", activity: "Approved 15 AI recommendations", type: "approval" },
    { date: "2 days ago", activity: "Constituency visit to Ward 7", type: "visit" },
    { date: "3 days ago", activity: "Participated in AI briefing session", type: "meeting" }
  ],
  aiRecommendations: [
    { title: "Increase constituency visits", description: "AI suggests increasing physical visits to high-complaint areas by 25%", priority: "high" },
    { title: "Leverage success models", description: "Consider replicating Ward 3's water supply model across other wards", priority: "medium" },
    { title: "Focus on preventive maintenance", description: "Shift from reactive to proactive infrastructure management", priority: "high" }
  ]
};

const SETTINGS_DATA = {
  appearance: {
    theme: "dark",
    accentColor: "#4F46E5",
    fontSize: "medium",
    density: "comfortable"
  },
  notifications: {
    email: true,
    push: true,
    sms: false,
    frequency: "daily",
    categories: ["critical", "high", "medium"]
  },
  accessibility: {
    highContrast: false,
    reducedMotion: false,
    screenReader: false,
    fontSize: "medium"
  },
  ai: {
    proactiveSuggestions: true,
    voiceAssistant: false,
    autoAnalysis: true,
    confidenceThreshold: 75
  },
  language: "en",
  timezone: "Asia/Kolkata",
  dateFormat: "DD/MM/YYYY"
};

function renderExecutiveCommandCenter(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Executive Command Center</h1>
      <p class="page-subtitle">AI-powered governance intelligence for real-time decision-making</p>
    </div>

    <!-- Today's Situation -->
    <div class="command-section">
      <div class="section-header">
        <h2 class="section-title">📊 Today's Situation</h2>
      </div>
      <div class="situation-overview">
        <div class="so-main">
          ${renderCircularProgress(COMMAND_CENTER_DATA.todaySituation.overallHealth, 120, 10)}
          <div class="so-label">Overall Health</div>
        </div>
        <div class="so-metrics">
          <div class="so-metric">
            <span class="som-label">Critical Issues</span>
            <span class="som-value critical">${COMMAND_CENTER_DATA.todaySituation.criticalIssues}</span>
          </div>
          <div class="so-metric">
            <span class="som-label">Resolved Today</span>
            <span class="som-value success">${COMMAND_CENTER_DATA.todaySituation.resolvedToday}</span>
          </div>
          <div class="so-metric">
            <span class="som-label">Citizen Satisfaction</span>
            <span class="som-value">${COMMAND_CENTER_DATA.todaySituation.citizenSatisfaction}%</span>
          </div>
          <div class="so-metric">
            <span class="som-label">AI Confidence</span>
            <span class="som-value ai">${COMMAND_CENTER_DATA.todaySituation.aiConfidence}%</span>
          </div>
        </div>
      </div>
      <div class="situation-summary">
        ${COMMAND_CENTER_DATA.todaySituation.summary}
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="quick-actions-section">
      <div class="section-header">
        <h2 class="section-title">⚡ Quick Actions</h2>
      </div>
      <div class="quick-actions-grid">
        ${COMMAND_CENTER_DATA.quickActions.map(qa => `
          <button class="quick-action-btn" onclick="${qa.action}">
            <span class="qab-icon">${qa.icon}</span>
            <span class="qab-label">${qa.label}</span>
          </button>
        `).join('')}
      </div>
    </div>

    <div class="content-grid">
      <!-- AI Executive Brief -->
      <div class="card command-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">🧠</span>
            AI Executive Brief
          </div>
        </div>
        <div class="card-body">
          <div class="brief-section">
            <div class="brief-section-title">🚨 Priority Alerts</div>
            <div class="brief-alerts">
              ${COMMAND_CENTER_DATA.aiExecutiveBrief.priorityAlerts.map(alert => `
                <div class="brief-alert alert-${alert.severity}">
                  <div class="ba-title">${alert.title}</div>
                  <div class="ba-impact">Impact: ${alert.impact}</div>
                  <div class="ba-time">Time: ${alert.time}</div>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="brief-section">
            <div class="brief-section-title">💡 Opportunities</div>
            <div class="brief-opportunities">
              ${COMMAND_CENTER_DATA.aiExecutiveBrief.opportunities.map(opp => `
                <div class="brief-opportunity">
                  <div class="bo-title">${opp.title}</div>
                  <div class="bo-description">${opp.description}</div>
                  <div class="bo-potential">Potential: ${opp.potential}</div>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="brief-section">
            <div class="brief-section-title">📋 Recommendations</div>
            <div class="brief-recommendations">
              ${COMMAND_CENTER_DATA.aiExecutiveBrief.recommendations.map(rec => `
                <div class="brief-rec">
                  <div class="br-priority">Priority ${rec.priority}</div>
                  <div class="br-action">${rec.action}</div>
                  <div class="br-impact">${rec.expectedImpact}</div>
                  <div class="br-timeline">${rec.timeline}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- Today's Focus Areas -->
      <div class="card command-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">🎯</span>
            Today's Focus Areas
          </div>
        </div>
        <div class="card-body">
          <div class="focus-areas-list">
            ${COMMAND_CENTER_DATA.focusAreas.map(fa => `
              <div class="focus-area-card" onclick="loadPage('ai-inbox')">
                <div class="fac-header">
                  <div class="fac-id">#${fa.id}</div>
                  <div class="fac-urgency urgency-${fa.urgency}">${fa.urgency.toUpperCase()}</div>
                </div>
                <div class="fac-title">${fa.title}</div>
                <div class="fac-meta">
                  <span class="fac-category">${fa.category}</span>
                  <span class="fac-affected">${fa.affected}</span>
                  <span class="fac-trend trend-${fa.trend}">${fa.trend}</span>
                </div>
                <div class="fac-ai-score">
                  <span class="fas-label">AI Score:</span>
                  <span class="fas-value">${fa.aiScore}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>

    <!-- Did You Know -->
    <div class="did-you-know-section">
      <div class="section-header">
        <h2 class="section-title">💡 Did You Know?</h2>
      </div>
      <div class="did-you-know-carousel">
        ${COMMAND_CENTER_DATA.didYouKnow.map((fact, i) => `
          <div class="dyk-card">
            <div class="dyk-icon">✨</div>
            <div class="dyk-content">${fact.fact}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="content-grid">
      <!-- Recent Activity -->
      <div class="card command-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">🔔</span>
            Recent Activity
          </div>
        </div>
        <div class="card-body">
          <div class="activity-list">
            ${COMMAND_CENTER_DATA.recentActivity.map(activity => `
              <div class="activity-item activity-${activity.type}">
                <div class="ai-icon">${activity.type === 'complaint' ? '📝' : activity.type === 'resolution' ? '✅' : activity.type === 'insight' ? '🧠' : activity.type === 'engagement' ? '👍' : '🚨'}</div>
                <div class="ai-content">
                  <div class="ai-message">${activity.message}</div>
                  <div class="ai-meta">
                    <span class="ai-time">${activity.time}</span>
                    <span class="ai-user">${activity.user}</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Upcoming Risks -->
      <div class="card command-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">⚠️</span>
            Upcoming Risks
          </div>
        </div>
        <div class="card-body">
          <div class="risks-list">
            ${COMMAND_CENTER_DATA.upcomingRisks.map(risk => `
              <div class="risk-item">
                <div class="ri-header">
                  <div class="ri-risk">${risk.risk}</div>
                  <div class="ri-probability">${risk.probability}% probability</div>
                </div>
                <div class="ri-meta">
                  <span class="ri-timeframe">${risk.timeframe}</span>
                  <span class="ri-category">${risk.category}</span>
                </div>
                <div class="ri-mitigation">
                  <span class="ri-mitigation-label">Mitigation:</span>
                  <span class="ri-mitigation-text">${risk.mitigation}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>

    <!-- AI Performance -->
    <div class="ai-performance-section">
      <div class="section-header">
        <h2 class="section-title">🤖 AI Performance</h2>
      </div>
      <div class="performance-metrics">
        <div class="pm-card">
          <div class="pm-icon">🎯</div>
          <div class="pm-value">${COMMAND_CENTER_DATA.aiPerformance.accuracy}%</div>
          <div class="pm-label">Accuracy</div>
        </div>
        <div class="pm-card">
          <div class="pm-icon">🔮</div>
          <div class="pm-value">${COMMAND_CENTER_DATA.aiPerformance.predictions}%</div>
          <div class="pm-label">Predictions</div>
        </div>
        <div class="pm-card">
          <div class="pm-icon">🧠</div>
          <div class="pm-value">${COMMAND_CENTER_DATA.aiPerformance.patternsDetected}</div>
          <div class="pm-label">Patterns Detected</div>
        </div>
        <div class="pm-card">
          <div class="pm-icon">⚡</div>
          <div class="pm-value">${COMMAND_CENTER_DATA.aiPerformance.confidenceScore}%</div>
          <div class="pm-label">Confidence Score</div>
        </div>
        <div class="pm-card">
          <div class="pm-icon">📈</div>
          <div class="pm-value">${COMMAND_CENTER_DATA.aiPerformance.learningProgress}%</div>
          <div class="pm-label">Learning Progress</div>
        </div>
        <div class="pm-card">
          <div class="pm-icon">🟢</div>
          <div class="pm-value">${COMMAND_CENTER_DATA.aiPerformance.uptime}%</div>
          <div class="pm-label">Uptime</div>
        </div>
      </div>
    </div>
  `;

  // Initialize floating AI Copilot
  setTimeout(() => initializeFloatingCopilot(), 500);
}

function renderExecutiveBriefing(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">AI Executive Briefing</h1>
      <p class="page-subtitle">Presentation-style summary for senior government officials</p>
    </div>

    <div class="executive-briefing-container">
      <!-- Briefing Header -->
      <div class="briefing-header">
        <div class="bh-date">July 5, 2026</div>
        <div class="bh-title">Executive Intelligence Briefing</div>
        <div class="bh-subtitle">Lucknow East Constituency</div>
        <div class="bh-prepared">Prepared by AI Governance System</div>
      </div>

      <!-- Executive Summary -->
      <div class="briefing-section">
        <h3 class="briefing-section-title">Executive Summary</h3>
        <div class="briefing-content">
          <p>Constituency health score stands at 82%, showing positive development momentum. Citizen satisfaction has improved by 12% over the last 30 days, placing Lucknow East in the top 15% nationwide. AI systems have successfully predicted 87% of infrastructure issues before they became critical, resulting in significant cost savings.</p>
          <p>Immediate attention required for 23 critical issues, with Sector 7 road infrastructure being the highest priority. Healthcare capacity in Ward 1 requires intervention within 48 hours. Water supply patterns in Block C suggest preventive maintenance should be scheduled within 7 days.</p>
        </div>
      </div>

      <!-- Key Metrics -->
      <div class="briefing-section">
        <h3 class="briefing-section-title">Key Performance Indicators</h3>
        <div class="kpi-showcase">
          <div class="kpi-showcase-item">
            <div class="ksi-label">Overall Health Score</div>
            <div class="ksi-value">${COMMAND_CENTER_DATA.todaySituation.overallHealth}/100</div>
            <div class="ksi-trend positive">↑ 3% from last month</div>
          </div>
          <div class="kpi-showcase-item">
            <div class="ksi-label">Issues Resolved</div>
            <div class="ksi-value">${COMMAND_CENTER_DATA.todaySituation.resolvedToday} today</div>
            <div class="ksi-trend positive">↑ 12% this week</div>
          </div>
          <div class="kpi-showcase-item">
            <div class="ksi-label">Citizen Satisfaction</div>
            <div class="ksi-value">${COMMAND_CENTER_DATA.todaySituation.citizenSatisfaction}%</div>
            <div class="ksi-trend positive">↑ 5% improvement</div>
          </div>
          <div class="kpi-showcase-item">
            <div class="ksi-label">AI Confidence</div>
            <div class="ksi-value">${COMMAND_CENTER_DATA.todaySituation.aiConfidence}%</div>
            <div class="ksi-trend positive">↑ 0.8% accuracy</div>
          </div>
        </div>
      </div>

      <!-- Critical Issues -->
      <div class="briefing-section">
        <h3 class="briefing-section-title">Critical Issues Requiring Immediate Attention</h3>
        <div class="critical-issues-list">
          ${COMMAND_CENTER_DATA.aiExecutiveBrief.priorityAlerts.map((alert, i) => `
            <div class="critical-issue-card ci-${i + 1}">
              <div class="cic-number">${i + 1}</div>
              <div class="cic-content">
                <div class="cic-title">${alert.title}</div>
                <div class="cic-impact">${alert.impact}</div>
                <div class="cic-timeframe">Required Action: ${alert.time}</div>
              </div>
              <div class="cic-severity severity-${alert.severity}">${alert.severity.toUpperCase()}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Recommended Actions -->
      <div class="briefing-section">
        <h3 class="briefing-section-title">Recommended Executive Actions</h3>
        <div class="recommended-actions">
          ${COMMAND_CENTER_DATA.aiExecutiveBrief.recommendations.map((rec, i) => `
            <div class="recommended-action-card">
              <div class="rac-priority">Priority ${rec.priority}</div>
              <div class="rac-action">${rec.action}</div>
              <div class="rac-impact">${rec.expectedImpact}</div>
              <div class="rac-timeline">${rec.timeline}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Opportunities -->
      <div class="briefing-section">
        <h3 class="briefing-section-title">Strategic Opportunities</h3>
        <div class="opportunities-grid">
          ${COMMAND_CENTER_DATA.aiExecutiveBrief.opportunities.map(opp => `
            <div class="opportunity-card">
              <div class="oc-icon">💡</div>
              <div class="oc-title">${opp.title}</div>
              <div class="oc-description">${opp.description}</div>
              <div class="oc-potential">Potential Impact: ${opp.potential}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- AI Performance Summary -->
      <div class="briefing-section">
        <h3 class="briefing-section-title">AI System Performance</h3>
        <div class="ai-performance-summary">
          <div class="aps-metric">
            <span class="aps-label">Prediction Accuracy</span>
            <span class="aps-value">${COMMAND_CENTER_DATA.aiPerformance.accuracy}%</span>
          </div>
          <div class="aps-metric">
            <span class="aps-label">Patterns Detected</span>
            <span class="aps-value">${COMMAND_CENTER_DATA.aiPerformance.patternsDetected}</span>
          </div>
          <div class="aps-metric">
            <span class="aps-label">System Uptime</span>
            <span class="aps-value">${COMMAND_CENTER_DATA.aiPerformance.uptime}%</span>
          </div>
          <div class="aps-metric">
            <span class="aps-label">Learning Progress</span>
            <span class="aps-value">${COMMAND_CENTER_DATA.aiPerformance.learningProgress}%</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderProfilePage(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Profile</h1>
      <p class="page-subtitle">Your AI-powered governance statistics and achievements</p>
    </div>

    <div class="profile-container">
      <!-- Profile Header -->
      <div class="profile-header">
        <div class="ph-avatar" style="background:${PROFILE_DATA.user.color}">
          ${PROFILE_DATA.user.avatar}
        </div>
        <div class="ph-info">
          <div class="ph-name">${PROFILE_DATA.user.name}</div>
          <div class="ph-role">${PROFILE_DATA.user.role}</div>
          <div class="ph-meta">
            <span class="phm-item">📍 ${PROFILE_DATA.user.constituency}</span>
            <span class="phm-item">📅 ${PROFILE_DATA.user.term}</span>
            <span class="phm-item">🎯 Joined ${PROFILE_DATA.user.joinedDate}</span>
          </div>
        </div>
      </div>

      <!-- Statistics -->
      <div class="profile-section">
        <h3 class="profile-section-title">Performance Statistics</h3>
        <div class="profile-stats-grid">
          <div class="profile-stat-card">
            <div class="psc-icon">📋</div>
            <div class="psc-value">${PROFILE_DATA.statistics.issuesSubmitted.toLocaleString()}</div>
            <div class="psc-label">Issues Submitted</div>
          </div>
          <div class="profile-stat-card">
            <div class="psc-icon">✅</div>
            <div class="psc-value">${PROFILE_DATA.statistics.issuesResolved.toLocaleString()}</div>
            <div class="psc-label">Issues Resolved</div>
          </div>
          <div class="profile-stat-card">
            <div class="psc-icon">👥</div>
            <div class="psc-value">${PROFILE_DATA.statistics.citizenEngagement}%</div>
            <div class="psc-label">Citizen Engagement</div>
          </div>
          <div class="profile-stat-card">
            <div class="psc-icon">🤖</div>
            <div class="psc-value">${PROFILE_DATA.statistics.aiAccuracy}%</div>
            <div class="psc-label">AI Accuracy</div>
          </div>
          <div class="profile-stat-card">
            <div class="psc-icon">⚡</div>
            <div class="psc-value">${PROFILE_DATA.statistics.responseRate}%</div>
            <div class="psc-label">Response Rate</div>
          </div>
          <div class="profile-stat-card">
            <div class="psc-icon">😊</div>
            <div class="psc-value">${PROFILE_DATA.statistics.satisfactionScore}%</div>
            <div class="psc-label">Satisfaction Score</div>
          </div>
        </div>
      </div>

      <!-- Achievements -->
      <div class="profile-section">
        <h3 class="profile-section-title">Achievements</h3>
        <div class="achievements-grid">
          ${PROFILE_DATA.achievements.map(achievement => `
            <div class="achievement-card">
              <div class="ac-icon">${achievement.icon}</div>
              <div class="ac-content">
                <div class="ac-title">${achievement.title}</div>
                <div class="ac-description">${achievement.description}</div>
                <div class="ac-date">${achievement.date}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Recent Activities -->
      <div class="profile-section">
        <h3 class="profile-section-title">Recent Activities</h3>
        <div class="recent-activities-list">
          ${PROFILE_DATA.recentActivities.map(activity => `
            <div class="recent-activity-item">
              <div class="rai-date">${activity.date}</div>
              <div class="rai-activity">${activity.activity}</div>
              <div class="rai-type type-${activity.type}">${activity.type}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- AI Recommendations -->
      <div class="profile-section">
        <h3 class="profile-section-title">AI Personal Recommendations</h3>
        <div class="ai-recommendations-list">
          ${PROFILE_DATA.aiRecommendations.map(rec => `
            <div class="ai-rec-card">
              <div class="arc-priority priority-${rec.priority}">${rec.priority.toUpperCase()}</div>
              <div class="arc-title">${rec.title}</div>
              <div class="arc-description">${rec.description}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderSettingsPage(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Settings</h1>
      <p class="page-subtitle">Customize your AI Governance Platform experience</p>
    </div>

    <div class="settings-container">
      <!-- Appearance -->
      <div class="settings-section">
        <h3 class="settings-section-title">🎨 Appearance</h3>
        <div class="settings-grid">
          <div class="setting-item">
            <div class="si-label">Theme</div>
            <div class="si-control">
              <select class="setting-select" id="themeSelect">
                <option value="dark" ${SETTINGS_DATA.appearance.theme === 'dark' ? 'selected' : ''}>Dark Mode</option>
                <option value="light" ${SETTINGS_DATA.appearance.theme === 'light' ? 'selected' : ''}>Light Mode</option>
                <option value="auto" ${SETTINGS_DATA.appearance.theme === 'auto' ? 'selected' : ''}>Auto</option>
              </select>
            </div>
          </div>
          <div class="setting-item">
            <div class="si-label">Accent Color</div>
            <div class="si-control">
              <input type="color" class="setting-color" value="${SETTINGS_DATA.appearance.accentColor}">
            </div>
          </div>
          <div class="setting-item">
            <div class="si-label">Font Size</div>
            <div class="si-control">
              <select class="setting-select">
                <option value="small">Small</option>
                <option value="medium" ${SETTINGS_DATA.appearance.fontSize === 'medium' ? 'selected' : ''}>Medium</option>
                <option value="large">Large</option>
              </select>
            </div>
          </div>
          <div class="setting-item">
            <div class="si-label">Density</div>
            <div class="si-control">
              <select class="setting-select">
                <option value="compact">Compact</option>
                <option value="comfortable" ${SETTINGS_DATA.appearance.density === 'comfortable' ? 'selected' : ''}>Comfortable</option>
                <option value="spacious">Spacious</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <!-- Notifications -->
      <div class="settings-section">
        <h3 class="settings-section-title">🔔 Notifications</h3>
        <div class="settings-grid">
          <div class="setting-item">
            <div class="si-label">Email Notifications</div>
            <div class="si-control">
              <label class="toggle-switch">
                <input type="checkbox" ${SETTINGS_DATA.notifications.email ? 'checked' : ''}>
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>
          <div class="setting-item">
            <div class="si-label">Push Notifications</div>
            <div class="si-control">
              <label class="toggle-switch">
                <input type="checkbox" ${SETTINGS_DATA.notifications.push ? 'checked' : ''}>
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>
          <div class="setting-item">
            <div class="si-label">SMS Notifications</div>
            <div class="si-control">
              <label class="toggle-switch">
                <input type="checkbox" ${SETTINGS_DATA.notifications.sms ? 'checked' : ''}>
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>
          <div class="setting-item">
            <div class="si-label">Frequency</div>
            <div class="si-control">
              <select class="setting-select">
                <option value="instant">Instant</option>
                <option value="hourly">Hourly</option>
                <option value="daily" ${SETTINGS_DATA.notifications.frequency === 'daily' ? 'selected' : ''}>Daily</option>
                <option value="weekly">Weekly</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <!-- Accessibility -->
      <div class="settings-section">
        <h3 class="settings-section-title">♿ Accessibility</h3>
        <div class="settings-grid">
          <div class="setting-item">
            <div class="si-label">High Contrast</div>
            <div class="si-control">
              <label class="toggle-switch">
                <input type="checkbox" ${SETTINGS_DATA.accessibility.highContrast ? 'checked' : ''}>
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>
          <div class="setting-item">
            <div class="si-label">Reduced Motion</div>
            <div class="si-control">
              <label class="toggle-switch">
                <input type="checkbox" ${SETTINGS_DATA.accessibility.reducedMotion ? 'checked' : ''}>
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>
          <div class="setting-item">
            <div class="si-label">Screen Reader Support</div>
            <div class="si-control">
              <label class="toggle-switch">
                <input type="checkbox" ${SETTINGS_DATA.accessibility.screenReader ? 'checked' : ''}>
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <!-- AI Settings -->
      <div class="settings-section">
        <h3 class="settings-section-title">🤖 AI Preferences</h3>
        <div class="settings-grid">
          <div class="setting-item">
            <div class="si-label">Proactive Suggestions</div>
            <div class="si-control">
              <label class="toggle-switch">
                <input type="checkbox" ${SETTINGS_DATA.ai.proactiveSuggestions ? 'checked' : ''}>
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>
          <div class="setting-item">
            <div class="si-label">Voice Assistant</div>
            <div class="si-control">
              <label class="toggle-switch">
                <input type="checkbox" ${SETTINGS_DATA.ai.voiceAssistant ? 'checked' : ''}>
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>
          <div class="setting-item">
            <div class="si-label">Auto Analysis</div>
            <div class="si-control">
              <label class="toggle-switch">
                <input type="checkbox" ${SETTINGS_DATA.ai.autoAnalysis ? 'checked' : ''}>
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>
          <div class="setting-item">
            <div class="si-label">Confidence Threshold</div>
            <div class="si-control">
              <input type="range" class="setting-range" min="50" max="100" value="${SETTINGS_DATA.ai.confidenceThreshold}">
              <span class="range-value">${SETTINGS_DATA.ai.confidenceThreshold}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Regional -->
      <div class="settings-section">
        <h3 class="settings-section-title">🌍 Regional</h3>
        <div class="settings-grid">
          <div class="setting-item">
            <div class="si-label">Language</div>
            <div class="si-control">
              <select class="setting-select">
                <option value="en" ${SETTINGS_DATA.language === 'en' ? 'selected' : ''}>English</option>
                <option value="hi">Hindi</option>
                <option value="bn">Bengali</option>
              </select>
            </div>
          </div>
          <div class="setting-item">
            <div class="si-label">Timezone</div>
            <div class="si-control">
              <select class="setting-select">
                <option value="Asia/Kolkata" ${SETTINGS_DATA.timezone === 'Asia/Kolkata' ? 'selected' : ''}>India (IST)</option>
                <option value="UTC">UTC</option>
              </select>
            </div>
          </div>
          <div class="setting-item">
            <div class="si-label">Date Format</div>
            <div class="si-control">
              <select class="setting-select">
                <option value="DD/MM/YYYY" ${SETTINGS_DATA.dateFormat === 'DD/MM/YYYY' ? 'selected' : ''}>DD/MM/YYYY</option>
                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function initializeFloatingCopilot() {
  // Remove existing copilot if present
  const existingCopilot = document.getElementById('floating-copilot');
  if (existingCopilot) {
    existingCopilot.remove();
  }

  // Create floating copilot
  const copilot = document.createElement('div');
  copilot.id = 'floating-copilot';
  copilot.className = 'floating-copilot';
  copilot.innerHTML = `
    <div class="fc-header" onclick="toggleCopilot()">
      <div class="fc-icon">🤖</div>
      <div class="fc-title">AI Copilot</div>
      <div class="fc-status online"></div>
    </div>
    <div class="fc-body">
      <div class="fc-message">
        <div class="fcm-icon">💡</div>
        <div class="fcm-content">
          <div class="fcm-text">Good morning, Rajesh. I've analyzed today's constituency data and identified 3 priority areas requiring your attention.</div>
        </div>
      </div>
      <div class="fc-message">
        <div class="fcm-icon">🚨</div>
        <div class="fcm-content">
          <div class="fcm-text">Sector 7 road infrastructure shows 45% increase in complaints. I recommend deploying emergency inspection team immediately.</div>
        </div>
      </div>
      <div class="fc-message">
        <div class="fcm-icon">✨</div>
        <div class="fcm-content">
          <div class="fcm-text">Positive news: Ward 3's water supply model is performing exceptionally well. Consider replicating this success in other areas.</div>
        </div>
      </div>
      <div class="fc-input">
        <input type="text" placeholder="Ask AI anything..." class="fc-input-field">
        <button class="fc-send">➤</button>
      </div>
    </div>
  `;
  document.body.appendChild(copilot);
}

function toggleCopilot() {
  const copilot = document.getElementById('floating-copilot');
  copilot.classList.toggle('expanded');
}

// ===== NATIONAL-LEVEL AI DATA =====

const MISSION_CONTROL_DATA = {
  liveStatus: {
    aiStatus: 'Operational',
    intelligenceScore: 94,
    constituencyHealthIndex: 82,
    aiConfidenceLevel: 96,
    developmentProgress: 78,
    activeAlerts: 23,
    pendingPriorities: 47,
    systemUptime: '99.8%'
  },
  criticalAlerts: [
    { id: 1, title: 'Sector 7 Road Infrastructure Crisis', severity: 'critical', time: '2 min ago', affected: '47 complaints' },
    { id: 2, title: 'Ward 1 Healthcare Capacity Strain', severity: 'high', time: '15 min ago', affected: '312 citizens' },
    { id: 3, title: 'Block C Water Supply Pattern', severity: 'medium', time: '1 hour ago', affected: '8,000 residents' }
  ],
  executiveSummary: {
    overall: 'Constituency showing positive development momentum with 82% health score. AI systems operating at 96% confidence level with 94% intelligence score.',
    highlights: [
      '23 critical issues requiring immediate attention',
      '47 resolved today, 12% improvement from last week',
      'AI successfully predicted 87% of infrastructure issues',
      'Citizen satisfaction improved by 12% this month'
    ],
    risks: [
      'Monsoon season approaching - 85% probability',
      'Healthcare demand surge expected - 72% probability'
    ]
  },
  aiRecommendations: [
    { priority: 1, action: 'Deploy emergency road repair team to Sector 7', impact: 'Reduce accident risk by 40%', confidence: 94 },
    { priority: 2, action: 'Allocate additional medical staff to Ward 1', impact: 'Resolve overcrowding for 312 citizens', confidence: 89 },
    { priority: 3, action: 'Schedule preventive maintenance for Block C water pumps', impact: 'Prevent recurring disruptions', confidence: 82 }
  ]
};

const NATIONAL_INTELLIGENCE_DATA = {
  emergingIssues: [
    { title: 'Road Infrastructure Degradation', category: 'Infrastructure', trend: 'increasing', affected: '12 wards', confidence: 92 },
    { title: 'Healthcare Access Limitations', category: 'Healthcare', trend: 'stable', affected: '5 wards', confidence: 87 },
    { title: 'Water Supply Irregularities', category: 'Water', trend: 'recurring', affected: '8 blocks', confidence: 78 }
  ],
  repeatedProblems: [
    { issue: 'Potholes on main roads', frequency: 234, category: 'Infrastructure', lastReported: '2 hours ago' },
    { issue: 'Water pressure issues', frequency: 156, category: 'Water', lastReported: '5 hours ago' },
    { issue: 'Street light malfunctions', frequency: 89, category: 'Infrastructure', lastReported: '1 day ago' }
  ],
  highImpactComplaints: [
    { id: 1, title: 'Main road collapse in Sector 7', impact: '15,000 citizens affected', urgency: 'critical', aiScore: 98 },
    { id: 2, title: 'Hospital power outage in Ward 1', impact: '500 patients at risk', urgency: 'critical', aiScore: 95 },
    { id: 3, title: 'Water contamination in Block C', impact: '8,000 residents', urgency: 'high', aiScore: 88 }
  ],
  emergencySituations: [
    { situation: 'Road collapse blocking emergency access', status: 'Active', response: 'Emergency team deployed', time: '30 min ago' },
    { situation: 'Hospital generator failure', status: 'Resolved', response: 'Backup power activated', time: '2 hours ago' }
  ],
  infrastructureConcerns: [
    { concern: 'Bridge structural integrity', condition: 'Requires inspection', priority: 'high', lastAssessed: '1 week ago' },
    { concern: 'Water pump efficiency', condition: 'Below optimal', priority: 'medium', lastAssessed: '3 days ago' }
  ],
  publicSentiment: {
    overall: 78,
    infrastructure: 72,
    healthcare: 81,
    water: 75,
    electricity: 84,
    trend: 'improving'
  },
  developmentOpportunities: [
    { opportunity: 'Smart street lighting implementation', potential: '40% energy savings', investment: '₹2.5 crores', timeline: '6 months' },
    { opportunity: 'Community health center expansion', potential: 'Serve 50,000 citizens', investment: '₹8 crores', timeline: '12 months' }
  ]
};

const IMPACT_SIMULATOR_DATA = {
  scenarios: [
    {
      id: 1,
      title: 'Sector 7 Road Infrastructure Upgrade',
      description: 'Complete road reconstruction and modernization',
      currentImpact: '47 complaints, 15,000 citizens affected',
      estimatedOutcomes: {
        citizenSatisfaction: '+18%',
        developmentProgress: '+12%',
        infrastructureHealth: '+25%',
        qualityOfLife: '+15%',
        economicBenefit: '₹45 crores saved annually'
      },
      timeline: '6-9 months',
      investment: '₹15 crores',
      confidence: 94
    },
    {
      id: 2,
      title: 'Ward 1 Healthcare Capacity Expansion',
      description: 'Add 50 beds and specialized equipment',
      currentImpact: '312 citizens affected, overcrowding issues',
      estimatedOutcomes: {
        citizenSatisfaction: '+22%',
        healthcareAccess: '+35%',
        emergencyResponse: '+20%',
        publicHealth: '+18%',
        economicBenefit: '₹28 crores saved annually'
      },
      timeline: '4-6 months',
      investment: '₹12 crores',
      confidence: 89
    },
    {
      id: 3,
      title: 'Block C Water Supply Modernization',
      description: 'Install smart water meters and upgrade pumps',
      currentImpact: '8,000 residents, recurring disruptions',
      estimatedOutcomes: {
        citizenSatisfaction: '+15%',
        waterReliability: '+40%',
        resourceEfficiency: '+30%',
        maintenanceCost: '-25%',
        economicBenefit: '₹18 crores saved annually'
      },
      timeline: '3-4 months',
      investment: '₹8 crores',
      confidence: 87
    }
  ]
};

const SUCCESS_STORIES_DATA = {
  stories: [
    {
      id: 1,
      title: 'Ward 3 Water Supply Transformation',
      before: 'Chronic water shortages affecting 12,000 residents, 156 complaints monthly',
      after: '24/7 reliable water supply, 95% reduction in complaints',
      timeline: [
        { date: 'Jan 15', event: 'Issue reported', status: 'reported' },
        { date: 'Jan 18', event: 'AI analysis completed', status: 'analyzed' },
        { date: 'Jan 20', event: 'Action plan approved', status: 'approved' },
        { date: 'Feb 10', event: 'Infrastructure upgraded', status: 'completed' },
        { date: 'Feb 15', event: 'Issue resolved', status: 'resolved' }
      ],
      impact: {
        citizensAffected: 12000,
        satisfactionIncrease: 35,
        timeToResolve: 30,
        costSavings: '₹12 crores'
      },
      badges: ['Fast Resolution', 'High Impact', 'Citizen Favorite']
    },
    {
      id: 2,
      title: 'Sector 5 Road Safety Initiative',
      before: 'High accident rate, 89 complaints about dangerous intersections',
      after: 'Zero accidents in 6 months, smart traffic lights installed',
      timeline: [
        { date: 'Mar 1', event: 'Issue reported', status: 'reported' },
        { date: 'Mar 3', event: 'AI pattern detected', status: 'analyzed' },
        { date: 'Mar 5', event: 'Emergency action taken', status: 'approved' },
        { date: 'Mar 20', event: 'Traffic lights installed', status: 'completed' },
        { date: 'Mar 25', event: 'Safety verified', status: 'resolved' }
      ],
      impact: {
        citizensAffected: 25000,
        satisfactionIncrease: 42,
        timeToResolve: 24,
        costSavings: '₹35 crores'
      },
      badges: ['Life Saving', 'Innovation Award', 'Zero Accidents']
    }
  ]
};

const KNOWLEDGE_CENTER_DATA = {
  categories: [
    {
      name: 'Government Services',
      questions: [
        { q: 'How do I apply for a birth certificate?', a: 'Visit your local municipal office with required documents (ID proof, birth proof from hospital). Apply online through the municipal portal for faster processing.' },
        { q: 'What documents are needed for property registration?', a: 'You need: Sale deed, property tax receipts, ID proof (Aadhaar/PAN), passport-sized photos, and NOC from society if applicable.' },
        { q: 'How to report a water supply issue?', a: 'Use this platform to submit complaints with location details, or call the municipal helpline. AI will prioritize based on severity and affected population.' }
      ]
    },
    {
      name: 'Complaint Process',
      questions: [
        { q: 'How are complaints prioritized?', a: 'AI analyzes complaints based on severity, affected population, urgency, and potential impact. Critical issues affecting many citizens get highest priority.' },
        { q: 'What is the average resolution time?', a: 'Critical issues: 24-48 hours. High priority: 3-5 days. Medium priority: 7-14 days. Low priority: 21-30 days.' },
        { q: 'Can I track my complaint status?', a: 'Yes! Use the Track Status feature with your complaint ID. You\'ll receive real-time updates at each stage of resolution.' }
      ]
    },
    {
      name: 'Public Services',
      questions: [
        { q: 'How to request a new street light?', a: 'Submit a complaint through this platform with exact location. AI will verify the location and schedule installation based on priority and available resources.' },
        { q: 'What to do during water emergencies?', a: 'Report immediately through the platform. For critical situations affecting many, AI will trigger emergency response protocols and alert relevant departments.' }
      ]
    }
  ]
};

const INNOVATION_LAB_DATA = {
  capabilities: [
    { title: 'Predictive Analytics', description: 'AI predicts issues before they occur', icon: '🔮', status: 'Active' },
    { title: 'Pattern Recognition', description: 'Detects hidden patterns in complaints', icon: '🧠', status: 'Active' },
    { title: 'Sentiment Analysis', description: 'Understands public mood and concerns', icon: '💭', status: 'Active' },
    { title: 'Impact Simulation', description: 'Models outcomes of decisions', icon: '📊', status: 'Active' },
    { title: 'Natural Language Processing', description: 'Understands complaint context', icon: '💬', status: 'Active' },
    { title: 'Real-time Monitoring', description: '24/7 system surveillance', icon: '👁️', status: 'Active' },
    { title: 'Smart Routing', description: 'Routes issues to right departments', icon: '🔀', status: 'Active' },
    { title: 'Knowledge Graph', description: 'Connects related issues', icon: '🕸️', status: 'Active' },
    { title: 'Anomaly Detection', description: 'Identifies unusual patterns', icon: '⚡', status: 'Active' },
    { title: 'Resource Optimization', description: 'Optimizes department allocation', icon: '⚙️', status: 'Active' },
    { title: 'Explainable AI', description: 'Transparent decision-making', icon: '💡', status: 'Active' },
    { title: 'Continuous Learning', description: 'Improves with every interaction', icon: '📈', status: 'Active' }
  ]
};

const ACHIEVEMENTS_DATA = {
  badges: [
    { id: 1, name: 'First Report', description: 'Submitted your first complaint', icon: '🎯', unlocked: true },
    { id: 2, name: 'Active Citizen', description: 'Submitted 10+ complaints', icon: '⭐', unlocked: true },
    { id: 3, name: 'Community Hero', description: 'Helped resolve 5+ issues', icon: '🦸', unlocked: true },
    { id: 4, name: 'Quick Responder', description: 'Resolved issue within 48 hours', icon: '⚡', unlocked: false },
    { id: 5, name: 'Influencer', description: '100+ citizens voted on your issue', icon: '📢', unlocked: false },
    { id: 6, name: 'Trusted Reporter', description: '95% accuracy in reports', icon: '✅', unlocked: false }
  ],
  milestones: [
    { level: 1, title: 'Newcomer', required: 1, progress: 1, completed: true },
    { level: 2, title: 'Contributor', required: 5, progress: 5, completed: true },
    { level: 3, title: 'Active Member', required: 10, progress: 7, completed: false },
    { level: 4, title: 'Community Leader', required: 25, progress: 7, completed: false },
    { level: 5, title: 'Constituency Champion', required: 50, progress: 7, completed: false }
  ]
};

function renderAIMissionControl(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">AI Mission Control</h1>
      <p class="page-subtitle">Futuristic command center for real-time AI governance intelligence</p>
    </div>

    <!-- Live Status Dashboard -->
    <div class="mission-control-dashboard">
      <div class="mcd-header">
        <div class="mcd-title">🚀 Live AI Status</div>
        <div class="mcd-status operational">Operational</div>
      </div>
      <div class="mcd-metrics">
        <div class="mcd-metric">
          ${renderCircularProgress(MISSION_CONTROL_DATA.liveStatus.intelligenceScore, 100, 8)}
          <div class="mcd-label">Intelligence Score</div>
        </div>
        <div class="mcd-metric">
          ${renderCircularProgress(MISSION_CONTROL_DATA.liveStatus.constituencyHealthIndex, 100, 8)}
          <div class="mcd-label">Health Index</div>
        </div>
        <div class="mcd-metric">
          ${renderCircularProgress(MISSION_CONTROL_DATA.liveStatus.aiConfidenceLevel, 100, 8)}
          <div class="mcd-label">AI Confidence</div>
        </div>
        <div class="mcd-metric">
          ${renderCircularProgress(MISSION_CONTROL_DATA.liveStatus.developmentProgress, 100, 8)}
          <div class="mcd-label">Development Progress</div>
        </div>
      </div>
    </div>

    <div class="content-grid">
      <!-- Critical Alerts -->
      <div class="card mission-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">🚨</span>
            Critical Alerts
            <span class="alert-count">${MISSION_CONTROL_DATA.liveStatus.activeAlerts}</span>
          </div>
        </div>
        <div class="card-body">
          <div class="critical-alerts-list">
            ${MISSION_CONTROL_DATA.criticalAlerts.map(alert => `
              <div class="ca-item severity-${alert.severity}">
                <div class="ca-header">
                  <div class="ca-title">${alert.title}</div>
                  <div class="ca-severity">${alert.severity.toUpperCase()}</div>
                </div>
                <div class="ca-meta">
                  <span class="ca-time">${alert.time}</span>
                  <span class="ca-affected">${alert.affected}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Executive Summary -->
      <div class="card mission-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">📋</span>
            Today's Executive Summary
          </div>
        </div>
        <div class="card-body">
          <div class="executive-summary-content">
            <p class="esc-overall">${MISSION_CONTROL_DATA.executiveSummary.overall}</p>
            <div class="esc-highlights">
              <div class="esc-title">Highlights</div>
              <ul>
                ${MISSION_CONTROL_DATA.executiveSummary.highlights.map(h => `<li>${h}</li>`).join('')}
              </ul>
            </div>
            <div class="esc-risks">
              <div class="esc-title">Risks to Monitor</div>
              <ul>
                ${MISSION_CONTROL_DATA.executiveSummary.risks.map(r => `<li>${r}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- AI Recommendations -->
    <div class="ai-recommendations-section">
      <div class="section-header">
        <h2 class="section-title">🧠 AI Recommendations</h2>
      </div>
      <div class="ai-recs-list">
        ${MISSION_CONTROL_DATA.aiRecommendations.map(rec => `
          <div class="ai-rec-item">
            <div class="ari-header">
              <div class="ari-priority">Priority ${rec.priority}</div>
              <div class="ari-confidence">Confidence: ${rec.confidence}%</div>
            </div>
            <div class="ari-action">${rec.action}</div>
            <div class="ari-impact">${rec.impact}</div>
            <button class="ari-explain" onclick="showAIExplainability(${rec.priority})">Explain AI Decision</button>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Pending Priorities -->
    <div class="pending-priorities-section">
      <div class="section-header">
        <h2 class="section-title">📋 Pending Priorities</h2>
        <div class="pp-count">${MISSION_CONTROL_DATA.liveStatus.pendingPriorities} items</div>
      </div>
      <div class="pp-list">
        <div class="pp-item">
          <div class="pp-title">Sector 7 road inspection</div>
          <div class="pp-status">In Progress</div>
        </div>
        <div class="pp-item">
          <div class="pp-title">Ward 1 medical staff allocation</div>
          <div class="pp-status">Pending Approval</div>
        </div>
        <div class="pp-item">
          <div class="pp-title">Block C water pump maintenance</div>
          <div class="pp-status">Scheduled</div>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => initializeFloatingCopilot(), 500);
}

function renderNationalIntelligenceCenter(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">National Intelligence Center</h1>
      <p class="page-subtitle">AI-powered continuous analysis of all constituency data</p>
    </div>

    <!-- Intelligence Overview -->
    <div class="intelligence-overview">
      <div class="io-card">
        <div class="io-icon">🔍</div>
        <div class="io-value">${NATIONAL_INTELLIGENCE_DATA.emergingIssues.length}</div>
        <div class="io-label">Emerging Issues</div>
      </div>
      <div class="io-card">
        <div class="io-icon">🔄</div>
        <div class="io-value">${NATIONAL_INTELLIGENCE_DATA.repeatedProblems.length}</div>
        <div class="io-label">Repeated Problems</div>
      </div>
      <div class="io-card">
        <div class="io-icon">⚡</div>
        <div class="io-value">${NATIONAL_INTELLIGENCE_DATA.highImpactComplaints.length}</div>
        <div class="io-label">High Impact</div>
      </div>
      <div class="io-card">
        <div class="io-icon">🚨</div>
        <div class="io-value">${NATIONAL_INTELLIGENCE_DATA.emergencySituations.length}</div>
        <div class="io-label">Emergencies</div>
      </div>
    </div>

    <div class="content-grid">
      <!-- Emerging Issues -->
      <div class="card intelligence-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">📈</span>
            Emerging Issues
          </div>
        </div>
        <div class="card-body">
          <div class="emerging-issues-list">
            ${NATIONAL_INTELLIGENCE_DATA.emergingIssues.map(issue => `
              <div class="ei-item">
                <div class="ei-title">${issue.title}</div>
                <div class="ei-meta">
                  <span class="ei-category">${issue.category}</span>
                  <span class="ei-trend trend-${issue.trend}">${issue.trend}</span>
                </div>
                <div class="ei-details">
                  <span class="ei-affected">${issue.affected}</span>
                  <span class="ei-confidence">AI: ${issue.confidence}%</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Repeated Problems -->
      <div class="card intelligence-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">🔄</span>
            Frequently Repeated Problems
          </div>
        </div>
        <div class="card-body">
          <div class="repeated-problems-list">
            ${NATIONAL_INTELLIGENCE_DATA.repeatedProblems.map(prob => `
              <div class="rp-item">
                <div class="rp-title">${prob.issue}</div>
                <div class="rp-meta">
                  <span class="rp-frequency">${prob.frequency} reports</span>
                  <span class="rp-category">${prob.category}</span>
                </div>
                <div class="rp-last">Last: ${prob.lastReported}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>

    <!-- High Impact Complaints -->
    <div class="high-impact-section">
      <div class="section-header">
        <h2 class="section-title">⚡ High-Impact Complaints</h2>
      </div>
      <div class="hic-list">
        ${NATIONAL_INTELLIGENCE_DATA.highImpactComplaints.map(comp => `
          <div class="hic-card">
            <div class="hic-header">
              <div class="hic-title">${comp.title}</div>
              <div class="hic-ai-score">AI Score: ${comp.aiScore}</div>
            </div>
            <div class="hic-impact">${comp.impact}</div>
            <div class="hic-meta">
              <span class="hic-urgency urgency-${comp.urgency}">${comp.urgency.toUpperCase()}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Public Sentiment -->
    <div class="public-sentiment-section">
      <div class="section-header">
        <h2 class="section-title">💭 Public Sentiment Analysis</h2>
      </div>
      <div class="sentiment-dashboard">
        <div class="sd-overall">
          <div class="sdo-label">Overall Sentiment</div>
          <div class="sdo-value">${NATIONAL_INTELLIGENCE_DATA.publicSentiment.overall}%</div>
          <div class="sdo-trend trend-${NATIONAL_INTELLIGENCE_DATA.publicSentiment.trend}">${NATIONAL_INTELLIGENCE_DATA.publicSentiment.trend}</div>
        </div>
        <div class="sd-breakdown">
          <div class="sdb-item">
            <span class="sdb-label">Infrastructure</span>
            <div class="sdb-bar">
              <div class="sdb-fill" style="width:${NATIONAL_INTELLIGENCE_DATA.publicSentiment.infrastructure}%"></div>
            </div>
            <span class="sdb-value">${NATIONAL_INTELLIGENCE_DATA.publicSentiment.infrastructure}%</span>
          </div>
          <div class="sdb-item">
            <span class="sdb-label">Healthcare</span>
            <div class="sdb-bar">
              <div class="sdb-fill" style="width:${NATIONAL_INTELLIGENCE_DATA.publicSentiment.healthcare}%"></div>
            </div>
            <span class="sdb-value">${NATIONAL_INTELLIGENCE_DATA.publicSentiment.healthcare}%</span>
          </div>
          <div class="sdb-item">
            <span class="sdb-label">Water</span>
            <div class="sdb-bar">
              <div class="sdb-fill" style="width:${NATIONAL_INTELLIGENCE_DATA.publicSentiment.water}%"></div>
            </div>
            <span class="sdb-value">${NATIONAL_INTELLIGENCE_DATA.publicSentiment.water}%</span>
          </div>
          <div class="sdb-item">
            <span class="sdb-label">Electricity</span>
            <div class="sdb-bar">
              <div class="sdb-fill" style="width:${NATIONAL_INTELLIGENCE_DATA.publicSentiment.electricity}%"></div>
            </div>
            <span class="sdb-value">${NATIONAL_INTELLIGENCE_DATA.publicSentiment.electricity}%</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Development Opportunities -->
    <div class="development-opportunities-section">
      <div class="section-header">
        <h2 class="section-title">🚀 Development Opportunities</h2>
      </div>
      <div class="opportunities-list">
        ${NATIONAL_INTELLIGENCE_DATA.developmentOpportunities.map(opp => `
          <div class="opp-card">
            <div class="opp-title">${opp.opportunity}</div>
            <div class="opp-potential">${opp.potential}</div>
            <div class="opp-meta">
              <span class="opp-investment">${opp.investment}</span>
              <span class="opp-timeline">${opp.timeline}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderImpactSimulator(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Development Impact Simulator</h1>
      <p class="page-subtitle">Explore hypothetical scenarios and their estimated outcomes</p>
    </div>

    <div class="impact-scenarios">
      ${IMPACT_SIMULATOR_DATA.scenarios.map(scenario => `
        <div class="scenario-card">
          <div class="sc-header">
            <div class="sc-title">${scenario.title}</div>
            <div class="sc-confidence">AI Confidence: ${scenario.confidence}%</div>
          </div>
          <div class="sc-description">${scenario.description}</div>
          <div class="sc-current">
            <span class="scc-label">Current Impact:</span>
            <span class="scc-value">${scenario.currentImpact}</span>
          </div>
          <div class="sc-outcomes">
            <div class="sco-title">Estimated Outcomes</div>
            <div class="sco-grid">
              <div class="sco-item">
                <span class="scoi-label">Citizen Satisfaction</span>
                <span class="scoi-value positive">${scenario.estimatedOutcomes.citizenSatisfaction}</span>
              </div>
              <div class="sco-item">
                <span class="scoi-label">Development Progress</span>
                <span class="scoi-value positive">${scenario.estimatedOutcomes.developmentProgress}</span>
              </div>
              <div class="sco-item">
                <span class="scoi-label">Infrastructure Health</span>
                <span class="scoi-value positive">${scenario.estimatedOutcomes.infrastructureHealth}</span>
              </div>
              <div class="sco-item">
                <span class="scoi-label">Quality of Life</span>
                <span class="scoi-value positive">${scenario.estimatedOutcomes.qualityOfLife}</span>
              </div>
            </div>
            <div class="sco-economic">
              <span class="scoe-label">Economic Benefit:</span>
              <span class="scoe-value">${scenario.estimatedOutcomes.economicBenefit}</span>
            </div>
          </div>
          <div class="sc-meta">
            <span class="scm-timeline">Timeline: ${scenario.timeline}</span>
            <span class="scm-investment">Investment: ${scenario.investment}</span>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderSuccessStories(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Success Stories</h1>
      <p class="page-subtitle">Transforming complaints into achievements through AI-powered governance</p>
    </div>

    <div class="success-stories-container">
      ${SUCCESS_STORIES_DATA.stories.map(story => `
        <div class="story-card">
          <div class="story-header">
            <div class="story-title">${story.title}</div>
            <div class="story-badges">
              ${story.badges.map(badge => `<span class="story-badge">${badge}</span>`).join('')}
            </div>
          </div>
          <div class="story-comparison">
            <div class="sc-before">
              <div class="scb-label">Before</div>
              <div class="scb-content">${story.before}</div>
            </div>
            <div class="sc-arrow">→</div>
            <div class="sc-after">
              <div class="sca-label">After</div>
              <div class="sca-content">${story.after}</div>
            </div>
          </div>
          <div class="story-timeline">
            <div class="st-title">Resolution Timeline</div>
            <div class="st-events">
              ${story.timeline.map(event => `
                <div class="ste-item status-${event.status}">
                  <div class="ste-date">${event.date}</div>
                  <div class="ste-event">${event.event}</div>
                  <div class="ste-status">${event.status}</div>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="story-impact">
            <div class="si-title">Impact Summary</div>
            <div class="si-grid">
              <div class="si-item">
                <span class="sii-label">Citizens Affected</span>
                <span class="sii-value">${story.impact.citizensAffected.toLocaleString()}</span>
              </div>
              <div class="si-item">
                <span class="sii-label">Satisfaction Increase</span>
                <span class="sii-value positive">+${story.impact.satisfactionIncrease}%</span>
              </div>
              <div class="si-item">
                <span class="sii-label">Resolution Time</span>
                <span class="sii-value">${story.impact.timeToResolve} days</span>
              </div>
              <div class="si-item">
                <span class="sii-label">Cost Savings</span>
                <span class="sii-value">${story.impact.costSavings}</span>
              </div>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderKnowledgeCenter(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">AI Knowledge Center</h1>
      <p class="page-subtitle">Your intelligent guide to government services and complaint processes</p>
    </div>

    <div class="knowledge-categories">
      ${KNOWLEDGE_CENTER_DATA.categories.map(category => `
        <div class="kc-card">
          <div class="kc-title">${category.name}</div>
          <div class="kc-questions">
            ${category.questions.map(q => `
              <div class="kcq-item">
                <div class="kcq-question">${q.q}</div>
                <div class="kcq-answer">${q.a}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </div>

    <div class="knowledge-search">
      <input type="text" placeholder="Ask AI anything about government services..." class="ks-input">
      <button class="ks-button">Ask AI</button>
    </div>
  `;
}

function renderInnovationLab(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Innovation Lab</h1>
      <p class="page-subtitle">Explore the cutting-edge AI capabilities powering our platform</p>
    </div>

    <div class="innovation-grid">
      ${INNOVATION_LAB_DATA.capabilities.map(cap => `
        <div class="innovation-card">
          <div class="ic-icon">${cap.icon}</div>
          <div class="ic-title">${cap.title}</div>
          <div class="ic-description">${cap.description}</div>
          <div class="ic-status status-${cap.status.toLowerCase()}">${cap.status}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function showAIExplainability(priority) {
  const explanations = {
    1: {
      reason: 'This recommendation is based on multiple factors:',
      factors: [
        '47 high-priority complaints in Sector 7 (highest concentration)',
        'Road infrastructure affects 15,000 citizens daily',
        'Historical data shows 40% accident risk increase in similar situations',
        'Emergency response teams are currently available',
        'Cost-benefit analysis shows ₹45 crores annual savings potential'
      ],
      priority: 'CRITICAL because it poses immediate safety risks to citizens and has widespread impact on daily life.',
      expectedBenefit: 'Resolving this issue will reduce accident risk by 40%, improve citizen satisfaction by 18%, and generate significant economic benefits through reduced vehicle damage and improved commute times.'
    },
    2: {
      reason: 'This recommendation is based on:',
      factors: [
        '312 citizens currently affected by healthcare overcrowding',
        'Ward 1 has the highest patient-to-bed ratio in constituency',
        'Seasonal trends predict 35% increase in healthcare demand',
        'Available medical staff can be reallocated within 48 hours',
        'Previous similar interventions showed 22% satisfaction improvement'
      ],
      priority: 'HIGH due to direct impact on public health and large affected population.',
      expectedBenefit: 'Adding capacity will serve 312 additional citizens, improve healthcare access by 35%, and enhance emergency response capabilities by 20%.'
    },
    3: {
      reason: 'This recommendation is based on:',
      factors: [
        'Recurring water supply pattern affecting 8,000 residents',
        'Block C pumps operating at 65% efficiency',
        'Predictive analysis shows 40% probability of complete failure',
        'Preventive maintenance costs 75% less than emergency repairs',
        'Similar interventions in Ward 3 showed 95% success rate'
      ],
      priority: 'MEDIUM because while not immediately critical, proactive action will prevent emergency situations.',
      expectedBenefit: 'Preventive maintenance will improve water reliability by 40%, reduce maintenance costs by 25%, and prevent disruptions for 8,000 residents.'
    }
  };

  const exp = explanations[priority];
  alert(`
${exp.reason}

Factors Influencing Decision:
${exp.factors.map(f => '• ' + f).join('\n')}

Priority Assignment: ${exp.priority}

Expected Benefits: ${exp.expectedBenefit}
  `);
}

// ===== EXECUTIVE-GRADE DATA =====

const LIVE_MONITORING_DATA = {
  complaintTrends: {
    today: 156,
    thisWeek: 892,
    thisMonth: 3247,
    trend: 'increasing'
  },
  aiInsights: {
    emergingIssues: 3,
    patternsDetected: 12,
    predictionsMade: 47,
    accuracy: 94
  },
  executiveRecommendations: 8,
  recentActivity: [
    { type: 'complaint', title: 'Road collapse in Sector 7', time: '2 min ago', priority: 'critical' },
    { type: 'resolved', title: 'Water supply in Ward 3', time: '15 min ago', priority: 'high' },
    { type: 'alert', title: 'Healthcare capacity warning', time: '1 hour ago', priority: 'medium' }
  ],
  constituencyHealth: {
    overall: 82,
    infrastructure: 72,
    healthcare: 81,
    water: 75,
    electricity: 84
  }
};

const DAILY_BRIEFING_DATA = {
  date: new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
  summary: 'Constituency showing positive development momentum with 82% health score. AI systems operating at 96% confidence level.',
  urgentIssues: [
    { id: 1, title: 'Sector 7 Road Infrastructure Crisis', severity: 'critical', action: 'Deploy emergency team', deadline: 'Today' },
    { id: 2, title: 'Ward 1 Healthcare Capacity Strain', severity: 'high', action: 'Allocate additional staff', deadline: 'Tomorrow' }
  ],
  keyDevelopments: [
    '47 complaints resolved today (12% improvement)',
    'AI successfully predicted 87% of infrastructure issues',
    'Citizen satisfaction improved by 12% this month',
    '3 new development opportunities identified'
  ],
  aiRecommendations: [
    'Prioritize Sector 7 road repairs for immediate action',
    'Schedule preventive maintenance for Block C water pumps',
    'Consider healthcare capacity expansion in Ward 1'
  ],
  upcomingEvents: [
    { event: 'Constituency Review Meeting', date: 'Tomorrow, 10:00 AM' },
    { event: 'Infrastructure Inspection', date: 'Wednesday, 2:00 PM' }
  ]
};

const PRESENTATION_DATA = {
  slides: [
    {
      title: 'Constituency Overview',
      subtitle: 'Lucknow East - Executive Summary',
      content: {
        healthScore: 82,
        totalComplaints: 3247,
        resolvedThisMonth: 1247,
        citizenSatisfaction: 78,
        aiConfidence: 96
      }
    },
    {
      title: 'Key Performance Indicators',
      subtitle: 'Monthly Performance Analysis',
      content: {
        resolutionRate: 38,
        averageResolutionTime: '5.2 days',
        citizenEngagement: 12450,
        aiAccuracy: 94
      }
    },
    {
      title: 'Critical Issues',
      subtitle: 'Immediate Attention Required',
      content: [
        { issue: 'Sector 7 Road Infrastructure', severity: 'critical', affected: '15,000 citizens' },
        { issue: 'Ward 1 Healthcare Capacity', severity: 'high', affected: '312 citizens' },
        { issue: 'Block C Water Supply', severity: 'medium', affected: '8,000 residents' }
      ]
    },
    {
      title: 'AI Insights',
      subtitle: 'Intelligence-Driven Governance',
      content: {
        patternsDetected: 12,
        predictionsMade: 47,
        emergingIssues: 3,
        opportunitiesIdentified: 2
      }
    },
    {
      title: 'Development Progress',
      subtitle: 'Infrastructure & Services',
      content: {
        infrastructure: 72,
        healthcare: 81,
        water: 75,
        electricity: 84
      }
    },
    {
      title: 'Recommendations',
      subtitle: 'Strategic Action Plan',
      content: [
        'Deploy emergency road repair team to Sector 7',
        'Allocate additional medical staff to Ward 1',
        'Schedule preventive maintenance for Block C water pumps',
        'Consider smart street lighting implementation'
      ]
    }
  ]
};

const REPORT_CENTER_DATA = {
  reports: [
    {
      id: 1,
      title: 'Monthly Executive Report - January 2026',
      type: 'Executive Summary',
      date: 'January 31, 2026',
      status: 'completed',
      sections: ['Overview', 'Key Statistics', 'Trends', 'Recommendations', 'Action Plan']
    },
    {
      id: 2,
      title: 'Infrastructure Analysis Report',
      type: 'Detailed Analysis',
      date: 'January 28, 2026',
      status: 'completed',
      sections: ['Road Infrastructure', 'Water Supply', 'Electricity', 'Sanitation']
    },
    {
      id: 3,
      title: 'Citizen Satisfaction Report',
      type: 'Survey Results',
      date: 'January 25, 2026',
      status: 'completed',
      sections: ['Overall Satisfaction', 'Category Breakdown', 'Feedback Analysis', 'Improvement Areas']
    },
    {
      id: 4,
      title: 'AI Performance Report',
      type: 'Technical Report',
      date: 'January 20, 2026',
      status: 'completed',
      sections: ['Accuracy Metrics', 'Prediction Success', 'Pattern Detection', 'System Health']
    }
  ]
};

const SMART_SEARCH_DATA = {
  recentQueries: [
    'road infrastructure sector 7',
    'healthcare capacity ward 1',
    'water supply block c',
    'citizen satisfaction trends'
  ],
  suggestedQueries: [
    'Critical issues this week',
    'Infrastructure complaints by ward',
    'Healthcare capacity analysis',
    'Water supply patterns',
    'Citizen satisfaction by category'
  ]
};

const KNOWLEDGE_HUB_DATA = {
  categories: [
    {
      name: 'Government Services',
      icon: '🏛️',
      items: [
        { title: 'How to apply for birth certificate', type: 'guide' },
        { title: 'Property registration process', type: 'guide' },
        { title: 'Water connection application', type: 'guide' }
      ]
    },
    {
      name: 'Complaint Process',
      icon: '📋',
      items: [
        { title: 'How complaints are prioritized', type: 'explanation' },
        { title: 'Resolution timeframes', type: 'explanation' },
        { title: 'Tracking complaint status', type: 'guide' }
      ]
    },
    {
      name: 'FAQs',
      icon: '❓',
      items: [
        { title: 'What is AI prioritization?', type: 'faq' },
        { title: 'How does the platform work?', type: 'faq' },
        { title: 'Who can file complaints?', type: 'faq' }
      ]
    }
  ]
};

const VOICE_ASSISTANT_DATA = {
  languages: [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
    { code: 'bn', name: 'Bengali', flag: '🇮🇳' },
    { code: 'ta', name: 'Tamil', flag: '🇮🇳' },
    { code: 'te', name: 'Telugu', flag: '🇮🇳' }
  ],
  currentLanguage: 'en',
  isListening: false,
  isSpeaking: false,
  sampleCommands: [
    'Show me critical issues',
    'What is the constituency health score?',
    'Generate a report for this week',
    'Explain the AI recommendation',
    'Show water supply complaints'
  ]
};

function renderLiveMonitoringCenter(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Live Monitoring Center</h1>
      <p class="page-subtitle">Real-time dashboard for constituency intelligence</p>
    </div>

    <!-- Live Metrics -->
    <div class="live-metrics-grid">
      <div class="lm-card">
        <div class="lm-icon">📊</div>
        <div class="lm-value">${LIVE_MONITORING_DATA.complaintTrends.today}</div>
        <div class="lm-label">Complaints Today</div>
        <div class="lm-trend trend-${LIVE_MONITORING_DATA.complaintTrends.trend}">${LIVE_MONITORING_DATA.complaintTrends.trend}</div>
      </div>
      <div class="lm-card">
        <div class="lm-icon">🧠</div>
        <div class="lm-value">${LIVE_MONITORING_DATA.aiInsights.accuracy}%</div>
        <div class="lm-label">AI Accuracy</div>
        <div class="lm-trend">stable</div>
      </div>
      <div class="lm-card">
        <div class="lm-icon">💡</div>
        <div class="lm-value">${LIVE_MONITORING_DATA.aiInsights.patternsDetected}</div>
        <div class="lm-label">Patterns Detected</div>
        <div class="lm-trend">increasing</div>
      </div>
      <div class="lm-card">
        <div class="lm-icon">📋</div>
        <div class="lm-value">${LIVE_MONITORING_DATA.executiveRecommendations}</div>
        <div class="lm-label">Recommendations</div>
        <div class="lm-trend">active</div>
      </div>
    </div>

    <div class="content-grid">
      <!-- Recent Activity -->
      <div class="card live-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">⚡</span>
            Recent Activity
          </div>
        </div>
        <div class="card-body">
          <div class="activity-feed">
            ${LIVE_MONITORING_DATA.recentActivity.map(activity => `
              <div class="af-item priority-${activity.priority}">
                <div class="af-type">${activity.type}</div>
                <div class="af-title">${activity.title}</div>
                <div class="af-time">${activity.time}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Constituency Health -->
      <div class="card live-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">🏥</span>
            Constituency Health
          </div>
        </div>
        <div class="card-body">
          <div class="health-breakdown">
            <div class="hb-item">
              <span class="hb-label">Overall</span>
              <div class="hb-bar">
                <div class="hb-fill" style="width:${LIVE_MONITORING_DATA.constituencyHealth.overall}%"></div>
              </div>
              <span class="hb-value">${LIVE_MONITORING_DATA.constituencyHealth.overall}%</span>
            </div>
            <div class="hb-item">
              <span class="hb-label">Infrastructure</span>
              <div class="hb-bar">
                <div class="hb-fill" style="width:${LIVE_MONITORING_DATA.constituencyHealth.infrastructure}%"></div>
              </div>
              <span class="hb-value">${LIVE_MONITORING_DATA.constituencyHealth.infrastructure}%</span>
            </div>
            <div class="hb-item">
              <span class="hb-label">Healthcare</span>
              <div class="hb-bar">
                <div class="hb-fill" style="width:${LIVE_MONITORING_DATA.constituencyHealth.healthcare}%"></div>
              </div>
              <span class="hb-value">${LIVE_MONITORING_DATA.constituencyHealth.healthcare}%</span>
            </div>
            <div class="hb-item">
              <span class="hb-label">Water</span>
              <div class="hb-bar">
                <div class="hb-fill" style="width:${LIVE_MONITORING_DATA.constituencyHealth.water}%"></div>
              </div>
              <span class="hb-value">${LIVE_MONITORING_DATA.constituencyHealth.water}%</span>
            </div>
            <div class="hb-item">
              <span class="hb-label">Electricity</span>
              <div class="hb-bar">
                <div class="hb-fill" style="width:${LIVE_MONITORING_DATA.constituencyHealth.electricity}%"></div>
              </div>
              <span class="hb-value">${LIVE_MONITORING_DATA.constituencyHealth.electricity}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- AI Insights -->
    <div class="ai-insights-section">
      <div class="section-header">
        <h2 class="section-title">🧠 AI Insights</h2>
      </div>
      <div class="ai-insights-grid">
        <div class="aii-card">
          <div class="aii-label">Emerging Issues</div>
          <div class="aii-value">${LIVE_MONITORING_DATA.aiInsights.emergingIssues}</div>
        </div>
        <div class="aii-card">
          <div class="aii-label">Patterns Detected</div>
          <div class="aii-value">${LIVE_MONITORING_DATA.aiInsights.patternsDetected}</div>
        </div>
        <div class="aii-card">
          <div class="aii-label">Predictions Made</div>
          <div class="aii-value">${LIVE_MONITORING_DATA.aiInsights.predictionsMade}</div>
        </div>
        <div class="aii-card">
          <div class="aii-label">Accuracy</div>
          <div class="aii-value">${LIVE_MONITORING_DATA.aiInsights.accuracy}%</div>
        </div>
      </div>
    </div>
  `;
}

function renderAIDailyBriefing(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">AI Daily Briefing</h1>
      <p class="page-subtitle">${DAILY_BRIEFING_DATA.date}</p>
    </div>

    <!-- Executive Summary -->
    <div class="briefing-summary">
      <div class="bs-icon">📋</div>
      <div class="bs-content">
        <div class="bs-title">Executive Summary</div>
        <div class="bs-text">${DAILY_BRIEFING_DATA.summary}</div>
      </div>
    </div>

    <!-- Urgent Issues -->
    <div class="urgent-issues-section">
      <div class="section-header">
        <h2 class="section-title">🚨 Urgent Issues Requiring Attention</h2>
      </div>
      <div class="urgent-issues-list">
        ${DAILY_BRIEFING_DATA.urgentIssues.map(issue => `
          <div class="ui-card severity-${issue.severity}">
            <div class="ui-header">
              <div class="ui-title">${issue.title}</div>
              <div class="ui-severity">${issue.severity.toUpperCase()}</div>
            </div>
            <div class="ui-action">Action: ${issue.action}</div>
            <div class="ui-deadline">Deadline: ${issue.deadline}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Key Developments -->
    <div class="key-developments-section">
      <div class="section-header">
        <h2 class="section-title">📈 Key Developments</h2>
      </div>
      <div class="developments-list">
        ${DAILY_BRIEFING_DATA.keyDevelopments.map(dev => `
          <div class="dev-item">
            <div class="dev-bullet">✓</div>
            <div class="dev-text">${dev}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- AI Recommendations -->
    <div class="ai-recommendations-section">
      <div class="section-header">
        <h2 class="section-title">🧠 AI Recommendations</h2>
      </div>
      <div class="recommendations-list">
        ${DAILY_BRIEFING_DATA.aiRecommendations.map(rec => `
          <div class="rec-item">
            <div class="rec-bullet">→</div>
            <div class="rec-text">${rec}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Upcoming Events -->
    <div class="upcoming-events-section">
      <div class="section-header">
        <h2 class="section-title">📅 Upcoming Events</h2>
      </div>
      <div class="events-list">
        ${DAILY_BRIEFING_DATA.upcomingEvents.map(event => `
          <div class="event-item">
            <div class="event-icon">📅</div>
            <div class="event-details">
              <div class="event-title">${event.event}</div>
              <div class="event-date">${event.date}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderExecutivePresentationMode(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Executive Presentation Mode</h1>
      <p class="page-subtitle">Transform insights into stunning presentation slides</p>
    </div>

    <div class="presentation-container">
      <div class="presentation-slides">
        ${PRESENTATION_DATA.slides.map((slide, index) => `
          <div class="presentation-slide" data-slide="${index}">
            <div class="ps-header">
              <div class="ps-number">Slide ${index + 1}</div>
              <div class="ps-title">${slide.title}</div>
              <div class="ps-subtitle">${slide.subtitle}</div>
            </div>
            <div class="ps-content">
              ${renderSlideContent(slide.content)}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="presentation-controls">
        <button class="pc-button pc-prev">← Previous</button>
        <button class="pc-button pc-play">▶ Play</button>
        <button class="pc-button pc-next">Next →</button>
      </div>
    </div>
  `;
}

function renderSlideContent(content) {
  if (Array.isArray(content)) {
    return `
      <div class="content-list">
        ${content.map(item => `
          <div class="cl-item">
            <div class="cli-title">${item.issue}</div>
            <div class="cli-details">
              <span class="cli-severity">${item.severity}</span>
              <span class="cli-affected">${item.affected}</span>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (typeof content === 'object') {
    return `
      <div class="content-metrics">
        ${Object.entries(content).map(([key, value]) => `
          <div class="cm-item">
            <div class="cm-label">${key.replace(/([A-Z])/g, ' $1').trim()}</div>
            <div class="cm-value">${value}</div>
          </div>
        `).join('')}
      </div>
    `;
  }
  return '';
}

function renderAIReportCenter(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">AI Report Center</h1>
      <p class="page-subtitle">Automatic generation of premium executive reports</p>
    </div>

    <!-- Generate Report -->
    <div class="generate-report-section">
      <div class="gr-card">
        <div class="gr-title">Generate New Report</div>
        <div class="gr-controls">
          <select class="gr-select">
            <option>Executive Summary</option>
            <option>Infrastructure Analysis</option>
            <option>Citizen Satisfaction</option>
            <option>AI Performance</option>
          </select>
          <select class="gr-select">
            <option>This Week</option>
            <option>This Month</option>
            <option>This Quarter</option>
            <option>Custom Range</option>
          </select>
          <button class="gr-button">Generate Report</button>
        </div>
      </div>
    </div>

    <!-- Reports List -->
    <div class="reports-section">
      <div class="section-header">
        <h2 class="section-title">📊 Available Reports</h2>
      </div>
      <div class="reports-grid">
        ${REPORT_CENTER_DATA.reports.map(report => `
          <div class="report-card">
            <div class="rc-header">
              <div class="rc-type">${report.type}</div>
              <div class="rc-status status-${report.status}">${report.status}</div>
            </div>
            <div class="rc-title">${report.title}</div>
            <div class="rc-date">${report.date}</div>
            <div class="rc-sections">
              ${report.sections.map(section => `<span class="rcs-item">${section}</span>`).join('')}
            </div>
            <button class="rc-button">View Report</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderSmartSearch(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Smart Search</h1>
      <p class="page-subtitle">Natural language queries for instant insights</p>
    </div>

    <!-- Search Input -->
    <div class="smart-search-container">
      <div class="ss-input-wrapper">
        <input type="text" placeholder="Ask anything about your constituency..." class="ss-input">
        <button class="ss-button">🔍 Search</button>
      </div>
    </div>

    <!-- Recent Queries -->
    <div class="recent-queries-section">
      <div class="section-header">
        <h2 class="section-title">🕐 Recent Queries</h2>
      </div>
      <div class="queries-list">
        ${SMART_SEARCH_DATA.recentQueries.map(query => `
          <div class="query-item">${query}</div>
        `).join('')}
      </div>
    </div>

    <!-- Suggested Queries -->
    <div class="suggested-queries-section">
      <div class="section-header">
        <h2 class="section-title">💡 Suggested Queries</h2>
      </div>
      <div class="queries-grid">
        ${SMART_SEARCH_DATA.suggestedQueries.map(query => `
          <div class="suggested-query">${query}</div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderAIKnowledgeHub(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">AI Knowledge Hub</h1>
      <p class="page-subtitle">Comprehensive governance guidance and assistance</p>
    </div>

    <!-- Search -->
    <div class="knowledge-search">
      <input type="text" placeholder="Search knowledge base..." class="kh-search-input">
    </div>

    <!-- Categories -->
    <div class="knowledge-categories">
      ${KNOWLEDGE_HUB_DATA.categories.map(category => `
        <div class="kc-category-card">
          <div class="kcc-header">
            <div class="kcc-icon">${category.icon}</div>
            <div class="kcc-title">${category.name}</div>
          </div>
          <div class="kcc-items">
            ${category.items.map(item => `
              <div class="kcci-item type-${item.type}">
                <div class="kcci-title">${item.title}</div>
                <div class="kcci-type">${item.type}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderVoiceAssistant(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Voice Assistant</h1>
      <p class="page-subtitle">Multilingual AI voice interaction in English, Hindi, and regional languages</p>
    </div>

    <!-- Language Selection -->
    <div class="language-selection">
      <div class="section-header">
        <h2 class="section-title">🌍 Select Language</h2>
      </div>
      <div class="languages-grid">
        ${VOICE_ASSISTANT_DATA.languages.map(lang => `
          <div class="language-card ${VOICE_ASSISTANT_DATA.currentLanguage === lang.code ? 'active' : ''}" onclick="selectLanguage('${lang.code}')">
            <div class="lc-flag">${lang.flag}</div>
            <div class="lc-name">${lang.name}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Voice Interface -->
    <div class="voice-interface">
      <div class="vi-visualizer">
        <div class="vi-circle ${VOICE_ASSISTANT_DATA.isListening ? 'listening' : ''} ${VOICE_ASSISTANT_DATA.isSpeaking ? 'speaking' : ''}">
          <div class="vi-icon">${VOICE_ASSISTANT_DATA.isListening ? '🎤' : VOICE_ASSISTANT_DATA.isSpeaking ? '🔊' : '💬'}</div>
        </div>
      </div>
      <div class="vi-status" id="voiceStatus">
        ${VOICE_ASSISTANT_DATA.isListening ? 'Listening...' : VOICE_ASSISTANT_DATA.isSpeaking ? 'Speaking...' : 'Ready to assist'}
      </div>
      <div class="vi-controls">
        <button class="vi-button vi-mic" onclick="startListening()">🎤 Start Listening</button>
        <button class="vi-button vi-stop" onclick="stopListening()">⏹ Stop</button>
      </div>
    </div>

    <!-- Sample Commands -->
    <div class="sample-commands-section">
      <div class="section-header">
        <h2 class="section-title">💬 Sample Commands</h2>
      </div>
      <div class="commands-list">
        ${VOICE_ASSISTANT_DATA.sampleCommands.map(cmd => `
          <div class="command-item">"${cmd}"</div>
        `).join('')}
      </div>
    </div>
  `;
}

function selectLanguage(langCode) {
  VOICE_ASSISTANT_DATA.currentLanguage = langCode;
  const lang = VOICE_ASSISTANT_DATA.languages.find(l => l.code === langCode);
  alert(`Language switched to ${lang.name}`);
  loadPage('voice-assistant');
}

let recognition = null;

function startListening() {
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    alert('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
    return;
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SpeechRecognition();
  recognition.lang = VOICE_ASSISTANT_DATA.currentLanguage === 'hi' ? 'hi-IN' : 'en-US';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = function() {
    VOICE_ASSISTANT_DATA.isListening = true;
    document.getElementById('voiceStatus').textContent = 'Listening...';
    loadPage('voice-assistant');
  };

  recognition.onresult = function(event) {
    const transcript = event.results[0][0].transcript;
    VOICE_ASSISTANT_DATA.isListening = false;
    VOICE_ASSISTANT_DATA.isSpeaking = true;
    document.getElementById('voiceStatus').textContent = 'Processing: ' + transcript;
    
    // Simulate AI response
    setTimeout(() => {
      alert(`You said: "${transcript}"\n\nAI Response: I understand your request. Processing your command...`);
      VOICE_ASSISTANT_DATA.isSpeaking = false;
      document.getElementById('voiceStatus').textContent = 'Ready to assist';
      loadPage('voice-assistant');
    }, 1000);
  };

  recognition.onerror = function(event) {
    VOICE_ASSISTANT_DATA.isListening = false;
    document.getElementById('voiceStatus').textContent = 'Error: ' + event.error;
    loadPage('voice-assistant');
  };

  recognition.onend = function() {
    VOICE_ASSISTANT_DATA.isListening = false;
    if (!VOICE_ASSISTANT_DATA.isSpeaking) {
      document.getElementById('voiceStatus').textContent = 'Ready to assist';
      loadPage('voice-assistant');
    }
  };

  recognition.start();
}

function stopListening() {
  if (recognition) {
    recognition.stop();
    VOICE_ASSISTANT_DATA.isListening = false;
    VOICE_ASSISTANT_DATA.isSpeaking = false;
    document.getElementById('voiceStatus').textContent = 'Ready to assist';
    loadPage('voice-assistant');
  }
}

// ===== ANALYTICS DATA =====

const ANALYTICS_DATA = {
  timePeriods: ['today', '7days', '30days', '6months', '1year'],
  complaintDistribution: {
    byCategory: [
      { category: 'Infrastructure', count: 2347, percentage: 42, color: '#4F46E5' },
      { category: 'Water Supply', count: 1456, percentage: 26, color: '#06B6D4' },
      { category: 'Healthcare', count: 890, percentage: 16, color: '#EF4444' },
      { category: 'Electricity', count: 567, percentage: 10, color: '#F59E0B' },
      { category: 'Sanitation', count: 334, percentage: 6, color: '#10B981' }
    ],
    byArea: [
      { area: 'Ward 7', count: 456, severity: 'high' },
      { area: 'Ward 12', count: 389, severity: 'high' },
      { area: 'Ward 3', count: 234, severity: 'medium' },
      { area: 'Ward 15', count: 198, severity: 'medium' },
      { area: 'Ward 1', count: 167, severity: 'low' }
    ],
    byPriority: [
      { priority: 'Critical', count: 234, percentage: 8, color: '#EF4444' },
      { priority: 'High', count: 890, percentage: 32, color: '#F59E0B' },
      { priority: 'Medium', count: 1234, percentage: 44, color: '#06B6D4' },
      { priority: 'Low', count: 423, percentage: 16, color: '#10B981' }
    ]
  },
  monthlyTrends: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    complaints: [420, 380, 450, 520, 480, 560],
    resolved: [380, 350, 420, 480, 450, 510],
    satisfaction: [72, 74, 76, 78, 77, 79]
  },
  resolutionProgress: {
    total: 2781,
    resolved: 2347,
    inProgress: 312,
    pending: 122,
    avgResolutionTime: 42,
    slaCompliance: 94
  },
  citizenEngagement: {
    totalCitizens: 2847,
    activeUsers: 1923,
    newSignups: 234,
    avgSessionDuration: '8.5 min',
    satisfactionRate: 78,
    responseRate: 92
  },
  departmentPerformance: [
    { department: 'Public Works', issues: 890, resolved: 780, avgTime: 38, satisfaction: 82 },
    { department: 'Water Supply', issues: 456, resolved: 390, avgTime: 45, satisfaction: 76 },
    { department: 'Health', issues: 234, resolved: 198, avgTime: 52, satisfaction: 88 },
    { department: 'Electricity', issues: 567, resolved: 512, avgTime: 35, satisfaction: 84 },
    { department: 'Sanitation', issues: 334, resolved: 289, avgTime: 41, satisfaction: 80 }
  ],
  predictiveIntelligence: {
    forecast: [
      { category: 'Water Supply', predictedIncrease: 23, confidence: 87, timeframe: 'Next 30 days' },
      { category: 'Infrastructure', predictedIncrease: 18, confidence: 92, timeframe: 'Next 30 days' },
      { category: 'Healthcare', predictedIncrease: 12, confidence: 78, timeframe: 'Next 30 days' }
    ],
    riskZones: [
      { area: 'Sector 7', riskLevel: 'critical', probability: 78, issue: 'Road degradation' },
      { area: 'Block C', riskLevel: 'high', probability: 65, issue: 'Water infrastructure' },
      { area: 'Ward 1', riskLevel: 'medium', probability: 52, issue: 'Healthcare capacity' }
    ],
    seasonalPatterns: [
      { season: 'Monsoon', expectedIssues: '+45%', categories: ['Water', 'Infrastructure', 'Sanitation'] },
      { season: 'Summer', expectedIssues: '+32%', categories: ['Water', 'Electricity', 'Healthcare'] },
      { season: 'Winter', expectedIssues: '+18%', categories: ['Infrastructure', 'Healthcare'] }
    ]
  },
  earlyWarnings: [
    { id: 'EW-001', type: 'critical', title: 'Road Infrastructure Crisis in Sector 7', description: 'AI predicts 45% increase in road-related complaints in Sector 7 over the next 14 days due to accelerated degradation patterns.', recommendedAction: 'Deploy emergency inspection team immediately', confidence: 92 },
    { id: 'EW-002', type: 'high', title: 'Water Supply Disruption Risk in Block C', description: 'Recurring 14-day pattern suggests potential major water supply failure in Block C within 7-10 days.', recommendedAction: 'Schedule preventive maintenance for water pumps', confidence: 87 },
    { id: 'EW-003', type: 'medium', title: 'Healthcare Capacity Strain in Ward 1', description: 'Patient volume trending 23% above capacity. Risk of service degradation increasing.', recommendedAction: 'Allocate additional medical staff', confidence: 78 }
  ],
  smartInsights: {
    repeatedComplaints: [
      { issue: 'Street light outage Gandhi Road', frequency: 12, area: 'Ward 12', trend: 'increasing' },
      { issue: 'Water pressure low Block C', frequency: 8, area: 'Block C', trend: 'stable' },
      { issue: 'Potholes Main Market Road', frequency: 15, area: 'Sector 7', trend: 'increasing' }
    ],
    growingIssues: [
      { category: 'Road Infrastructure', growthRate: 34, timePeriod: '30 days', severity: 'high' },
      { category: 'Water Supply', growthRate: 28, timePeriod: '30 days', severity: 'medium' },
      { category: 'Healthcare', growthRate: 15, timePeriod: '30 days', severity: 'low' }
    ],
    departmentWorkload: [
      { department: 'Public Works', workload: 89, capacity: 100, status: 'high' },
      { department: 'Water Supply', workload: 72, capacity: 100, status: 'medium' },
      { department: 'Health', workload: 65, capacity: 100, status: 'medium' },
      { department: 'Electricity', workload: 45, capacity: 100, status: 'low' }
    ],
    improvingAreas: [
      { area: 'Ward 3', improvement: 23, metric: 'Complaint reduction', period: '30 days' },
      { area: 'Ward 5', improvement: 18, metric: 'Satisfaction', period: '30 days' },
      { area: 'Sector 9', improvement: 15, metric: 'Resolution time', period: '30 days' }
    ],
    positiveTrends: [
      { trend: 'Citizen satisfaction', change: '+12%', period: '30 days' },
      { trend: 'Resolution speed', change: '+18%', period: '30 days' },
      { trend: 'First contact resolution', change: '+8%', period: '30 days' }
    ]
  },
  constituencyPerformance: {
    developmentProgress: 78,
    citizenSatisfaction: 82,
    infrastructureHealth: 72,
    publicServiceQuality: 85,
    environmentalStatus: 76,
    emergencyPreparedness: 88,
    aiConfidence: 94
  },
  liveActivity: [
    { time: '2 min ago', type: 'complaint', message: 'New road issue reported in Sector 7', user: 'Citizen' },
    { time: '5 min ago', type: 'resolution', message: 'Water supply issue resolved in Block C', user: 'System' },
    { time: '8 min ago', type: 'insight', message: 'AI detected pattern in healthcare complaints', user: 'AI Engine' },
    { time: '12 min ago', type: 'engagement', message: 'Citizen voted on infrastructure issue', user: 'Citizen' },
    { time: '15 min ago', type: 'alert', message: 'Early warning triggered for Sector 7', user: 'AI System' }
  ]
};

function renderAIAnalyticsCenter(main) {
  main.innerHTML = `
    <div class="page-header">
      <div class="page-header-row">
        <div>
          <h1 class="page-title">AI Analytics Center</h1>
          <p class="page-subtitle">Comprehensive intelligence dashboard with predictive insights and visual analytics</p>
        </div>
        <div class="time-period-selector">
          <button class="period-btn active" data-period="today">Today</button>
          <button class="period-btn" data-period="7days">7 Days</button>
          <button class="period-btn" data-period="30days">30 Days</button>
          <button class="period-btn" data-period="6months">6 Months</button>
          <button class="period-btn" data-period="1year">1 Year</button>
        </div>
      </div>
    </div>

    <!-- Animated KPI Cards -->
    <div class="kpi-grid">
      <div class="kpi-card animated-kpi" data-value="${ANALYTICS_DATA.resolutionProgress.total}">
        <div class="kpi-card-glow" style="background:#4F46E5"></div>
        <div class="kpi-label">Total Complaints</div>
        <div class="kpi-value count-up">0</div>
        <div class="kpi-change up">↑ 12% from last period</div>
      </div>
      <div class="kpi-card animated-kpi" data-value="${ANALYTICS_DATA.resolutionProgress.resolved}">
        <div class="kpi-card-glow" style="background:#10B981"></div>
        <div class="kpi-label">Resolved</div>
        <div class="kpi-value count-up">0</div>
        <div class="kpi-change up">${ANALYTICS_DATA.resolutionProgress.slaCompliance}% SLA compliance</div>
      </div>
      <div class="kpi-card animated-kpi" data-value="${ANALYTICS_DATA.citizenEngagement.satisfactionRate}">
        <div class="kpi-card-glow" style="background:#06B6D4"></div>
        <div class="kpi-label">Citizen Satisfaction</div>
        <div class="kpi-value count-up">0%</div>
        <div class="kpi-change up">↑ 5% from last period</div>
      </div>
      <div class="kpi-card animated-kpi" data-value="${ANALYTICS_DATA.resolutionProgress.avgResolutionTime}">
        <div class="kpi-card-glow" style="background:#F59E0B"></div>
        <div class="kpi-label">Avg Resolution (hrs)</div>
        <div class="kpi-value count-up">0</div>
        <div class="kpi-change down">↓ 8% faster</div>
      </div>
    </div>

    <!-- Analytics Grid -->
    <div class="content-grid-3">
      <!-- Complaint Distribution -->
      <div class="card analytics-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">📊</span>
            Complaint Distribution
          </div>
        </div>
        <div class="card-body">
          <div class="chart-tabs">
            <button class="chart-tab active" data-view="category">By Category</button>
            <button class="chart-tab" data-view="area">By Area</button>
            <button class="chart-tab" data-view="priority">By Priority</button>
          </div>
          <div class="chart-container">
            ${renderBarChart(ANALYTICS_DATA.complaintDistribution.byCategory)}
          </div>
        </div>
      </div>

      <!-- Monthly Trends -->
      <div class="card analytics-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">📈</span>
            Monthly Trends
          </div>
        </div>
        <div class="card-body">
          <div class="trend-chart">
            ${renderLineChart(ANALYTICS_DATA.monthlyTrends)}
          </div>
        </div>
      </div>

      <!-- Resolution Progress -->
      <div class="card analytics-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">✅</span>
            Resolution Progress
          </div>
        </div>
        <div class="card-body">
          <div class="resolution-overview">
            ${renderCircularProgress(ANALYTICS_DATA.resolutionProgress.slaCompliance, 100, 8)}
            <div class="resolution-stats">
              <div class="rs-item">
                <span class="rs-label">Resolved</span>
                <span class="rs-value">${ANALYTICS_DATA.resolutionProgress.resolved}</span>
              </div>
              <div class="rs-item">
                <span class="rs-label">In Progress</span>
                <span class="rs-value">${ANALYTICS_DATA.resolutionProgress.inProgress}</span>
              </div>
              <div class="rs-item">
                <span class="rs-label">Pending</span>
                <span class="rs-value">${ANALYTICS_DATA.resolutionProgress.pending}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="content-grid">
      <!-- AI Heatmap -->
      <div class="card analytics-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">🗺️</span>
            AI Heatmap - Complaint Concentration
          </div>
        </div>
        <div class="card-body">
          <div class="heatmap-container">
            ${renderHeatmap()}
          </div>
        </div>
      </div>

      <!-- Predictive Intelligence -->
      <div class="card analytics-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">🔮</span>
            Predictive Intelligence
          </div>
        </div>
        <div class="card-body">
          <div class="predictive-section">
            <div class="predictive-label">Forecast</div>
            <div class="predictive-cards">
              ${ANALYTICS_DATA.predictiveIntelligence.forecast.map(f => `
                <div class="predictive-card">
                  <div class="pc-category">${f.category}</div>
                  <div class="pc-increase">+${f.predictedIncrease}%</div>
                  <div class="pc-confidence">${f.confidence}% confidence</div>
                  <div class="pc-timeframe">${f.timeframe}</div>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="predictive-section">
            <div class="predictive-label">Risk Zones</div>
            <div class="risk-zones">
              ${ANALYTICS_DATA.predictiveIntelligence.riskZones.map(r => `
                <div class="risk-zone risk-${r.riskLevel}">
                  <div class="rz-area">${r.area}</div>
                  <div class="rz-probability">${r.probability}% probability</div>
                  <div class="rz-issue">${r.issue}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Early Warning System -->
    <div class="early-warning-section">
      <div class="section-header">
        <h2 class="section-title">⚠️ AI Early Warning System</h2>
        <p class="section-subtitle">Predictive alerts for potential future risks</p>
      </div>
      <div class="warning-cards">
        ${ANALYTICS_DATA.earlyWarnings.map(w => `
          <div class="warning-card warning-${w.type}">
            <div class="wc-header">
              <div class="wc-icon">${w.type === 'critical' ? '🚨' : w.type === 'high' ? '⚠️' : '📢'}</div>
              <div class="wc-title">${w.title}</div>
              <div class="wc-confidence">${w.confidence}% confidence</div>
            </div>
            <div class="wc-description">${w.description}</div>
            <div class="wc-action">
              <span class="wc-action-label">Recommended Action:</span>
              <span class="wc-action-text">${w.recommendedAction}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Smart Insights Panel -->
    <div class="smart-insights-section">
      <div class="section-header">
        <h2 class="section-title">🧠 Smart Insights</h2>
        <p class="section-subtitle">AI-discovered patterns and hidden insights</p>
      </div>
      <div class="insights-grid">
        <div class="insight-panel">
          <div class="insight-panel-title">🔄 Repeated Complaints</div>
          <div class="insight-list">
            ${ANALYTICS_DATA.smartInsights.repeatedComplaints.map(r => `
              <div class="insight-item">
                <div class="ii-text">${r.issue}</div>
                <div class="ii-meta">
                  <span class="ii-frequency">${r.frequency} times</span>
                  <span class="ii-area">${r.area}</span>
                  <span class="ii-trend trend-${r.trend}">${r.trend}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="insight-panel">
          <div class="insight-panel-title">📈 Growing Issues</div>
          <div class="insight-list">
            ${ANALYTICS_DATA.smartInsights.growingIssues.map(g => `
              <div class="insight-item">
                <div class="ii-text">${g.category}</div>
                <div class="ii-meta">
                  <span class="ii-growth">+${g.growthRate}%</span>
                  <span class="ii-period">${g.timePeriod}</span>
                  <span class="ii-severity severity-${g.severity}">${g.severity}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="insight-panel">
          <div class="insight-panel-title">🏢 Department Workload</div>
          <div class="insight-list">
            ${ANALYTICS_DATA.smartInsights.departmentWorkload.map(d => `
              <div class="insight-item">
                <div class="ii-text">${d.department}</div>
                <div class="ii-meta">
                  <span class="ii-workload">${d.workload}% capacity</span>
                  <span class="ii-status status-${d.status}">${d.status}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="insight-panel">
          <div class="insight-panel-title">✨ Improving Areas</div>
          <div class="insight-list">
            ${ANALYTICS_DATA.smartInsights.improvingAreas.map(i => `
              <div class="insight-item">
                <div class="ii-text">${i.area}</div>
                <div class="ii-meta">
                  <span class="ii-improvement">+${i.improvement}%</span>
                  <span class="ii-metric">${i.metric}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>

    <!-- Constituency Performance Dashboard -->
    <div class="performance-dashboard">
      <div class="section-header">
        <h2 class="section-title">📊 Constituency Performance Dashboard</h2>
        <p class="section-subtitle">Overall progress through beautiful scorecards</p>
      </div>
      <div class="performance-grid">
        ${renderPerformanceCard('Development Progress', ANALYTICS_DATA.constituencyPerformance.developmentProgress, '#4F46E5')}
        ${renderPerformanceCard('Citizen Satisfaction', ANALYTICS_DATA.constituencyPerformance.citizenSatisfaction, '#10B981')}
        ${renderPerformanceCard('Infrastructure Health', ANALYTICS_DATA.constituencyPerformance.infrastructureHealth, '#F59E0B')}
        ${renderPerformanceCard('Public Service Quality', ANALYTICS_DATA.constituencyPerformance.publicServiceQuality, '#06B6D4')}
        ${renderPerformanceCard('Environmental Status', ANALYTICS_DATA.constituencyPerformance.environmentalStatus, '#8B5CF6')}
        ${renderPerformanceCard('Emergency Preparedness', ANALYTICS_DATA.constituencyPerformance.emergencyPreparedness, '#EF4444')}
        ${renderPerformanceCard('AI Confidence', ANALYTICS_DATA.constituencyPerformance.aiConfidence, '#7C3AED')}
      </div>
    </div>

    <!-- Live Activity Feed -->
    <div class="live-activity-section">
      <div class="section-header">
        <h2 class="section-title">🔴 Live Activity Feed</h2>
        <p class="section-subtitle">Real-time complaint activities and AI-generated insights</p>
      </div>
      <div class="activity-feed-container">
        ${ANALYTICS_DATA.liveActivity.map(a => `
          <div class="live-activity-item activity-${a.type}">
            <div class="lai-icon">${a.type === 'complaint' ? '📝' : a.type === 'resolution' ? '✅' : a.type === 'insight' ? '🧠' : a.type === 'engagement' ? '👍' : '🚨'}</div>
            <div class="lai-content">
              <div class="lai-message">${a.message}</div>
              <div class="lai-meta">
                <span class="lai-time">${a.time}</span>
                <span class="lai-user">${a.user}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Initialize animations
  setTimeout(() => {
    document.querySelectorAll('.count-up').forEach(el => {
      const target = parseInt(el.parentElement.dataset.value);
      animateCount(el, target);
    });
  }, 100);
}

function renderExecutiveSummary(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Executive Summary</h1>
      <p class="page-subtitle">Presentation-ready format for leadership review and decision-making</p>
    </div>

    <div class="executive-summary-container">
      <!-- Key Metrics -->
      <div class="executive-metrics">
        <div class="executive-metric-card">
          <div class="emc-icon">📊</div>
          <div class="emc-value">${ANALYTICS_DATA.resolutionProgress.total.toLocaleString()}</div>
          <div class="emc-label">Total Complaints</div>
          <div class="emc-change positive">↑ 12% vs last period</div>
        </div>
        <div class="executive-metric-card">
          <div class="emc-icon">✅</div>
          <div class="emc-value">${ANALYTICS_DATA.resolutionProgress.resolved.toLocaleString()}</div>
          <div class="emc-label">Issues Resolved</div>
          <div class="emc-change positive">${ANALYTICS_DATA.resolutionProgress.slaCompliance}% SLA</div>
        </div>
        <div class="executive-metric-card">
          <div class="emc-icon">😊</div>
          <div class="emc-value">${ANALYTICS_DATA.citizenEngagement.satisfactionRate}%</div>
          <div class="emc-label">Citizen Satisfaction</div>
          <div class="emc-change positive">↑ 5% improvement</div>
        </div>
        <div class="executive-metric-card">
          <div class="emc-icon">⚡</div>
          <div class="emc-value">${ANALYTICS_DATA.resolutionProgress.avgResolutionTime}h</div>
          <div class="emc-label">Avg Resolution Time</div>
          <div class="emc-change positive">↓ 8% faster</div>
        </div>
      </div>

      <!-- Category Breakdown -->
      <div class="executive-section">
        <h3 class="executive-section-title">Complaint Distribution by Category</h3>
        <div class="category-breakdown">
          ${ANALYTICS_DATA.complaintDistribution.byCategory.map(c => `
            <div class="category-breakdown-item">
              <div class="cbi-header">
                <span class="cbi-category">${c.category}</span>
                <span class="cbi-count">${c.count.toLocaleString()}</span>
              </div>
              <div class="cbi-bar">
                <div class="cbi-fill" style="width:${c.percentage}%;background:${c.color}"></div>
              </div>
              <div class="cbi-percentage">${c.percentage}%</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Department Performance -->
      <div class="executive-section">
        <h3 class="executive-section-title">Department Performance Overview</h3>
        <div class="department-performance-table">
          <table class="executive-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Issues</th>
                <th>Resolved</th>
                <th>Avg Time</th>
                <th>Satisfaction</th>
              </tr>
            </thead>
            <tbody>
              ${ANALYTICS_DATA.departmentPerformance.map(d => `
                <tr>
                  <td>${d.department}</td>
                  <td>${d.issues}</td>
                  <td>${d.resolved}</td>
                  <td>${d.avgTime}h</td>
                  <td><span class="satisfaction-score" style="color:${d.satisfaction >= 85 ? '#10B981' : d.satisfaction >= 75 ? '#06B6D4' : '#F59E0B'}">${d.satisfaction}%</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Key Insights -->
      <div class="executive-section">
        <h3 class="executive-section-title">Key AI Insights</h3>
        <div class="key-insights">
          <div class="key-insight-card">
            <div class="kic-icon">🔥</div>
            <div class="kic-content">
              <div class="kic-title">Critical Alert</div>
              <div class="kic-text">Road infrastructure in Sector 7 requires immediate attention - 45% increase predicted</div>
            </div>
          </div>
          <div class="key-insight-card">
            <div class="kic-icon">✨</div>
            <div class="kic-content">
              <div class="kic-title">Positive Trend</div>
              <div class="kic-text">Ward 3 showing 23% improvement in complaint reduction over last 30 days</div>
            </div>
          </div>
          <div class="key-insight-card">
            <div class="kic-icon">⚠️</div>
            <div class="kic-content">
              <div class="kic-title">Risk Warning</div>
              <div class="kic-text">Water supply disruptions in Block C following 14-day recurring pattern</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recommendations -->
      <div class="executive-section">
        <h3 class="executive-section-title">Executive Recommendations</h3>
        <div class="executive-recommendations">
          <div class="executive-rec priority-critical">
            <div class="erc-priority">CRITICAL</div>
            <div class="erc-content">
              <div class="erc-title">Deploy emergency road repair team to Sector 7</div>
              <div class="erc-impact">Expected to address 47 high-priority complaints and reduce accident risk by 40%</div>
            </div>
          </div>
          <div class="executive-rec priority-high">
            <div class="erc-priority">HIGH</div>
            <div class="erc-content">
              <div class="erc-title">Schedule preventive maintenance for water pumps in Block C</div>
              <div class="erc-impact">Will prevent recurring disruptions affecting 8,000 residents</div>
            </div>
          </div>
          <div class="executive-rec priority-medium">
            <div class="erc-priority">MEDIUM</div>
            <div class="erc-content">
              <div class="erc-title">Allocate additional medical staff to Ward 1 health centre</div>
              <div class="erc-impact">Will resolve overcrowding affecting 312 citizens</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ===== CHART RENDERING FUNCTIONS =====

function renderBarChart(data) {
  const max = Math.max(...data.map(d => d.count));
  return `
    <div class="bar-chart-container">
      ${data.map(d => `
        <div class="bar-chart-item">
          <div class="bar-chart-bar" style="height:${(d.count/max)*100}%;background:${d.color}"></div>
          <div class="bar-chart-label">${d.category}</div>
          <div class="bar-chart-value">${d.count}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderLineChart(data) {
  const maxComplaints = Math.max(...data.complaints);
  const points = data.complaints.map((val, i) => {
    const x = (i / (data.labels.length - 1)) * 100;
    const y = 100 - ((val / maxComplaints) * 100);
    return `${x},${y}`;
  }).join(' ');
  
  return `
    <div class="line-chart-container">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <polyline points="${points}" fill="none" stroke="#4F46E5" stroke-width="2" vector-effect="non-scaling-stroke"/>
        ${data.complaints.map((val, i) => {
          const x = (i / (data.labels.length - 1)) * 100;
          const y = 100 - ((val / maxComplaints) * 100);
          return `<circle cx="${x}" cy="${y}" r="3" fill="#4F46E5"/>`;
        }).join('')}
      </svg>
      <div class="line-chart-labels">
        ${data.labels.map(l => `<span>${l}</span>`).join('')}
      </div>
    </div>
  `;
}

function renderHeatmap() {
  const wards = [
    { id: 1, x: 0, y: 0, intensity: 30 },
    { id: 2, x: 1, y: 0, intensity: 45 },
    { id: 3, x: 2, y: 0, intensity: 25 },
    { id: 4, x: 0, y: 1, intensity: 60 },
    { id: 5, x: 1, y: 1, intensity: 85 },
    { id: 6, x: 2, y: 1, intensity: 40 },
    { id: 7, x: 0, y: 2, intensity: 95 },
    { id: 8, x: 1, y: 2, intensity: 55 },
    { id: 9, x: 2, y: 2, intensity: 35 }
  ];
  
  return `
    <div class="heatmap-grid">
      ${wards.map(w => `
        <div class="heatmap-cell" style="background:rgba(239,68,68,${w.intensity/100})">
          <div class="hc-label">Ward ${w.id}</div>
          <div class="hc-intensity">${w.intensity}%</div>
        </div>
      `).join('')}
    </div>
    <div class="heatmap-legend">
      <div class="legend-item">
        <div class="legend-color" style="background:rgba(239,68,68,0.2)"></div>
        <span>Low</span>
      </div>
      <div class="legend-item">
        <div class="legend-color" style="background:rgba(239,68,68,0.5)"></div>
        <span>Medium</span>
      </div>
      <div class="legend-item">
        <div class="legend-color" style="background:rgba(239,68,68,0.8)"></div>
        <span>High</span>
      </div>
      <div class="legend-item">
        <div class="legend-color" style="background:rgba(239,68,68,1)"></div>
        <span>Critical</span>
      </div>
    </div>
  `;
}

function renderPerformanceCard(title, value, color) {
  return `
    <div class="performance-card">
      <div class="pc-header">
        <div class="pc-title">${title}</div>
        <div class="pc-value" style="color:${color}">${value}</div>
      </div>
      ${renderCircularProgress(value, 80, 6)}
    </div>
  `;
}

function animateCount(element, target) {
  let current = 0;
  const increment = target / 50;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 30);
}

// ===== PAGE RENDERERS =====

function renderCitizenPage(page, main) {
  if (page === 'dashboard') {
    main.innerHTML = `
      <div class="page-header">
        <h1 class="page-title">Welcome back, Toka</h1>
        <p class="page-subtitle">Your voice matters. Track your issues and see the impact you're making.</p>
      </div>
      
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-card-glow" style="background:#4F46E5"></div>
          <div class="kpi-label">Total Issues</div>
          <div class="kpi-value">5</div>
          <div class="kpi-change up">↑ 2 this month</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-glow" style="background:#10B981"></div>
          <div class="kpi-label">Resolved</div>
          <div class="kpi-value">3</div>
          <div class="kpi-change up">60% success rate</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-glow" style="background:#06B6D4"></div>
          <div class="kpi-label">In Progress</div>
          <div class="kpi-value">1</div>
          <div class="kpi-change">Active now</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-glow" style="background:#F59E0B"></div>
          <div class="kpi-label">Impact Score</div>
          <div class="kpi-value">847</div>
          <div class="kpi-change up">↑ 12% this week</div>
        </div>
      </div>

      <div class="content-grid">
        <div class="card">
          <div class="card-header">
            <div class="card-title">
              <span class="card-title-icon">📋</span>
              My Issues
            </div>
            <button class="btn btn-primary btn-sm" onclick="openSubmitModal()">+ New Issue</button>
          </div>
          <div class="card-body">
            <div class="issue-list">
              ${ISSUES.slice(0, 4).map(issue => `
                <div class="issue-item" onclick="viewIssueDetail('${issue.id}')">
                  <div class="issue-cat-dot" style="background:${issue.catColor}"></div>
                  <div class="issue-content">
                    <div class="issue-title">${issue.title}</div>
                    <div class="issue-meta">
                      <span class="issue-loc">📍 ${issue.ward}</span>
                      <span>•</span>
                      <span>${issue.date}</span>
                      <span>•</span>
                      ${statusBadge(issue.status)}
                    </div>
                  </div>
                  <div class="issue-actions">
                    ${priorityBadge(issue.priority)}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title">
              <span class="card-title-icon">🤖</span>
              AI Insights
            </div>
          </div>
          <div class="card-body">
            <div class="ai-insight">
              <div class="ai-insight-icon">💡</div>
              <div>
                <div class="ai-insight-label">AI Recommendation</div>
                <div class="ai-insight-text">Your recent road issue has been categorized as high-priority. Similar issues in your area are typically resolved within 7 days.</div>
              </div>
            </div>
            <div class="ai-insight">
              <div class="ai-insight-icon">📊</div>
              <div>
                <div class="ai-insight-label">Impact Analysis</div>
                <div class="ai-insight-text">Your issues have helped improve infrastructure for 1,247 citizens in your ward.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (page === 'submit') {
    renderSubmitPage(main);
  } else if (page === 'my-issues') {
    renderMyIssuesPage(main);
  } else if (page === 'ai-reports') {
    renderAIReportsPage(main);
  } else if (page === 'track') {
    renderTrackStatus(main);
  } else if (page === 'community') {
    renderCommunityPage(main);
  } else if (page === 'notifications') {
    renderNotificationsPage(main);
  } else if (page === 'profile') {
    renderProfilePage(main);
  } else {
    main.innerHTML = `<div class="page-header"><h1 class="page-title">${page.charAt(0).toUpperCase() + page.slice(1)}</h1><p class="page-subtitle">Coming soon.</p></div>`;
  }
}

function renderMPPage(page, main) {
  if (page === 'live-monitoring') {
    renderLiveMonitoringCenter(main);
  } else if (page === 'daily-briefing') {
    renderAIDailyBriefing(main);
  } else if (page === 'presentation-mode') {
    renderExecutivePresentationMode(main);
  } else if (page === 'report-center') {
    renderAIReportCenter(main);
  } else if (page === 'smart-search') {
    renderSmartSearch(main);
  } else if (page === 'mission-control') {
    renderAIMissionControl(main);
  } else if (page === 'national-intelligence') {
    renderNationalIntelligenceCenter(main);
  } else if (page === 'knowledge-hub') {
    renderAIKnowledgeHub(main);
  } else if (page === 'voice-assistant') {
    renderVoiceAssistant(main);
  } else if (page === 'profile') {
    renderProfilePage(main);
  } else if (page === 'settings') {
    renderSystemSettings(main);
  } else {
    main.innerHTML = `<div class="page-header"><h1 class="page-title">${page.charAt(0).toUpperCase() + page.slice(1)}</h1><p class="page-subtitle">Coming soon.</p></div>`;
  }
}

function renderAdminPage(page, main) {
  if (page === 'dashboard') {
    renderAdminDashboard(main);
  } else if (page === 'ai-center') {
    renderAIIntelligenceCenter(main);
  } else if (page === 'mps') {
    renderMPManagement(main);
  } else if (page === 'ai-monitor') {
    renderAIMonitor(main);
  } else if (page === 'analytics') {
    renderAnalytics(main);
  } else if (page === 'audit') {
    renderAuditLogs(main);
  } else if (page === 'settings') {
    renderSystemSettings(main);
  } else if (page === 'reports') {
    renderReportsCenter(main);
  } else if (page === 'users') {
    renderUserManagement(main);
  } else if (page === 'profile') {
    renderProfilePage(main);
  } else {
    main.innerHTML = `<div class="page-header"><h1 class="page-title">${page.charAt(0).toUpperCase() + page.slice(1)}</h1><p class="page-subtitle">Coming soon.</p></div>`;
  }
}

function renderMPDashboard(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">MP Dashboard</h1>
      <p class="page-subtitle">AI-powered constituency overview and priority intelligence</p>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-card-glow" style="background:#4F46E5"></div>
        <div class="kpi-label">Constituency Health Score</div>
        <div class="kpi-value">${CONSTITUENCY_HEALTH_SCORE.overall}</div>
        <div class="kpi-change up">↑ 3% from last month</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card-glow" style="background:#EF4444"></div>
        <div class="kpi-label">Critical Issues</div>
        <div class="kpi-value">23</div>
        <div class="kpi-change down">↓ 5 from yesterday</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card-glow" style="background:#10B981"></div>
        <div class="kpi-label">Issues Resolved</div>
        <div class="kpi-value">847</div>
        <div class="kpi-change up">↑ 12% this month</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card-glow" style="background:#06B6D4"></div>
        <div class="kpi-label">AI Confidence</div>
        <div class="kpi-value">94.2%</div>
        <div class="kpi-change up">↑ 0.8% accuracy</div>
      </div>
    </div>

    <div class="content-grid-3">
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">📊</span>
            Constituency Health Score
          </div>
        </div>
        <div class="card-body">
          <div class="health-score-container">
            ${renderCircularProgress(CONSTITUENCY_HEALTH_SCORE.overall, 140, 10)}
            <div class="health-score-labels">
              <div class="hsl-item">
                <span class="hsl-label">Infrastructure</span>
                <span class="hsl-value">${CONSTITUENCY_HEALTH_SCORE.infrastructure}</span>
              </div>
              <div class="hsl-item">
                <span class="hsl-label">Healthcare</span>
                <span class="hsl-value">${CONSTITUENCY_HEALTH_SCORE.healthcare}</span>
              </div>
              <div class="hsl-item">
                <span class="hsl-label">Education</span>
                <span class="hsl-value">${CONSTITUENCY_HEALTH_SCORE.education}</span>
              </div>
              <div class="hsl-item">
                <span class="hsl-label">Sanitation</span>
                <span class="hsl-value">${CONSTITUENCY_HEALTH_SCORE.sanitation}</span>
              </div>
              <div class="hsl-item">
                <span class="hsl-label">Public Safety</span>
                <span class="hsl-value">${CONSTITUENCY_HEALTH_SCORE.publicSafety}</span>
              </div>
              <div class="hsl-item">
                <span class="hsl-label">Water Supply</span>
                <span class="hsl-value">${CONSTITUENCY_HEALTH_SCORE.waterSupply}</span>
              </div>
              <div class="hsl-item">
                <span class="hsl-label">Electricity</span>
                <span class="hsl-value">${CONSTITUENCY_HEALTH_SCORE.electricity}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">🎯</span>
            AI Insight Cards
          </div>
        </div>
        <div class="card-body">
          <div class="ai-insights-grid">
            ${renderAIInsightCard(AI_INSIGHTS.mostCriticalIssue, 'critical')}
            ${renderAIInsightCard(AI_INSIGHTS.fastestGrowingProblem, 'growing')}
            ${renderAIInsightCard(AI_INSIGHTS.highestImpactComplaint, 'impact')}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">📈</span>
            Today's AI Insights
          </div>
        </div>
        <div class="card-body">
          <div class="today-insights">
            ${TODAY_AI_INSIGHTS.slice(0, 3).map((insight, i) => renderTodayInsight(insight, i)).join('')}
          </div>
        </div>
      </div>
    </div>

    <div class="content-grid">
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">💡</span>
            AI Recommendation Center
          </div>
        </div>
        <div class="card-body">
          <div class="ai-recommendations">
            ${AI_RECOMMENDATIONS.slice(0, 3).map((rec, i) => renderAIRecommendationCard(rec, i)).join('')}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">📋</span>
            Recent Activity
          </div>
        </div>
        <div class="card-body">
          ${activityFeed(ACTIVITIES)}
        </div>
      </div>
    </div>
  `;
}

function renderAIIntelligenceCenter(main) {
  const data = AI_INTELLIGENCE_CENTER_DATA;
  
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">AI Intelligence Center</h1>
      <p class="page-subtitle">Comprehensive overview of AI performance, learning progress, and system intelligence</p>
    </div>

    <div class="content-grid-3">
      <div class="card ai-center-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">⚡</span>
            Overall AI Status
          </div>
        </div>
        <div class="card-body">
          <div class="aic-status-grid">
            <div class="aic-status-item">
              <div class="aic-status-label">Status</div>
              <div class="aic-status-value aic-active">${data.overallStatus.status}</div>
            </div>
            <div class="aic-status-item">
              <div class="aic-status-label">Uptime</div>
              <div class="aic-status-value">${data.overallStatus.uptime}</div>
            </div>
            <div class="aic-status-item">
              <div class="aic-status-label">Last Update</div>
              <div class="aic-status-value">${data.overallStatus.lastUpdate}</div>
            </div>
            <div class="aic-status-item">
              <div class="aic-status-label">Model Version</div>
              <div class="aic-status-value">${data.overallStatus.modelVersion}</div>
            </div>
            <div class="aic-status-item">
              <div class="aic-status-label">Processing Speed</div>
              <div class="aic-status-value">${data.overallStatus.processingSpeed}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="card ai-center-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">🧠</span>
            AI Learning Progress
          </div>
        </div>
        <div class="card-body">
          <div class="aic-learning-grid">
            <div class="aic-learning-item">
              <div class="aic-learning-label">Total Processed</div>
              <div class="aic-learning-value">${data.learningProgress.totalProcessed.toLocaleString()}</div>
            </div>
            <div class="aic-learning-item">
              <div class="aic-learning-label">Accuracy Rate</div>
              <div class="aic-learning-value">${data.learningProgress.accuracyRate}%</div>
            </div>
            <div class="aic-learning-item">
              <div class="aic-learning-label">Categories Learned</div>
              <div class="aic-learning-value">${data.learningProgress.categoriesLearned}</div>
            </div>
            <div class="aic-learning-item">
              <div class="aic-learning-label">Patterns Detected</div>
              <div class="aic-learning-value">${data.learningProgress.patternsDetected}</div>
            </div>
            <div class="aic-learning-item">
              <div class="aic-learning-label">Confidence Score</div>
              <div class="aic-learning-value">${data.learningProgress.confidenceScore}%</div>
            </div>
          </div>
        </div>
      </div>

      <div class="card ai-center-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">📊</span>
            Analysis Statistics
          </div>
        </div>
        <div class="card-body">
          <div class="aic-analysis-grid">
            <div class="aic-analysis-item">
              <div class="aic-analysis-label">Today Processed</div>
              <div class="aic-analysis-value">${data.analysisStats.todayProcessed}</div>
            </div>
            <div class="aic-analysis-item">
              <div class="aic-analysis-label">Pending Analysis</div>
              <div class="aic-analysis-value">${data.analysisStats.pendingAnalysis}</div>
            </div>
            <div class="aic-analysis-item">
              <div class="aic-analysis-label">Avg Processing Time</div>
              <div class="aic-analysis-value">${data.analysisStats.averageProcessingTime}</div>
            </div>
            <div class="aic-analysis-item">
              <div class="aic-analysis-label">Auto Categorized</div>
              <div class="aic-analysis-value">${data.analysisStats.autoCategorized}%</div>
            </div>
            <div class="aic-analysis-item">
              <div class="aic-analysis-label">Human Review Required</div>
              <div class="aic-analysis-value">${data.analysisStats.humanReviewRequired}%</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="content-grid">
      <div class="card ai-center-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">📋</span>
            Complaint Intelligence
          </div>
        </div>
        <div class="card-body">
          <div class="aic-complaint-grid">
            <div class="aic-complaint-item">
              <div class="aic-complaint-label">Total Complaints</div>
              <div class="aic-complaint-value">${data.complaintIntelligence.totalComplaints.toLocaleString()}</div>
            </div>
            <div class="aic-complaint-item">
              <div class="aic-complaint-label">Resolved</div>
              <div class="aic-complaint-value aic-success">${data.complaintIntelligence.resolved.toLocaleString()}</div>
            </div>
            <div class="aic-complaint-item">
              <div class="aic-complaint-label">In Progress</div>
              <div class="aic-complaint-value aic-progress">${data.complaintIntelligence.inProgress.toLocaleString()}</div>
            </div>
            <div class="aic-complaint-item">
              <div class="aic-complaint-label">Pending</div>
              <div class="aic-complaint-value aic-pending">${data.complaintIntelligence.pending.toLocaleString()}</div>
            </div>
            <div class="aic-complaint-item">
              <div class="aic-complaint-label">Avg Resolution Time</div>
              <div class="aic-complaint-value">${data.complaintIntelligence.avgResolutionTime}</div>
            </div>
            <div class="aic-complaint-item">
              <div class="aic-complaint-label">Satisfaction Rate</div>
              <div class="aic-complaint-value">${data.complaintIntelligence.satisfactionRate}%</div>
            </div>
          </div>
        </div>
      </div>

      <div class="card ai-center-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">📈</span>
            Trend Intelligence
          </div>
        </div>
        <div class="card-body">
          <div class="aic-trend-grid">
            <div class="aic-trend-section">
              <div class="aic-trend-section-label">Rising Trends</div>
              <div class="aic-trend-tags">
                ${data.trendIntelligence.risingTrends.map(t => `<span class="aic-trend-tag aic-rising">${t}</span>`).join('')}
              </div>
            </div>
            <div class="aic-trend-section">
              <div class="aic-trend-section-label">Declining Trends</div>
              <div class="aic-trend-tags">
                ${data.trendIntelligence.decliningTrends.map(t => `<span class="aic-trend-tag aic-declining">${t}</span>`).join('')}
              </div>
            </div>
            <div class="aic-trend-metrics">
              <div class="aic-trend-metric">
                <span class="aic-trend-metric-label">Seasonal Patterns</span>
                <span class="aic-trend-metric-value">${data.trendIntelligence.seasonalPatterns}</span>
              </div>
              <div class="aic-trend-metric">
                <span class="aic-trend-metric-label">Anomaly Detected</span>
                <span class="aic-trend-metric-value ${data.trendIntelligence.anomalyDetected ? 'aic-warning' : 'aic-ok'}">${data.trendIntelligence.anomalyDetected ? 'Yes' : 'No'}</span>
              </div>
              <div class="aic-trend-metric">
                <span class="aic-trend-metric-label">Predicted Volume</span>
                <span class="aic-trend-metric-value">${data.trendIntelligence.predictedVolume}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="content-grid">
      <div class="card ai-center-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">⚠️</span>
            Risk Intelligence
          </div>
        </div>
        <div class="card-body">
          <div class="aic-risk-grid">
            <div class="aic-risk-item aic-critical">
              <div class="aic-risk-label">Critical Issues</div>
              <div class="aic-risk-value">${data.riskIntelligence.criticalIssues}</div>
            </div>
            <div class="aic-risk-item aic-high">
              <div class="aic-risk-label">High Priority</div>
              <div class="aic-risk-value">${data.riskIntelligence.highPriority}</div>
            </div>
            <div class="aic-risk-item aic-medium">
              <div class="aic-risk-label">Medium Priority</div>
              <div class="aic-risk-value">${data.riskIntelligence.mediumPriority}</div>
            </div>
            <div class="aic-risk-item aic-low">
              <div class="aic-risk-label">Low Priority</div>
              <div class="aic-risk-value">${data.riskIntelligence.lowPriority}</div>
            </div>
            <div class="aic-risk-summary">
              <div class="aic-risk-summary-item">
                <span class="aic-risk-summary-label">Emergency Risk</span>
                <span class="aic-risk-summary-value">${data.riskIntelligence.emergencyRisk}</span>
              </div>
              <div class="aic-risk-summary-item">
                <span class="aic-risk-summary-label">Risk Trend</span>
                <span class="aic-risk-summary-value">${data.riskIntelligence.riskTrend}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card ai-center-card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">🏗️</span>
            Development Intelligence
          </div>
        </div>
        <div class="card-body">
          <div class="aic-development-grid">
            <div class="aic-development-score">
              <div class="aic-development-score-label">Overall Development Score</div>
              ${renderCircularProgress(data.developmentIntelligence.overallScore, 100, 8)}
            </div>
            <div class="aic-development-metrics">
              <div class="aic-development-metric">
                <span class="aic-dm-label">Infrastructure</span>
                <span class="aic-dm-value">${data.developmentIntelligence.infrastructureScore}</span>
              </div>
              <div class="aic-development-metric">
                <span class="aic-dm-label">Healthcare</span>
                <span class="aic-dm-value">${data.developmentIntelligence.healthcareScore}</span>
              </div>
              <div class="aic-development-metric">
                <span class="aic-dm-label">Education</span>
                <span class="aic-dm-value">${data.developmentIntelligence.educationScore}</span>
              </div>
              <div class="aic-development-metric">
                <span class="aic-dm-label">Sanitation</span>
                <span class="aic-dm-value">${data.developmentIntelligence.sanitationScore}</span>
              </div>
              <div class="aic-development-metric">
                <span class="aic-dm-label">Public Safety</span>
                <span class="aic-dm-value">${data.developmentIntelligence.publicSafetyScore}</span>
              </div>
            </div>
            <div class="aic-development-trend">
              <div class="aic-development-trend-item">
                <span class="aic-dt-label">Development Trend</span>
                <span class="aic-dt-value aic-positive">${data.developmentIntelligence.developmentTrend}</span>
              </div>
              <div class="aic-development-trend-item">
                <span class="aic-dt-label">Projected Growth</span>
                <span class="aic-dt-value">${data.developmentIntelligence.projectedGrowth}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderAICopilot(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">AI Copilot</h1>
      <p class="page-subtitle">Your intelligent government advisor providing real-time insights and recommendations</p>
    </div>

    <div class="ai-copilot-container">
      <div class="ai-copilot-sidebar">
        <div class="aicop-section">
          <div class="aicop-section-title">📊 Important Observations</div>
          <div class="aicop-observation">
            <div class="aicop-observation-text">Road infrastructure complaints have increased by 23% in Ward 7 and Ward 12 over the past 48 hours.</div>
            <div class="aicop-observation-time">2 hours ago</div>
          </div>
          <div class="aicop-observation">
            <div class="aicop-observation-text">Water supply disruptions show a recurring 14-day pattern in Block C, suggesting maintenance schedule issues.</div>
            <div class="aicop-observation-time">5 hours ago</div>
          </div>
          <div class="aicop-observation">
            <div class="aicop-observation-text">Citizen satisfaction in Ward 3 improved by 15% after recent water supply resolution.</div>
            <div class="aicop-observation-time">1 day ago</div>
          </div>
        </div>

        <div class="aicop-section">
          <div class="aicop-section-title">🔍 Hidden Insights</div>
          <div class="aicop-insight">
            <div class="aicop-insight-text">Sector 7 Market area is generating 23% of all complaints despite representing only 8% of the constituency population.</div>
            <div class="aicop-insight-type">Pattern Anomaly</div>
          </div>
          <div class="aicop-insight">
            <div class="aicop-insight-text">Healthcare complaints spike on Mondays, suggesting weekend accumulation of issues.</div>
            <div class="aicop-insight-type">Temporal Pattern</div>
          </div>
        </div>

        <div class="aicop-section">
          <div class="aicop-section-title">💡 Development Suggestions</div>
          <div class="aicop-suggestion">
            <div class="aicop-suggestion-text">Consider implementing a preventive maintenance schedule for water pumps to reduce recurring disruptions.</div>
            <div class="aicop-suggestion-priority">High Impact</div>
          </div>
          <div class="aicop-suggestion">
            <div class="aicop-suggestion-text">Deploy mobile health clinics to areas with high healthcare complaint density.</div>
            <div class="aicop-suggestion-priority">Medium Impact</div>
          </div>
        </div>
      </div>

      <div class="ai-copilot-main">
        <div class="aicop-warnings">
          <div class="aicop-warning aicop-critical">
            <div class="aicop-warning-icon">⚠️</div>
            <div class="aicop-warning-content">
              <div class="aicop-warning-title">Risk Warning</div>
              <div class="aicop-warning-text">47 high-priority road issues in Sector 7 pose immediate safety risks. Accident probability increased by 40%.</div>
            </div>
          </div>
          <div class="aicop-warning aicop-high">
            <div class="aicop-warning-icon">🔥</div>
            <div class="aicop-warning-content">
              <div class="aicop-warning-title">Urgent Attention</div>
              <div class="aicop-warning-text">Hospital overcrowding in Ward 1 is affecting 312 citizens with wait times exceeding 4 hours.</div>
            </div>
          </div>
        </div>

        <div class="aicop-opportunities">
          <div class="aicop-opportunity">
            <div class="aicop-opportunity-icon">🎯</div>
            <div class="aicop-opportunity-content">
              <div class="aicop-opportunity-title">Opportunity Recommendation</div>
              <div class="aicop-opportunity-text">The successful water supply resolution model in Ward 3 can be replicated across other wards for consistent improvement.</div>
              <div class="aicop-opportunity-action">View Implementation Plan →</div>
            </div>
          </div>
        </div>

        <div class="aicop-executive">
          <div class="aicop-executive-title">👔 Executive Advice</div>
          <div class="aicop-executive-content">
            <div class="aicop-executive-item">
              <div class="aicop-executive-priority">CRITICAL</div>
              <div class="aicop-executive-text">Prioritize road repairs in Sector 7. This single action will address 47 high-priority complaints and reduce accident risk significantly.</div>
            </div>
            <div class="aicop-executive-item">
              <div class="aicop-executive-priority">HIGH</div>
              <div class="aicop-executive-text">Allocate additional medical staff to Ward 1 health centre. This will resolve the overcrowding issue affecting 312 citizens.</div>
            </div>
            <div class="aicop-executive-item">
              <div class="aicop-executive-priority">MEDIUM</div>
              <div class="aicop-executive-text">Review and optimize water pump maintenance schedules to prevent recurring disruptions in Block C.</div>
            </div>
          </div>
        </div>

        <div class="aicop-summary">
          <div class="aicop-summary-title">📋 AI-Generated Summary</div>
          <div class="aicop-summary-content">
            <p>Based on comprehensive analysis of 1,284 active complaints and historical patterns, your constituency is showing positive development momentum with an overall health score of 78. However, immediate attention is required for road infrastructure in Sector 7 and healthcare capacity in Ward 1. The AI recommends prioritizing these two issues, which will address 359 citizen complaints and significantly improve safety and healthcare access.</p>
            <p><strong>Recommended Immediate Actions:</strong></p>
            <ul>
              <li>Deploy emergency road repair team to Sector 7 (Priority 1)</li>
              <li>Allocate additional medical staff to Ward 1 health centre (Priority 2)</li>
              <li>Review water pump maintenance schedules (Priority 3)</li>
            </ul>
            <p><strong>Expected Impact:</strong> These actions will improve citizen satisfaction by an estimated 12% and reduce critical issues by 40% within 30 days.</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderAIReportsPage(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">AI Intelligence Reports</h1>
      <p class="page-subtitle">Detailed AI-generated analysis for each of your submitted issues</p>
    </div>

    <div class="ai-reports-list">
      ${ISSUES.map(issue => {
        const report = generateAIReport(issue);
        return `
          <div class="ai-report-card" onclick="viewAIReport('${issue.id}')">
            <div class="arc-header">
              <div class="arc-id">${issue.id}</div>
              <div class="arc-title">${issue.title}</div>
              <div class="arc-score" style="color:${report.priorityScore >= 80 ? '#EF4444' : report.priorityScore >= 60 ? '#F59E0B' : '#10B981'}">
                Priority Score: ${report.priorityScore}
              </div>
            </div>
            <div class="arc-summary">${report.executiveSummary.substring(0, 150)}...</div>
            <div class="arc-meta">
              <span class="arc-meta-item">🤖 ${report.aiConfidenceScore}% AI Confidence</span>
              <span class="arc-meta-item">👥 ${report.estimatedCitizensAffected} Citizens Affected</span>
              <span class="arc-meta-item">⏱️ ${report.estimatedResolutionTimeline}</span>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function viewAIReport(issueId) {
  const issue = ISSUES.find(i => i.id === issueId);
  if (!issue) return;
  
  const report = generateAIReport(issue);
  
  const content = `
    <div class="ai-report-detail">
      <div class="ard-header">
        <div class="ard-id">${issue.id}</div>
        <div class="ard-title">${issue.title}</div>
        <div class="ard-score-badge" style="background:${report.priorityScore >= 80 ? '#EF4444' : report.priorityScore >= 60 ? '#F59E0B' : '#10B981'}">
          Priority Score: ${report.priorityScore}/100
        </div>
      </div>

      <div class="ard-section">
        <div class="ard-section-title">Executive Summary</div>
        <div class="ard-section-content">${report.executiveSummary}</div>
      </div>

      <div class="ard-grid">
        <div class="ard-grid-item">
          <div class="ard-grid-label">Problem Category</div>
          <div class="ard-grid-value">${report.problemCategory}</div>
        </div>
        <div class="ard-grid-item">
          <div class="ard-grid-label">Subcategory</div>
          <div class="ard-grid-value">${report.subcategory}</div>
        </div>
        <div class="ard-grid-item">
          <div class="ard-grid-label">Severity Level</div>
          <div class="ard-grid-value">${report.severityLevel}</div>
        </div>
        <div class="ard-grid-item">
          <div class="ard-grid-label">AI Confidence Score</div>
          <div class="ard-grid-value">${report.aiConfidenceScore}%</div>
        </div>
        <div class="ard-grid-item">
          <div class="ard-grid-label">Estimated Citizens Affected</div>
          <div class="ard-grid-value">${report.estimatedCitizensAffected.toLocaleString()}</div>
        </div>
        <div class="ard-grid-item">
          <div class="ard-grid-label">Suggested Department</div>
          <div class="ard-grid-value">${report.suggestedGovernmentDepartment}</div>
        </div>
      </div>

      <div class="ard-section">
        <div class="ard-section-title">Impact Analysis</div>
        <div class="ard-impact-grid">
          <div class="ard-impact-item">
            <div class="ard-impact-label">Short-Term Impact</div>
            <div class="ard-impact-content">${report.shortTermImpact}</div>
          </div>
          <div class="ard-impact-item">
            <div class="ard-impact-label">Long-Term Impact</div>
            <div class="ard-impact-content">${report.longTermImpact}</div>
          </div>
        </div>
      </div>

      <div class="ard-section">
        <div class="ard-section-title">Root Cause Analysis</div>
        <div class="ard-section-content">${report.rootCauseAnalysis}</div>
      </div>

      <div class="ard-section">
        <div class="ard-section-title">Recommended Immediate Actions</div>
        <div class="ard-actions-list">
          ${report.recommendedImmediateActions.map(action => `<div class="ard-action-item">✓ ${action}</div>`).join('')}
        </div>
      </div>

      <div class="ard-section">
        <div class="ard-section-title">Long-Term Development Plan</div>
        <div class="ard-actions-list">
          ${report.longTermDevelopmentPlan.map(action => `<div class="ard-action-item">📋 ${action}</div>`).join('')}
        </div>
      </div>

      <div class="ard-section">
        <div class="ard-section-title">Expected Benefits After Resolution</div>
        <div class="ard-actions-list">
          ${report.expectedBenefitsAfterResolution.map(benefit => `<div class="ard-action-item">✓ ${benefit}</div>`).join('')}
        </div>
      </div>

      <div class="ard-section">
        <div class="ard-section-title">Estimated Resolution Timeline</div>
        <div class="ard-section-content">${report.estimatedResolutionTimeline}</div>
      </div>

      <div class="ard-section">
        <div class="ard-section-title">AI-Generated Action Plan</div>
        <div class="ard-action-plan">
          <div class="ard-phase">
            <div class="ard-phase-title">Phase 1: ${report.aiGeneratedActionPlan.phase1.title}</div>
            <div class="ard-phase-actions">
              ${report.aiGeneratedActionPlan.phase1.actions.map(action => `<div class="ard-phase-action">• ${action}</div>`).join('')}
            </div>
          </div>
          <div class="ard-phase">
            <div class="ard-phase-title">Phase 2: ${report.aiGeneratedActionPlan.phase2.title}</div>
            <div class="ard-phase-actions">
              ${report.aiGeneratedActionPlan.phase2.actions.map(action => `<div class="ard-phase-action">• ${action}</div>`).join('')}
            </div>
          </div>
          <div class="ard-phase">
            <div class="ard-phase-title">Phase 3: ${report.aiGeneratedActionPlan.phase3.title}</div>
            <div class="ard-phase-actions">
              ${report.aiGeneratedActionPlan.phase3.actions.map(action => `<div class="ard-phase-action">• ${action}</div>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="ard-section">
        <div class="ard-section-title">AI Timeline</div>
        <div class="ard-timeline">
          ${renderAITimeline(issue)}
        </div>
      </div>

      <div class="ard-actions">
        <button class="btn btn-primary" onclick="previewReport('${issue.id}')">👁️ Preview Report</button>
        <button class="btn btn-secondary" onclick="downloadReport('${issue.id}')">📥 Download PDF</button>
      </div>
    </div>
  `;
  
  openModal('AI Intelligence Report', content);
}

function previewReport(issueId) {
  const issue = ISSUES.find(i => i.id === issueId);
  if (!issue) return;
  
  const report = generateAIReport(issue);
  const previewWindow = window.open('', '_blank', 'width=800,height=600');
  previewWindow.document.write(`
    <html>
    <head>
      <title>AI Intelligence Report - ${issue.id}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; background: #f5f5f5; }
        .report-container { background: white; padding: 40px; max-width: 800px; margin: 0 auto; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .report-header { border-bottom: 3px solid #4F46E5; padding-bottom: 20px; margin-bottom: 30px; }
        .report-title { font-size: 24px; font-weight: bold; color: #333; }
        .report-id { color: #666; margin-top: 10px; }
        .report-section { margin-bottom: 25px; }
        .section-title { font-size: 18px; font-weight: bold; color: #4F46E5; margin-bottom: 15px; }
        .section-content { line-height: 1.6; color: #444; }
        .report-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin: 20px 0; }
        .grid-item { padding: 10px; background: #f9f9f9; border-radius: 5px; }
        .grid-label { font-weight: bold; color: #666; font-size: 12px; }
        .grid-value { color: #333; font-size: 14px; margin-top: 5px; }
      </style>
    </head>
    <body>
      <div class="report-container">
        <div class="report-header">
          <div class="report-title">AI Intelligence Report</div>
          <div class="report-id">${issue.id} - ${issue.title}</div>
        </div>
        <div class="report-section">
          <div class="section-title">Executive Summary</div>
          <div class="section-content">${report.executiveSummary}</div>
        </div>
        <div class="report-grid">
          <div class="grid-item">
            <div class="grid-label">Problem Category</div>
            <div class="grid-value">${report.problemCategory}</div>
          </div>
          <div class="grid-item">
            <div class="grid-label">Subcategory</div>
            <div class="grid-value">${report.subcategory}</div>
          </div>
          <div class="grid-item">
            <div class="grid-label">Severity Level</div>
            <div class="grid-value">${report.severityLevel}</div>
          </div>
          <div class="grid-item">
            <div class="grid-label">Priority Score</div>
            <div class="grid-value">${report.priorityScore}/100</div>
          </div>
          <div class="grid-item">
            <div class="grid-label">AI Confidence Score</div>
            <div class="grid-value">${report.aiConfidenceScore}%</div>
          </div>
          <div class="grid-item">
            <div class="grid-label">Estimated Citizens Affected</div>
            <div class="grid-value">${report.estimatedCitizensAffected.toLocaleString()}</div>
          </div>
        </div>
        <div class="report-section">
          <div class="section-title">Recommended Immediate Actions</div>
          <div class="section-content">
            <ul>
              ${report.recommendedImmediateActions.map(action => `<li>${action}</li>`).join('')}
            </ul>
          </div>
        </div>
        <div class="report-section">
          <div class="section-title">Expected Benefits After Resolution</div>
          <div class="section-content">
            <ul>
              ${report.expectedBenefitsAfterResolution.map(benefit => `<li>${benefit}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    </body>
    </html>
  `);
  previewWindow.document.close();
}

function downloadReport(issueId) {
  const issue = ISSUES.find(i => i.id === issueId);
  if (!issue) return;
  
  const report = generateAIReport(issue);
  const reportContent = `
AI INTELLIGENCE REPORT
======================
Issue ID: ${issue.id}
Title: ${issue.title}
Generated: ${new Date().toLocaleDateString()}

EXECUTIVE SUMMARY
-----------------
${report.executiveSummary}

PROBLEM DETAILS
---------------
Category: ${report.problemCategory}
Subcategory: ${report.subcategory}
Severity Level: ${report.severityLevel}
Priority Score: ${report.priorityScore}/100
AI Confidence Score: ${report.aiConfidenceScore}%
Estimated Citizens Affected: ${report.estimatedCitizensAffected.toLocaleString()}

IMPACT ANALYSIS
---------------
Short-Term Impact: ${report.shortTermImpact}
Long-Term Impact: ${report.longTermImpact}

ROOT CAUSE ANALYSIS
-------------------
${report.rootCauseAnalysis}

RECOMMENDED IMMEDIATE ACTIONS
-----------------------------
${report.recommendedImmediateActions.map((action, i) => `${i + 1}. ${action}`).join('\n')}

EXPECTED BENEFITS
-----------------
${report.expectedBenefitsAfterResolution.map((benefit, i) => `${i + 1}. ${benefit}`).join('\n')}

ESTIMATED RESOLUTION TIMELINE
------------------------------
${report.estimatedResolutionTimeline}

AI-GENERATED ACTION PLAN
------------------------
Phase 1: ${report.aiGeneratedActionPlan.phase1.title}
${report.aiGeneratedActionPlan.phase1.actions.map(action => `- ${action}`).join('\n')}

Phase 2: ${report.aiGeneratedActionPlan.phase2.title}
${report.aiGeneratedActionPlan.phase2.actions.map(action => `- ${action}`).join('\n')}

Phase 3: ${report.aiGeneratedActionPlan.phase3.title}
${report.aiGeneratedActionPlan.phase3.actions.map(action => `- ${action}`).join('\n')}

---
Generated by JanVoice AI Decision Intelligence Platform
  `;
  
  const blob = new Blob([reportContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `AI_Report_${issue.id}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function renderAIInbox(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">AI Priority Inbox</h1>
      <p class="page-subtitle">AI-curated issues ranked by urgency, impact, and feasibility</p>
    </div>

    <div class="ai-inbox-filters">
      <button class="btn btn-primary btn-sm">All Issues</button>
      <button class="btn btn-secondary btn-sm">Critical</button>
      <button class="btn btn-secondary btn-sm">High Priority</button>
      <button class="btn btn-secondary btn-sm">Medium Priority</button>
      <button class="btn btn-secondary btn-sm">Low Priority</button>
    </div>

    <div class="ai-inbox-list">
      ${ISSUES.map((issue, index) => {
        const report = generateAIReport(issue);
        return `
          <div class="ai-inbox-item" onclick="viewAIReport('${issue.id}')">
            <div class="aii-rank">${index + 1}</div>
            <div class="aii-content">
              <div class="aii-header">
                <div class="aii-id">${issue.id}</div>
                <div class="aii-title">${issue.title}</div>
                <div class="aii-priority" style="background:${report.priorityScore >= 80 ? '#EF4444' : report.priorityScore >= 60 ? '#F59E0B' : '#10B981'}">
                  ${report.severityLevel}
                </div>
              </div>
              <div class="aii-meta">
                <span class="aii-meta-item">📍 ${issue.ward}</span>
                <span class="aii-meta-item">👥 ${report.estimatedCitizensAffected} affected</span>
                <span class="aii-meta-item">🤖 ${report.aiConfidenceScore}% confidence</span>
                <span class="aii-meta-item">⏱️ ${report.estimatedResolutionTimeline}</span>
              </div>
              <div class="aii-summary">${report.executiveSummary.substring(0, 200)}...</div>
              <div class="aii-dept">🏛️ ${report.suggestedGovernmentDepartment}</div>
            </div>
            <div class="aii-score">
              <div class="aii-score-value">${report.priorityScore}</div>
              <div class="aii-score-label">AI Score</div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderSubmitPage(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Submit New Issue</h1>
      <p class="page-subtitle">Report a problem in your constituency. Our AI will automatically categorize and prioritize it.</p>
    </div>

    <div class="submit-form-container">
      <div class="card">
        <div class="card-body">
          <form class="submit-form">
            <div class="form-group">
              <label class="form-label">Issue Title *</label>
              <input type="text" class="form-control" placeholder="Brief description of the issue" required>
            </div>
            <div class="form-group">
              <label class="form-label">Category *</label>
              <select class="form-control" required>
                <option value="">Select category</option>
                <option value="infrastructure">Infrastructure</option>
                <option value="electricity">Electricity</option>
                <option value="water">Water Supply</option>
                <option value="sanitation">Sanitation</option>
                <option value="healthcare">Healthcare</option>
                <option value="education">Education</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Location *</label>
              <input type="text" class="form-control" placeholder="Ward, sector, or specific location" required>
            </div>
            <div class="form-group">
              <label class="form-label">Detailed Description *</label>
              <textarea class="form-control" rows="5" placeholder="Provide detailed information about the issue" required></textarea>
            </div>
            <div class="form-group">
              <label class="form-label">Attach Photo (Optional)</label>
              <input type="file" class="form-control" accept="image/*">
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary">Submit Issue</button>
              <button type="button" class="btn btn-secondary" onclick="loadPage('dashboard')">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;
}

function renderMyIssuesPage(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">My Issues</h1>
      <p class="page-subtitle">Track all issues you've submitted and their resolution status</p>
    </div>

    <div class="my-issues-list">
      ${ISSUES.map(issue => {
        const report = generateAIReport(issue);
        return `
          <div class="my-issue-card" onclick="viewAIReport('${issue.id}')">
            <div class="mic-header">
              <div class="mic-id">${issue.id}</div>
              <div class="mic-title">${issue.title}</div>
              ${statusBadge(issue.status)}
            </div>
            <div class="mic-body">
              <div class="mic-description">${issue.desc}</div>
              <div class="mic-meta">
                <span class="mic-meta-item">📍 ${issue.ward}</span>
                <span class="mic-meta-item">📅 ${issue.date}</span>
                <span class="mic-meta-item">👥 ${issue.votes} votes</span>
              </div>
            </div>
            <div class="mic-footer">
              <div class="mic-ai-badge">🤖 AI Score: ${report.priorityScore}</div>
              <div class="mic-timeline">${renderAITimeline(issue)}</div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderAdminGraph() {
  const data = [
    { label: 'Jan', value: 1200 },
    { label: 'Feb', value: 1450 },
    { label: 'Mar', value: 1800 },
    { label: 'Apr', value: 2100 },
    { label: 'May', value: 1950 },
    { label: 'Jun', value: 2400 },
  ];
  const colors = ['#4F46E5', '#06B6D4', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];
  return barChart(data, colors);
}

function renderAdminDashboard(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">System Overview</h1>
      <p class="page-subtitle">Admin dashboard for platform-wide monitoring and control</p>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-card-glow" style="background:#4F46E5"></div>
        <div class="kpi-label">Total Users</div>
        <div class="kpi-value">2,847</div>
        <div class="kpi-change up">↑ 12% this month</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card-glow" style="background:#10B981"></div>
        <div class="kpi-label">Active MPs</div>
        <div class="kpi-value">127</div>
        <div class="kpi-change up">↑ 5 new this week</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card-glow" style="background:#06B6D4"></div>
        <div class="kpi-label">System Uptime</div>
        <div class="kpi-value">99.8%</div>
        <div class="kpi-change">Stable</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card-glow" style="background:#F59E0B"></div>
        <div class="kpi-label">Pending Reviews</div>
        <div class="kpi-value">23</div>
        <div class="kpi-change down">↓ 8 from yesterday</div>
      </div>
    </div>

    <div class="content-grid">
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">📊</span>
            System Statistics
          </div>
        </div>
        <div class="card-body">
          ${renderAdminGraph()}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">📈</span>
            Platform Statistics
          </div>
        </div>
        <div class="card-body">
          <div class="admin-stats-grid">
            <div class="admin-stat-item">
              <div class="admin-stat-label">Total Issues Processed</div>
              <div class="admin-stat-value">12,847</div>
            </div>
            <div class="admin-stat-item">
              <div class="admin-stat-label">AI Accuracy Rate</div>
              <div class="admin-stat-value">98.7%</div>
            </div>
            <div class="admin-stat-item">
              <div class="admin-stat-label">Avg Processing Time</div>
              <div class="admin-stat-value">0.8s</div>
            </div>
            <div class="admin-stat-item">
              <div class="admin-stat-label">Active Sessions</div>
              <div class="admin-stat-value">347</div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">🤖</span>
            AI Model Status
          </div>
        </div>
        <div class="card-body">
          <div class="ai-model-status">
            <div class="ams-item">
              <span class="ams-label">Model Version</span>
              <span class="ams-value">v3.2.1</span>
            </div>
            <div class="ams-item">
              <span class="ams-label">Last Training</span>
              <span class="ams-value">2 days ago</span>
            </div>
            <div class="ams-item">
              <span class="ams-label">Categories Learned</span>
              <span class="ams-value">47</span>
            </div>
          </div>
          ${renderAIModelGraph()}
        </div>
      </div>
    </div>
  `;
}

function renderAIModelGraph() {
  const data = [
    { label: 'Infrastructure', value: 85 },
    { label: 'Healthcare', value: 92 },
    { label: 'Education', value: 88 },
    { label: 'Water', value: 90 },
    { label: 'Electricity', value: 87 },
  ];
  const colors = ['#4F46E5', '#06B6D4', '#10B981', '#F59E0B', '#EF4444'];
  return barChart(data, colors);
}

function inviteUser() {
  const content = `
    <form class="invite-form" onsubmit="handleInviteSubmit(event)">
      <div class="form-group">
        <label class="form-label">Email Address *</label>
        <input type="email" class="form-control" placeholder="user@example.com" required>
      </div>
      <div class="form-group">
        <label class="form-label">Full Name *</label>
        <input type="text" class="form-control" placeholder="John Doe" required>
      </div>
      <div class="form-group">
        <label class="form-label">Role *</label>
        <select class="form-control" required>
          <option value="">Select role</option>
          <option value="citizen">Citizen</option>
          <option value="mp">Member of Parliament</option>
          <option value="admin">Administrator</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Constituency (for MPs)</label>
        <input type="text" class="form-control" placeholder="e.g., Lucknow East">
      </div>
      <div class="form-group">
        <label class="form-label">Personal Message (Optional)</label>
        <textarea class="form-control" rows="3" placeholder="Add a personal message to the invitation..."></textarea>
      </div>
      <div class="form-actions">
        <button type="submit" class="btn btn-primary">Send Invitation</button>
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      </div>
    </form>
  `;
  openModal('Invite New User', content);
}

function handleInviteSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const email = form.querySelector('input[type="email"]').value;
  const name = form.querySelector('input[type="text"]').value;
  const role = form.querySelector('select').value;
  
  alert(`Invitation sent successfully to ${email}!\n\nName: ${name}\nRole: ${role}\n\nThey will receive an email with registration instructions.`);
  closeModal();
}

function renderUserManagement(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">User Management</h1>
      <p class="page-subtitle">Manage platform users, roles, and permissions</p>
      <button class="btn btn-primary" onclick="inviteUser()">+ Invite User</button>
    </div>

    <div class="user-management-grid">
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">👥</span>
            Active Users
          </div>
        </div>
        <div class="card-body">
          <div class="user-list">
            <div class="user-item">
              <div class="user-avatar" style="background: linear-gradient(135deg,#4F46E5,#7C3AED)">TN</div>
              <div class="user-info">
                <div class="user-name">Toka Nani</div>
                <div class="user-role">Team Lead</div>
              </div>
              <div class="user-status">Active</div>
            </div>
            <div class="user-item">
              <div class="user-avatar" style="background: linear-gradient(135deg,#06B6D4,#0EA5E9)">RK</div>
              <div class="user-info">
                <div class="user-name">Rajesh Kumar</div>
                <div class="user-role">MP, Lucknow East</div>
              </div>
              <div class="user-status">Active</div>
            </div>
            <div class="user-item">
              <div class="user-avatar" style="background: linear-gradient(135deg,#10B981,#059669)">AM</div>
              <div class="user-info">
                <div class="user-name">Anita Mehta</div>
                <div class="user-role">System Administrator</div>
              </div>
              <div class="user-status">Active</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderMPManagement(main) {
  main.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">MP Management</h1>
      <p class="page-subtitle">Manage Members of Parliament and their constituencies</p>
      <button class="btn btn-primary" onclick="registerNewMP()">+ Register New MP</button>
    </div>

    <div class="mp-management-grid">
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span class="card-title-icon">🏛️</span>
            Active MPs
          </div>
        </div>
        <div class="card-body">
          <div class="user-list">
            <div class="user-item">
              <div class="user-avatar" style="background: linear-gradient(135deg,#06B6D4,#0EA5E9)">TN</div>
              <div class="user-info">
                <div class="user-name">Toka Nani</div>
                <div class="user-role">MP, Lucknow East</div>
              </div>
              <div class="user-status">Active</div>
            </div>
            <div class="user-item">
              <div class="user-avatar" style="background: linear-gradient(135deg,#8B5CF6,#EC4899)">SK</div>
              <div class="user-info">
                <div class="user-name">Suresh Kumar</div>
                <div class="user-role">MP, Varanasi</div>
              </div>
              <div class="user-status">Active</div>
            </div>
            <div class="user-item">
              <div class="user-avatar" style="background: linear-gradient(135deg,#F59E0B,#EF4444)">PS</div>
              <div class="user-info">
                <div class="user-name">Priya Singh</div>
                <div class="user-role">MP, Kanpur</div>
              </div>
              <div class="user-status">Active</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function registerNewMP() {
  // Create a sample registration document
  const documentContent = `
MEMBER OF PARLIAMENT REGISTRATION FORM
========================================

Government of India
Ministry of Parliamentary Affairs

REGISTRATION DETAILS
--------------------
Registration Date: ${new Date().toLocaleDateString()}
Registration ID: MP-${Date.now().toString().slice(-6)}

PERSONAL INFORMATION
--------------------
Full Name: [Enter Full Name]
Date of Birth: [Enter DOB]
Gender: [Select Gender]
Father's Name: [Enter Father's Name]
Mother's Name: [Enter Mother's Name]
Permanent Address: [Enter Permanent Address]
Contact Number: [Enter Contact Number]
Email Address: [Enter Email Address]

CONSTITUENCY INFORMATION
-----------------------
Constituency Name: [Enter Constituency Name]
State/UT: [Enter State/UT]
Parliamentary Type: [Lok Sabha / Rajya Sabha]
Term Start Date: [Enter Term Start Date]
Political Party: [Enter Political Party]

EDUCATIONAL QUALIFICATIONS
-------------------------
Highest Qualification: [Enter Qualification]
University/Institution: [Enter Institution]
Year of Passing: [Enter Year]

DECLARATION
-----------
I hereby declare that the information provided above is true and correct to the best of my knowledge and belief.

Signature: ______________________
Date: ______________________

FOR OFFICIAL USE ONLY
---------------------
Verification Status: [Pending/Verified]
Verified By: [Officer Name]
Verification Date: [Enter Date]
Approved By: [Approving Authority]
Approval Date: [Enter Date]

---
This document is generated by JanVoice AI Decision Intelligence Platform
For official use only. Any unauthorized reproduction is prohibited.
  `;

  const blob = new Blob([documentContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'MP_Registration_Form.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  alert('MP Registration Form document has been downloaded. Please fill it out and submit to the appropriate authority.');
}

function openSubmitModal() {
  const content = `
    <form class="submit-form">
      <div class="form-group">
        <label class="form-label">Issue Title *</label>
        <input type="text" class="form-control" placeholder="Brief description" required>
      </div>
      <div class="form-group">
        <label class="form-label">Category *</label>
        <select class="form-control" required>
          <option value="">Select category</option>
          <option value="infrastructure">Infrastructure</option>
          <option value="electricity">Electricity</option>
          <option value="water">Water Supply</option>
          <option value="sanitation">Sanitation</option>
          <option value="healthcare">Healthcare</option>
          <option value="education">Education</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Location *</label>
        <input type="text" class="form-control" placeholder="Ward or sector" required>
      </div>
      <div class="form-group">
        <label class="form-label">Description *</label>
        <textarea class="form-control" rows="4" placeholder="Detailed description" required></textarea>
      </div>
      <div class="form-actions">
        <button type="submit" class="btn btn-primary">Submit</button>
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      </div>
    </form>
  `;
  openModal('Submit New Issue', content);
}

function viewIssueDetail(issueId) {
  viewAIReport(issueId);
}

function createParticleBackground() {
  let container = document.getElementById('particle-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'particle-container';
    container.className = 'particle-container';
    document.body.prepend(container);
  } else {
    container.innerHTML = '';
  }

  const particleCount = window.innerWidth < 768 ? 30 : 60;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const size = Math.random() * 4 + 1;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.top = Math.random() * 100 + 'vh';
    particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
    particle.style.animationDelay = (Math.random() * 5) + 's';
    container.appendChild(particle);
  }
}
