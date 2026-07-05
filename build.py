import os

out = open("janvoice-ai.html", "w", encoding="utf-8")

def w(s):
    out.write(s)


w("""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>JanVoice AI &mdash; Smart Governance Platform</title>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@500;600;700;800;900&display=swap" rel="stylesheet"/>
<style>
""")

w("""
/* =====================================================
   JANVOICE AI — PREMIUM DASHBOARD CSS
   ===================================================== */

/* === RESET & BASE === */
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --p:#6366f1;--pd:#4f46e5;--pl:#818cf8;--pll:#c7d2fe;
  --cy:#06b6d4;--te:#14b8a6;
  --gr:#10b981;--ye:#f59e0b;--or:#f97316;--re:#ef4444;--pi:#ec4899;--pu:#8b5cf6;
  --bg:#07071a;--bg2:#0c0c24;--bg3:#11112e;--bg4:#161640;
  --card:rgba(255,255,255,.035);--cardh:rgba(255,255,255,.06);
  --bo:rgba(255,255,255,.07);--bo2:rgba(255,255,255,.13);
  --t1:#f1f5f9;--t2:#cbd5e1;--t3:#94a3b8;--t4:#64748b;
  --sw:256px;--th:60px;
  --tr:.22s cubic-bezier(.4,0,.2,1);
  --sh:0 4px 24px rgba(0,0,0,.45);
  --shg:0 0 40px rgba(99,102,241,.18);
}
html{scroll-behavior:smooth}
body{font-family:'Inter',system-ui,sans-serif;background:var(--bg);color:var(--t1);line-height:1.55;overflow-x:hidden;font-size:14px}
a{text-decoration:none;color:inherit}
ul{list-style:none}
input,button,select,textarea{font-family:inherit;outline:none}
img{max-width:100%}
::-webkit-scrollbar{width:4px;height:4px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:rgba(99,102,241,.4);border-radius:4px}

/* === LAYOUT === */
.app{display:flex;min-height:100vh;position:relative}

/* === SIDEBAR === */
.sidebar{
  width:var(--sw);min-height:100vh;position:fixed;left:0;top:0;z-index:300;
  background:rgba(11,11,30,.97);border-right:1px solid var(--bo);
  backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);
  display:flex;flex-direction:column;
  transition:transform var(--tr),width var(--tr);
  overflow:hidden;
}
.sidebar.collapsed{width:64px}
.sidebar.collapsed .sb-label,.sidebar.collapsed .sb-badge,
.sidebar.collapsed .sb-section,.sidebar.collapsed .sb-brand-text,
.sidebar.collapsed .sb-footer-info,.sidebar.collapsed .portal-switcher-labels{display:none}
.sidebar.collapsed .sb-item{justify-content:center;padding:10px}
.sidebar.collapsed .sb-item-icon{margin:0}

/* Sidebar Brand */
.sb-brand{display:flex;align-items:center;gap:10px;padding:18px 16px 14px;border-bottom:1px solid var(--bo);flex-shrink:0}
.sb-logo{width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,#4f46e5,#06b6d4);display:flex;align-items:center;justify-content:center;flex-shrink:0}
.sb-logo svg{width:18px;height:18px;color:#fff}
.sb-brand-text h1{font-family:'Plus Jakarta Sans',sans-serif;font-size:15px;font-weight:800;color:var(--t1);line-height:1.1}
.sb-brand-text span{font-size:10px;color:var(--t3);font-weight:500;letter-spacing:.4px}

/* Portal Switcher */
.portal-tabs{display:flex;gap:4px;padding:10px 12px;border-bottom:1px solid var(--bo);flex-shrink:0}
.ptab{flex:1;padding:6px 4px;border-radius:8px;border:1px solid transparent;background:none;cursor:pointer;color:var(--t4);font-size:11px;font-weight:600;display:flex;flex-direction:column;align-items:center;gap:2px;transition:all var(--tr)}
.ptab-icon{font-size:14px}
.ptab:hover{color:var(--t2);background:var(--card)}
.ptab.active{background:rgba(99,102,241,.15);color:var(--pl);border-color:rgba(99,102,241,.3)}

/* Nav */
.sb-nav{flex:1;padding:8px;overflow-y:auto;display:flex;flex-direction:column;gap:1px}
.sb-section{font-size:10px;font-weight:700;color:var(--t4);text-transform:uppercase;letter-spacing:.8px;padding:10px 8px 4px;margin-top:4px}
.sb-item{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:10px;cursor:pointer;color:var(--t3);font-size:13px;font-weight:500;transition:all var(--tr);border:1px solid transparent;position:relative;user-select:none}
.sb-item:hover{background:var(--card);color:var(--t2)}
.sb-item.active{background:rgba(99,102,241,.14);color:var(--pl);border-color:rgba(99,102,241,.22)}
.sb-item.active::before{content:'';position:absolute;left:0;top:20%;height:60%;width:3px;background:var(--pl);border-radius:0 3px 3px 0}
.sb-item-icon{width:18px;height:18px;flex-shrink:0;opacity:.75}
.sb-item.active .sb-item-icon,.sb-item:hover .sb-item-icon{opacity:1}
.sb-badge{margin-left:auto;background:rgba(239,68,68,.18);color:#fca5a5;border:1px solid rgba(239,68,68,.3);font-size:10px;font-weight:700;padding:1px 6px;border-radius:100px;flex-shrink:0}
.sb-badge.new{background:rgba(99,102,241,.2);color:var(--pl);border-color:rgba(99,102,241,.35)}

/* Sidebar Footer */
.sb-footer{padding:12px;border-top:1px solid var(--bo);flex-shrink:0}
.sb-user{display:flex;align-items:center;gap:10px;padding:8px;border-radius:10px;cursor:pointer;transition:all var(--tr)}
.sb-user:hover{background:var(--card)}
.sb-avatar{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:#fff;flex-shrink:0}
.sb-footer-info strong{display:block;font-size:12px;font-weight:700;color:var(--t1)}
.sb-footer-info span{font-size:11px;color:var(--t4)}
""")

w("""
/* === TOPBAR === */
.topbar{
  position:fixed;top:0;left:var(--sw);right:0;height:var(--th);z-index:200;
  background:rgba(7,7,26,.92);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
  border-bottom:1px solid var(--bo);
  display:flex;align-items:center;gap:12px;padding:0 20px;
  transition:left var(--tr);
}
.topbar.sb-collapsed{left:64px}
.tb-toggle{width:34px;height:34px;border-radius:8px;background:var(--card);border:1px solid var(--bo);color:var(--t3);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all var(--tr);flex-shrink:0}
.tb-toggle:hover{background:var(--cardh);color:var(--t1)}
.tb-toggle svg{width:16px;height:16px}
.tb-breadcrumb{display:flex;align-items:center;gap:6px;font-size:13px}
.tb-bc-portal{color:var(--t3);font-weight:500}
.tb-bc-sep{color:var(--t4)}
.tb-bc-page{color:var(--t1);font-weight:600}
.tb-search{flex:1;max-width:360px;margin-left:16px;display:flex;align-items:center;gap:8px;background:var(--card);border:1px solid var(--bo);border-radius:10px;padding:0 12px;height:36px;transition:all var(--tr)}
.tb-search:focus-within{border-color:rgba(99,102,241,.5);background:var(--cardh);box-shadow:0 0 0 3px rgba(99,102,241,.08)}
.tb-search svg{width:14px;height:14px;color:var(--t4);flex-shrink:0}
.tb-search input{background:none;border:none;color:var(--t1);font-size:13px;width:100%}
.tb-search input::placeholder{color:var(--t4)}
.tb-right{display:flex;align-items:center;gap:8px;margin-left:auto}
.tb-btn{width:34px;height:34px;border-radius:8px;background:var(--card);border:1px solid var(--bo);color:var(--t3);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all var(--tr);position:relative}
.tb-btn:hover{background:var(--cardh);color:var(--t1)}
.tb-btn svg{width:16px;height:16px}
.tb-notif-dot{position:absolute;top:5px;right:5px;width:8px;height:8px;border-radius:50%;background:var(--re);border:2px solid var(--bg);animation:notifPulse 2s ease-in-out infinite}
@keyframes notifPulse{0%,100%{box-shadow:0 0 0 0 rgba(239,68,68,.6)}50%{box-shadow:0 0 0 6px rgba(239,68,68,0)}}
.tb-user{display:flex;align-items:center;gap:8px;padding:4px 12px 4px 4px;background:var(--card);border:1px solid var(--bo);border-radius:100px;cursor:pointer;transition:all var(--tr)}
.tb-user:hover{background:var(--cardh)}
.tb-user-av{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#fff}
.tb-user-name{font-size:12px;font-weight:600;color:var(--t1)}

/* === MAIN === */
.main{margin-left:var(--sw);margin-top:var(--th);min-height:calc(100vh - var(--th));padding:24px;transition:margin-left var(--tr);background:var(--bg)}
.main.sb-collapsed{margin-left:64px}

/* === PAGE HEADER === */
.ph{margin-bottom:24px}
.ph-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:4px}
.ph-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:22px;font-weight:800;color:var(--t1);display:flex;align-items:center;gap:10px}
.ph-title-icon{font-size:20px}
.ph-subtitle{font-size:13px;color:var(--t4);margin-top:4px}
.ph-actions{display:flex;gap:8px;align-items:center}

/* === BUTTONS === */
.btn{display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;transition:all var(--tr);border:1px solid transparent;white-space:nowrap}
.btn svg{width:14px;height:14px}
.btn-p{background:linear-gradient(135deg,var(--pd),var(--pu));color:#fff;box-shadow:0 4px 15px rgba(99,102,241,.3)}
.btn-p:hover{transform:translateY(-1px);box-shadow:0 6px 20px rgba(99,102,241,.4)}
.btn-g{background:var(--card);border-color:var(--bo);color:var(--t2)}
.btn-g:hover{background:var(--cardh);border-color:var(--bo2);color:var(--t1)}
.btn-success{background:rgba(16,185,129,.15);border-color:rgba(16,185,129,.3);color:#34d399}
.btn-danger{background:rgba(239,68,68,.15);border-color:rgba(239,68,68,.3);color:#fca5a5}
.btn-sm{padding:5px 12px;font-size:12px}
.btn-lg{padding:12px 24px;font-size:14px}
.btn-full{width:100%;justify-content:center}
.btn-icon{width:34px;height:34px;padding:0;justify-content:center;border-radius:8px}

/* === KPI CARDS === */
.kpi-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:20px}
.kpi{background:var(--card);border:1px solid var(--bo);border-radius:16px;padding:18px;position:relative;overflow:hidden;transition:all var(--tr);cursor:default}
.kpi:hover{background:var(--cardh);border-color:var(--bo2);transform:translateY(-2px);box-shadow:var(--sh)}
.kpi-glow{position:absolute;top:-30px;right:-30px;width:120px;height:120px;border-radius:50%;opacity:.25;pointer-events:none;filter:blur(30px)}
.kpi-icon-wrap{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;margin-bottom:14px}
.kpi-icon-wrap svg,.kpi-icon-wrap span{width:20px;height:20px;font-size:20px}
.kpi-label{font-size:11px;font-weight:600;color:var(--t4);text-transform:uppercase;letter-spacing:.6px;margin-bottom:6px}
.kpi-val{font-family:'Plus Jakarta Sans',sans-serif;font-size:28px;font-weight:800;color:var(--t1);line-height:1;margin-bottom:8px}
.kpi-change{font-size:11px;font-weight:600;display:flex;align-items:center;gap:4px}
.kpi-up{color:#34d399}.kpi-down{color:#fca5a5}.kpi-neutral{color:var(--t4)}
.kpi-bar{position:absolute;bottom:0;left:0;right:0;height:3px;border-radius:0 0 16px 16px}

/* === CARDS === */
.card{background:var(--card);border:1px solid var(--bo);border-radius:16px;overflow:hidden;transition:border-color var(--tr)}
.card:hover{border-color:var(--bo2)}
.card-h{display:flex;align-items:center;justify-content:space-between;padding:16px 18px;border-bottom:1px solid var(--bo)}
.card-h-title{font-size:14px;font-weight:700;display:flex;align-items:center;gap:8px;color:var(--t1)}
.card-h-icon{font-size:16px}
.card-h-actions{display:flex;gap:6px}
.card-b{padding:18px}
.card-f{padding:12px 18px;border-top:1px solid var(--bo);display:flex;align-items:center;justify-content:space-between}

/* === GRID LAYOUTS === */
.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px}
.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:16px}
.grid-21{display:grid;grid-template-columns:2fr 1fr;gap:16px;margin-bottom:16px}
.grid-12{display:grid;grid-template-columns:1fr 2fr;gap:16px;margin-bottom:16px}
.mb16{margin-bottom:16px}
.mb24{margin-bottom:24px}
""")

w("""
/* === BADGES & STATUS === */
.badge{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:100px;font-size:11px;font-weight:700}
.bd{width:6px;height:6px;border-radius:50%;background:currentColor}
.b-pending{background:rgba(245,158,11,.15);color:#fcd34d;border:1px solid rgba(245,158,11,.3)}
.b-progress{background:rgba(6,182,212,.15);color:#67e8f9;border:1px solid rgba(6,182,212,.3)}
.b-resolved{background:rgba(16,185,129,.15);color:#6ee7b7;border:1px solid rgba(16,185,129,.3)}
.b-critical{background:rgba(239,68,68,.15);color:#fca5a5;border:1px solid rgba(239,68,68,.3)}
.b-high{background:rgba(249,115,22,.12);color:#fb923c;border:1px solid rgba(249,115,22,.3)}
.b-medium{background:rgba(245,158,11,.12);color:#fcd34d;border:1px solid rgba(245,158,11,.3)}
.b-low{background:rgba(16,185,129,.12);color:#34d399;border:1px solid rgba(16,185,129,.3)}
.b-ai{background:rgba(139,92,246,.15);color:#c4b5fd;border:1px solid rgba(139,92,246,.3)}

/* === ISSUE CARDS === */
.issue-list{display:flex;flex-direction:column;gap:8px}
.issue-card{background:rgba(255,255,255,.025);border:1px solid var(--bo);border-radius:12px;padding:14px;transition:all var(--tr);cursor:pointer;position:relative;overflow:hidden}
.issue-card:hover{background:var(--card);border-color:rgba(99,102,241,.3);transform:translateX(3px)}
.issue-card::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;border-radius:3px 0 0 3px}
.ic-critical::before{background:var(--re)}
.ic-high::before{background:var(--or)}
.ic-medium::before{background:var(--ye)}
.ic-low::before{background:var(--gr)}
.issue-card-top{display:flex;align-items:flex-start;gap:10px;margin-bottom:8px}
.issue-cat-icon{width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0}
.issue-info{flex:1;min-width:0}
.issue-title{font-size:13px;font-weight:600;color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:3px}
.issue-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.issue-meta-item{display:flex;align-items:center;gap:3px;font-size:11px;color:var(--t4)}
.issue-meta-item svg{width:10px;height:10px;flex-shrink:0}
.issue-card-bottom{display:flex;align-items:center;justify-content:space-between;gap:8px}
.issue-ai-conf{display:flex;align-items:center;gap:5px;font-size:11px;color:var(--pl)}
.issue-ai-conf svg{width:12px;height:12px}
.issue-actions{display:flex;gap:4px}

/* === AI INSIGHT CARD === */
.ai-card{background:linear-gradient(135deg,rgba(99,102,241,.1),rgba(6,182,212,.06));border:1px solid rgba(99,102,241,.2);border-radius:14px;padding:16px;position:relative;overflow:hidden}
.ai-card::after{content:'AI';position:absolute;top:12px;right:14px;font-size:9px;font-weight:800;letter-spacing:1px;color:var(--pl);background:rgba(99,102,241,.15);border:1px solid rgba(99,102,241,.3);padding:2px 7px;border-radius:100px}
.ai-card-icon{font-size:24px;margin-bottom:8px}
.ai-card-label{font-size:10px;font-weight:700;color:var(--pl);text-transform:uppercase;letter-spacing:.6px;margin-bottom:4px}
.ai-card-text{font-size:13px;color:var(--t2);line-height:1.6}
.ai-card-val{font-family:'Plus Jakarta Sans',sans-serif;font-size:26px;font-weight:800;color:var(--t1);margin-top:4px}

/* === CHARTS === */
.bar-chart{display:flex;align-items:flex-end;gap:6px;height:140px;padding:0 2px}
.bar-col{display:flex;flex-direction:column;align-items:center;gap:5px;flex:1}
.bar-fill{width:100%;border-radius:5px 5px 0 0;min-height:3px;transition:height .8s cubic-bezier(.4,0,.2,1);position:relative;cursor:pointer}
.bar-fill::after{content:attr(data-val);position:absolute;top:-18px;left:50%;transform:translateX(-50%);font-size:10px;font-weight:700;color:var(--t3);white-space:nowrap;opacity:0;transition:opacity .2s}
.bar-fill:hover::after{opacity:1}
.bar-label{font-size:10px;color:var(--t4);text-align:center;white-space:nowrap}

.donut-wrap{display:flex;align-items:center;gap:20px}
.donut-svg{flex-shrink:0;position:relative}
.donut-inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.donut-inner-val{font-family:'Plus Jakarta Sans',sans-serif;font-size:20px;font-weight:800;color:var(--t1)}
.donut-inner-lbl{font-size:10px;color:var(--t4)}
.donut-legend{flex:1;display:flex;flex-direction:column;gap:8px}
.d-leg-row{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--t3)}
.d-leg-dot{width:9px;height:9px;border-radius:50%;flex-shrink:0}
.d-leg-val{margin-left:auto;font-weight:700;color:var(--t1)}

/* === ACTIVITY FEED === */
.act-feed{display:flex;flex-direction:column;gap:0}
.act-item{display:flex;gap:12px;padding:11px 0;border-bottom:1px solid rgba(255,255,255,.04)}
.act-item:last-child{border-bottom:none}
.act-left{display:flex;flex-direction:column;align-items:center;padding-top:3px}
.act-dot{width:9px;height:9px;border-radius:50%;flex-shrink:0}
.act-line{width:1px;flex:1;background:var(--bo);margin-top:5px;min-height:12px}
.act-item:last-child .act-line{display:none}
.act-text{font-size:12px;color:var(--t3);line-height:1.55}
.act-text strong{color:var(--t1)}
.act-time{font-size:11px;color:var(--t4);margin-top:2px}

/* === TABLE === */
.tbl-wrap{overflow-x:auto}
.tbl{width:100%;border-collapse:collapse}
.tbl th{padding:9px 13px;text-align:left;font-size:11px;font-weight:700;color:var(--t4);text-transform:uppercase;letter-spacing:.5px;border-bottom:1px solid var(--bo);white-space:nowrap}
.tbl td{padding:11px 13px;font-size:12px;color:var(--t3);border-bottom:1px solid rgba(255,255,255,.03);vertical-align:middle}
.tbl tr:last-child td{border-bottom:none}
.tbl tr:hover td{background:var(--card)}
.tbl-strong{font-weight:600;color:var(--t1) !important}
.tbl-id{font-size:11px;color:var(--t4) !important;font-family:monospace}

/* === FORM === */
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.form-group{margin-bottom:16px}
.form-label{display:block;font-size:12px;font-weight:600;color:var(--t3);margin-bottom:6px;letter-spacing:.2px}
.form-label .req{color:var(--re);margin-left:2px}
.inp{width:100%;padding:10px 13px;border-radius:9px;background:rgba(255,255,255,.05);border:1px solid var(--bo);color:var(--t1);font-size:13px;transition:all var(--tr)}
.inp:focus{border-color:rgba(99,102,241,.55);box-shadow:0 0 0 3px rgba(99,102,241,.1);background:rgba(255,255,255,.07)}
.inp::placeholder{color:var(--t4)}
textarea.inp{resize:vertical;min-height:90px}
select.inp{cursor:pointer;appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 10px center;background-size:14px;padding-right:34px}
select.inp option{background:var(--bg3)}
.form-hint{font-size:11px;color:var(--t4);margin-top:4px}
.form-row{display:flex;gap:12px;align-items:flex-end}

/* === LOADING SKELETON === */
.skel{background:linear-gradient(90deg,rgba(255,255,255,.04) 25%,rgba(255,255,255,.08) 50%,rgba(255,255,255,.04) 75%);background-size:200% 100%;animation:skelAnim 1.4s ease-in-out infinite;border-radius:8px}
@keyframes skelAnim{0%{background-position:200% 0}100%{background-position:-200% 0}}

/* === MODAL === */
.modal-ov{position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:500;opacity:0;pointer-events:none;transition:opacity .2s;backdrop-filter:blur(4px)}
.modal-ov.open{opacity:1;pointer-events:auto}
.modal{position:fixed;top:50%;left:50%;transform:translate(-50%,-48%);width:min(640px,94vw);max-height:88vh;overflow-y:auto;background:var(--bg3);border:1px solid rgba(99,102,241,.25);border-radius:20px;z-index:501;opacity:0;pointer-events:none;transition:all .25s;box-shadow:0 24px 80px rgba(0,0,0,.6)}
.modal.open{opacity:1;pointer-events:auto;transform:translate(-50%,-50%)}
.modal-hdr{display:flex;align-items:center;justify-content:space-between;padding:18px 22px;border-bottom:1px solid var(--bo);position:sticky;top:0;background:var(--bg3);z-index:1}
.modal-hdr h3{font-size:16px;font-weight:700}
.modal-close{width:30px;height:30px;border-radius:8px;background:var(--card);border:1px solid var(--bo);color:var(--t4);cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center;transition:all var(--tr)}
.modal-close:hover{background:rgba(239,68,68,.2);color:#fca5a5}
.modal-body{padding:22px}

/* === STEPPER === */
.stepper{display:flex;align-items:center;gap:0;margin-bottom:28px}
.step{display:flex;flex-direction:column;align-items:center;gap:5px;flex:1;position:relative}
.step-num{width:32px;height:32px;border-radius:50%;border:2px solid var(--bo);background:var(--card);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:var(--t4);transition:all .3s;z-index:1}
.step.done .step-num{background:var(--gr);border-color:var(--gr);color:#fff}
.step.active .step-num{background:var(--pd);border-color:var(--pl);color:#fff;box-shadow:0 0 0 4px rgba(99,102,241,.2)}
.step-lbl{font-size:10px;font-weight:600;color:var(--t4);white-space:nowrap}
.step.done .step-lbl,.step.active .step-lbl{color:var(--t1)}
.step::after{content:'';position:absolute;top:15px;left:calc(50% + 16px);right:calc(-50% + 16px);height:1px;background:var(--bo)}
.step:last-child::after{display:none}
.step.done::after{background:var(--gr)}

/* === UPLOAD AREA === */
.upload-area{border:2px dashed var(--bo);border-radius:14px;padding:32px;text-align:center;transition:all var(--tr);cursor:pointer;position:relative;overflow:hidden}
.upload-area:hover,.upload-area.drag-over{border-color:rgba(99,102,241,.5);background:rgba(99,102,241,.05)}
.upload-icon{font-size:36px;margin-bottom:10px}
.upload-title{font-size:14px;font-weight:700;color:var(--t1);margin-bottom:4px}
.upload-sub{font-size:12px;color:var(--t4)}
.upload-input{position:absolute;inset:0;opacity:0;cursor:pointer}
.upload-types{display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap}
.upload-type{padding:4px 10px;border-radius:6px;background:var(--card);border:1px solid var(--bo);font-size:11px;font-weight:600;color:var(--t3)}

/* === AI PROCESSING SCREEN === */
.ai-proc{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:340px;gap:0}
.ai-proc-orb{width:90px;height:90px;border-radius:50%;background:linear-gradient(135deg,rgba(99,102,241,.3),rgba(6,182,212,.3));display:flex;align-items:center;justify-content:center;font-size:36px;margin-bottom:20px;animation:orbPulse 2s ease-in-out infinite;position:relative}
.ai-proc-orb::before{content:'';position:absolute;inset:-8px;border-radius:50%;border:2px solid rgba(99,102,241,.25);animation:orbRing 2s linear infinite}
@keyframes orbPulse{0%,100%{transform:scale(1);box-shadow:0 0 30px rgba(99,102,241,.3)}50%{transform:scale(1.06);box-shadow:0 0 50px rgba(99,102,241,.5)}}
@keyframes orbRing{to{transform:rotate(360deg)}}
.ai-proc-title{font-family:'Plus Jakarta Sans',sans-serif;font-size:18px;font-weight:700;color:var(--t1);margin-bottom:6px;text-align:center}
.ai-proc-sub{font-size:13px;color:var(--t4);margin-bottom:24px;text-align:center}
.ai-steps{display:flex;flex-direction:column;gap:10px;width:100%;max-width:380px}
.ai-step-row{display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:10px;background:var(--card);border:1px solid var(--bo);font-size:13px;color:var(--t4);transition:all .3s}
.ai-step-row.active{background:rgba(99,102,241,.1);border-color:rgba(99,102,241,.3);color:var(--pl)}
.ai-step-row.done{background:rgba(16,185,129,.08);border-color:rgba(16,185,129,.25);color:#34d399}
.ai-step-icon{width:20px;height:20px;flex-shrink:0}
.ai-step-spin{width:14px;height:14px;border:2px solid rgba(99,102,241,.3);border-top-color:var(--pl);border-radius:50%;animation:spin .7s linear infinite;margin-left:auto}
.ai-step-check{color:#34d399;font-size:14px;margin-left:auto}
@keyframes spin{to{transform:rotate(360deg)}}

/* === AI REPORT === */
.report-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-bottom:16px}
.report-card{background:var(--card);border:1px solid var(--bo);border-radius:12px;padding:14px}
.report-card-label{font-size:10px;font-weight:700;color:var(--t4);text-transform:uppercase;letter-spacing:.6px;margin-bottom:4px}
.report-card-val{font-size:14px;font-weight:700;color:var(--t1)}
.report-card-sub{font-size:11px;color:var(--t4);margin-top:2px}
.severity-bar{height:8px;border-radius:100px;margin-top:8px;background:var(--bo);overflow:hidden}
.severity-fill{height:100%;border-radius:100px;transition:width 1s ease}
.conf-ring-wrap{display:flex;align-items:center;gap:14px;padding:16px;background:linear-gradient(135deg,rgba(99,102,241,.08),rgba(6,182,212,.06));border:1px solid rgba(99,102,241,.2);border-radius:14px;margin-bottom:12px}
.conf-ring{position:relative;width:72px;height:72px;flex-shrink:0}
.conf-ring-val{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:'Plus Jakarta Sans',sans-serif;font-size:16px;font-weight:800;color:var(--t1)}

/* === NOTIFICATION === */
.notif-item{display:flex;gap:12px;padding:12px;border-radius:12px;border:1px solid var(--bo);background:var(--card);margin-bottom:8px;transition:all var(--tr);cursor:pointer}
.notif-item:hover{background:var(--cardh);border-color:var(--bo2)}
.notif-item.unread{border-color:rgba(99,102,241,.25);background:rgba(99,102,241,.06)}
.notif-icon{width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
.notif-content{flex:1;min-width:0}
.notif-title{font-size:13px;font-weight:600;color:var(--t1);margin-bottom:2px}
.notif-desc{font-size:12px;color:var(--t3);line-height:1.5}
.notif-time{font-size:11px;color:var(--t4);margin-top:3px}
.notif-unread-dot{width:8px;height:8px;border-radius:50%;background:var(--pl);flex-shrink:0;margin-top:5px}

/* === ANIMATIONS === */
@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes scaleIn{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}
.anim-fade-up{animation:fadeUp .4s ease forwards}
.anim-fade-in{animation:fadeIn .3s ease forwards}
.anim-scale-in{animation:scaleIn .3s ease forwards}

/* === EMPTY STATE === */
.empty-state{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:48px 24px;text-align:center}
.empty-icon{font-size:48px;opacity:.3;margin-bottom:14px}
.empty-title{font-size:15px;font-weight:700;color:var(--t2);margin-bottom:6px}
.empty-sub{font-size:13px;color:var(--t4)}

/* === MISC === */
.divider{height:1px;background:var(--bo);margin:16px 0}
.tag{display:inline-flex;align-items:center;padding:3px 9px;border-radius:6px;font-size:11px;font-weight:600;background:var(--card);border:1px solid var(--bo);color:var(--t3);gap:4px}
.avatar{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:#fff;flex-shrink:0}
.progress-bar{height:6px;border-radius:100px;background:var(--bo);overflow:hidden}
.progress-fill{height:100%;border-radius:100px;transition:width .8s ease}
.text-gradient{background:linear-gradient(135deg,var(--pl),var(--cy));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}

/* === RESPONSIVE === */
@media(max-width:1280px){.kpi-grid{grid-template-columns:repeat(2,1fr)}.grid-21,.grid-12{grid-template-columns:1fr}}
@media(max-width:900px){.kpi-grid{grid-template-columns:repeat(2,1fr)}.grid-2,.grid-3{grid-template-columns:1fr}.form-grid{grid-template-columns:1fr}}
@media(max-width:768px){
  .sidebar{transform:translateX(-100%)}
  .sidebar.mob-open{transform:translateX(0)}
  .topbar,.main{left:0!important;margin-left:0!important}
  .topbar{left:0}
  .main{padding:16px 12px}
  .tb-search{display:none}
  .kpi-grid{grid-template-columns:1fr 1fr}
  .report-grid{grid-template-columns:1fr}
}
@media(max-width:480px){.kpi-grid{grid-template-columns:1fr}}
</style>
</head>
<body>
<div class="app">
""")

w("""
<!-- SIDEBAR -->
<aside class="sidebar" id="sidebar">
  <div class="sb-brand">
    <div class="sb-logo">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/>
      </svg>
    </div>
    <div class="sb-brand-text">
      <h1>JanVoice AI</h1>
      <span>Smart Governance</span>
    </div>
  </div>

  <div class="portal-tabs" id="portalTabs"></div>
  <nav class="sb-nav" id="sbNav"></nav>

  <div class="sb-footer">
    <div class="sb-user" id="sbUser">
      <div class="sb-avatar" id="sbAvatar">AK</div>
      <div class="sb-footer-info" id="sbInfo">
        <strong id="sbName">Amit Kumar</strong>
        <span id="sbRole">Citizen</span>
      </div>
    </div>
  </div>
</aside>

<!-- TOPBAR -->
<div class="topbar" id="topbar">
  <button class="tb-toggle" onclick="toggleSidebar()" aria-label="Toggle sidebar">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
    </svg>
  </button>
  <div class="tb-breadcrumb">
    <span class="tb-bc-portal" id="bcPortal">Citizen Portal</span>
    <span class="tb-bc-sep">&#8250;</span>
    <span class="tb-bc-page" id="bcPage">Dashboard</span>
  </div>
  <div class="tb-search">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
    <input type="text" placeholder="Search issues, wards, categories..." id="tbSearch"/>
  </div>
  <div class="tb-right">
    <button class="tb-btn" onclick="loadPage('notifications')" title="Notifications">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>
      <span class="tb-notif-dot"></span>
    </button>
    <div class="tb-user" id="tbUser">
      <div class="tb-user-av" id="tbAvatar">AK</div>
      <span class="tb-user-name" id="tbName">Amit Kumar</span>
    </div>
  </div>
</div>

<!-- MAIN -->
<main class="main" id="main"></main>

<!-- MODAL -->
<div class="modal-ov" id="modalOv" onclick="closeModal()"></div>
<div class="modal" id="modal">
  <div class="modal-hdr">
    <h3 id="modalTitle">Modal</h3>
    <button class="modal-close" onclick="closeModal()">&#10005;</button>
  </div>
  <div class="modal-body" id="modalBody"></div>
</div>
</div><!-- .app -->
""")

w("""
<script>
// =====================================================
//  JANVOICE AI — COMPLETE DASHBOARD JAVASCRIPT
// =====================================================

// ---- STATE ----
let portal = 'citizen', page = 'dashboard', sbOpen = true;

// ---- PORTALS CONFIG ----
const PORTALS = {
  citizen: {
    label:'Citizen Portal', color:'linear-gradient(135deg,#4f46e5,#7c3aed)',
    user:{name:'Amit Kumar',role:'Citizen, Ward 7',init:'AK'},
    nav:[
      {s:'MAIN'},
      {id:'dashboard',label:'Dashboard',icon:'home'},
      {id:'submit',label:'Submit Complaint',icon:'plus',badge:'New'},
      {id:'ai-analysis',label:'AI Analysis',icon:'ai',badge:'3'},
      {s:'MY ACTIVITY'},
      {id:'my-complaints',label:'My Complaints',icon:'list',badge:'5'},
      {id:'insights',label:'Insights',icon:'insights'},
      {id:'notifications',label:'Notifications',icon:'bell',badge:'3'},
      {s:'ACCOUNT'},
      {id:'reports',label:'Reports',icon:'report'},
      {id:'profile',label:'Profile',icon:'user'},
      {id:'settings',label:'Settings',icon:'settings'},
    ]
  },
  mp: {
    label:'MP Portal', color:'linear-gradient(135deg,#06b6d4,#0ea5e9)',
    user:{name:'Rajesh Kumar',role:'MP, Lucknow East',init:'RK'},
    nav:[
      {s:'MAIN'},
      {id:'dashboard',label:'Dashboard',icon:'home'},
      {id:'ai-analysis',label:'AI Priority Inbox',icon:'ai',badge:'12'},
      {id:'my-complaints',label:'All Complaints',icon:'list'},
      {s:'TOOLS'},
      {id:'insights',label:'Constituency Insights',icon:'insights'},
      {id:'reports',label:'Reports',icon:'report'},
      {id:'notifications',label:'Notifications',icon:'bell',badge:'8'},
      {s:'SETTINGS'},
      {id:'profile',label:'Profile',icon:'user'},
      {id:'settings',label:'Settings',icon:'settings'},
    ]
  },
  admin: {
    label:'Admin Portal', color:'linear-gradient(135deg,#10b981,#059669)',
    user:{name:'Anita Mehta',role:'System Administrator',init:'AM'},
    nav:[
      {s:'OVERVIEW'},
      {id:'dashboard',label:'System Overview',icon:'home'},
      {id:'ai-analysis',label:'AI Monitor',icon:'ai'},
      {id:'my-complaints',label:'All Issues',icon:'list'},
      {s:'MANAGEMENT'},
      {id:'insights',label:'Analytics',icon:'insights'},
      {id:'reports',label:'Reports',icon:'report'},
      {id:'notifications',label:'Alerts',icon:'bell',badge:'5'},
      {s:'SYSTEM'},
      {id:'profile',label:'Admin Profile',icon:'user'},
      {id:'settings',label:'System Settings',icon:'settings'},
    ]
  }
};

// ---- ICONS ----
const I = {
  home:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  plus:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
  ai:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/></svg>`,
  list:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
  insights:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  bell:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>`,
  report:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  user:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  settings:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>`,
  map:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  check:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`,
  star:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
  clock:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  trend:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
  shield:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  spark:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
  photo:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/></svg>`,
  mic:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M19 10a7 7 0 01-14 0M12 19v3M8 22h8"/></svg>`,
  video:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>`,
  file:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  chart:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
  users:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>`,
  globe:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>`,
};

// ---- MOCK DATA ----
const ISSUES = [
  {id:'JV-1047',title:'Road potholes — Sector 7 market area',cat:'Infrastructure',ci:'🏗️',cc:'rgba(79,70,229,.2)',priority:'critical',status:'progress',ward:'Ward 7',date:'2h ago',votes:142,ai:97,dept:'PWD',desc:'Multiple deep potholes near the central market causing accidents.'},
  {id:'JV-1046',title:'Street lights non-functional — Gandhi Road',cat:'Electricity',ci:'💡',cc:'rgba(245,158,11,.2)',priority:'high',status:'pending',ward:'Ward 12',date:'5h ago',votes:89,ai:94,dept:'UPCL',desc:'8 consecutive streetlights dark for 3 weeks. Safety hazard at night.'},
  {id:'JV-1045',title:'Open drainage — residential colony Block C',cat:'Sanitation',ci:'🚰',cc:'rgba(16,185,129,.2)',priority:'high',status:'pending',ward:'Ward 9',date:'3h ago',votes:203,ai:91,dept:'Jal Nigam',desc:'Exposed open drain near residential area. Breeding ground for mosquitoes.'},
  {id:'JV-1044',title:'School building structural damage',cat:'Education',ci:'🏫',cc:'rgba(236,72,153,.2)',priority:'high',status:'progress',ward:'Ward 5',date:'2d ago',votes:156,ai:88,dept:'Edu Dept',desc:'Cracks in walls of primary school building. Childrens safety at risk.'},
  {id:'JV-1043',title:'Hospital overcrowding — PHC Ward 1',cat:'Healthcare',ci:'🏥',cc:'rgba(239,68,68,.2)',priority:'critical',status:'pending',ward:'Ward 1',date:'6h ago',votes:312,ai:96,dept:'Health Dept',desc:'Primary health centre overwhelmed. Wait times exceeding 4 hours.'},
  {id:'JV-1042',title:'Water supply disruption — Block A, B',cat:'Water',ci:'💧',cc:'rgba(6,182,212,.2)',priority:'medium',status:'resolved',ward:'Ward 3',date:'1d ago',votes:67,ai:99,dept:'Jal Nigam',desc:'Water supply was interrupted for 48 hours. Issue now resolved.'},
  {id:'JV-1041',title:'Park maintenance & garbage disposal',cat:'Sanitation',ci:'🌿',cc:'rgba(16,185,129,.2)',priority:'low',status:'pending',ward:'Ward 4',date:'3d ago',votes:45,ai:85,dept:'MCD',desc:'City park neglected. Garbage not picked up for 2 weeks.'},
  {id:'JV-1040',title:'Traffic signal malfunctioning — Main Chowk',cat:'Traffic',ci:'🚦',cc:'rgba(249,115,22,.2)',priority:'high',status:'resolved',ward:'Ward 2',date:'4d ago',votes:178,ai:93,dept:'Traffic Police',desc:'Traffic light at main intersection was broken. Now repaired.'},
];

const ACTIVITIES = [
  {c:'#6366f1',t:'<strong>JV-1047</strong> assigned to PWD Department for immediate action',time:'2 min ago'},
  {c:'#10b981',t:'<strong>JV-1042</strong> Water issue marked as <strong>Resolved</strong> ✓',time:'1 hr ago'},
  {c:'#f59e0b',t:'<strong>89 citizens</strong> upvoted Street Light issue in Ward 12',time:'3 hr ago'},
  {c:'#06b6d4',t:'AI processed <strong>47 new complaints</strong> — 98.2% accuracy achieved',time:'5 hr ago'},
  {c:'#ec4899',t:'MP Rajesh Kumar responded to <strong>School Building</strong> issue',time:'8 hr ago'},
  {c:'#8b5cf6',t:'New AI model update deployed — improved category detection',time:'12 hr ago'},
];

const NOTIFS = [
  {icon:'🔔',color:'rgba(99,102,241,.2)',title:'Your complaint JV-1047 is under review',desc:'PWD Department has accepted your road repair request.',time:'5 min ago',unread:true},
  {icon:'✅',color:'rgba(16,185,129,.2)',title:'Issue Resolved: Water Supply',desc:'Your water supply complaint has been resolved. Please rate the resolution.',time:'2 hr ago',unread:true},
  {icon:'🤖',color:'rgba(139,92,246,.2)',title:'AI Analysis Complete',desc:'New AI insights available for your constituency issues.',time:'3 hr ago',unread:true},
  {icon:'📊',color:'rgba(6,182,212,.2)',title:'Weekly Report Ready',desc:'Your weekly constituency report for June Week 4 is ready.',time:'1 day ago',unread:false},
  {icon:'👥',color:'rgba(245,158,11,.2)',title:'Community Vote',desc:'Your complaint about potholes received 50 new votes.',time:'2 days ago',unread:false},
  {icon:'🏛️',color:'rgba(249,115,22,.2)',title:'MP Response',desc:'Rajesh Kumar has commented on your school building complaint.',time:'3 days ago',unread:false},
];
""")

w("""
// ---- HELPERS ----
const $ = id => document.getElementById(id);
const qs = sel => document.querySelector(sel);
const statusBadge = s => {
  const m={progress:'b-progress',pending:'b-pending',resolved:'b-resolved',critical:'b-critical'};
  const l={progress:'In Progress',pending:'Pending',resolved:'Resolved',critical:'Critical'};
  return `<span class="badge ${m[s]||'b-pending'}"><span class="bd"></span>${l[s]||s}</span>`;
};
const prioBadge = p => {
  const m={critical:'b-critical',high:'b-high',medium:'b-medium',low:'b-low'};
  const l={critical:'Critical',high:'High',medium:'Medium',low:'Low'};
  return `<span class="badge ${m[p]||'b-medium'}">${l[p]||p}</span>`;
};
const animCounter = (el, target, dur=1400) => {
  const fmt = n => n >= 1000000 ? (n/1000000).toFixed(1)+'M' : n >= 1000 ? Math.round(n/1000)+'K' : String(Math.round(n));
  let start = null;
  const step = ts => {
    if(!start) start = ts;
    const prog = Math.min((ts-start)/dur, 1);
    const ease = 1 - Math.pow(1-prog, 3);
    el.textContent = fmt(target * ease);
    if(prog < 1) requestAnimationFrame(step);
    else el.textContent = fmt(target);
  };
  requestAnimationFrame(step);
};

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(location.search);
  const p = params.get('portal');
  if(p && PORTALS[p]) portal = p;
  buildSidebar();
  loadPage('dashboard');
  if(window.innerWidth < 768){ sbOpen=false; syncSidebar(); }
  // keyboard shortcut
  document.addEventListener('keydown', e => { if(e.key==='Escape') closeModal(); });
});

function buildSidebar() {
  const cfg = PORTALS[portal];
  // portal tabs
  $('portalTabs').innerHTML = Object.entries(PORTALS).map(([k,v]) => `
    <button class="ptab ${k===portal?'active':''}" onclick="switchPortal('${k}')">
      <span class="ptab-icon">${k==='citizen'?'👤':k==='mp'?'🏛️':'⚙️'}</span>
      <span>${k==='citizen'?'Citizen':k==='mp'?'MP':'Admin'}</span>
    </button>`).join('');

  // nav
  $('sbNav').innerHTML = cfg.nav.map(n => n.s
    ? `<div class="sb-section">${n.s}</div>`
    : `<div class="sb-item ${n.id===page?'active':''}" onclick="loadPage('${n.id}')" data-p="${n.id}">
        <span class="sb-item-icon">${I[n.icon]||I.list}</span>
        <span class="sb-label">${n.label}</span>
        ${n.badge?`<span class="sb-badge${n.badge==='New'?' new':''}">${n.badge}</span>`:''}
       </div>`
  ).join('');

  const u = cfg.user;
  $('sbAvatar').textContent = u.init; $('sbAvatar').style.background = cfg.color;
  $('sbName').textContent = u.name; $('sbRole').textContent = u.role;
  $('tbAvatar').textContent = u.init; $('tbAvatar').style.background = cfg.color;
  $('tbName').textContent = u.name;
  $('bcPortal').textContent = cfg.label;
}

function switchPortal(p){ portal=p; buildSidebar(); loadPage('dashboard'); }

function loadPage(p) {
  page = p;
  // update nav active
  document.querySelectorAll('.sb-item[data-p]').forEach(el => el.classList.toggle('active', el.dataset.p===p));
  const cfg = PORTALS[portal];
  const found = cfg.nav.find(n => n.id===p);
  $('bcPage').textContent = found ? found.label : 'Dashboard';
  const main = $('main');
  main.style.opacity='0';
  setTimeout(() => {
    const fn = PAGES[portal+'_'+p] || PAGES[portal+'_dashboard'] || PAGES['citizen_dashboard'];
    main.innerHTML = fn();
    main.style.opacity='1';
    main.style.transition='opacity .3s ease';
    // animate counters
    main.querySelectorAll('[data-count]').forEach(el => {
      const v = parseFloat(el.dataset.count);
      animCounter(el, v);
    });
    // animate bars
    setTimeout(() => {
      main.querySelectorAll('.bar-fill[data-h]').forEach(el => el.style.height = el.dataset.h);
    }, 100);
    // animate progress
    main.querySelectorAll('.progress-fill[data-w]').forEach(el => {
      setTimeout(() => el.style.width = el.dataset.w, 200);
    });
    // close sidebar on mobile
    if(window.innerWidth < 768){ sbOpen=false; syncSidebar(); }
  }, 150);
}

function toggleSidebar(){ sbOpen=!sbOpen; syncSidebar(); }
function syncSidebar() {
  const sb = $('sidebar'), tb = $('topbar'), mn = $('main');
  if(window.innerWidth < 768){
    sb.classList.toggle('mob-open', sbOpen);
  } else {
    sb.classList.toggle('collapsed', !sbOpen);
    tb.classList.toggle('sb-collapsed', !sbOpen);
    mn.classList.toggle('sb-collapsed', !sbOpen);
  }
}
function openModal(t, html){ $('modalTitle').textContent=t; $('modalBody').innerHTML=html; $('modal').classList.add('open'); $('modalOv').classList.add('open'); }
function closeModal(){ $('modal').classList.remove('open'); $('modalOv').classList.remove('open'); }

// ---- BAR CHART HELPER ----
function makeBarChart(data, colors, showVals=true) {
  const max = Math.max(...data.map(d=>d.v));
  return `<div class="bar-chart">${data.map((d,i) => `
    <div class="bar-col">
      <div class="bar-fill" data-h="${Math.max(4,(d.v/max)*130)}px" style="height:3px;background:${colors[i%colors.length]}" data-val="${d.v}"></div>
      <div class="bar-label">${d.l}</div>
    </div>`).join('')}</div>`;
}

// ---- DONUT CHART HELPER ----
function makeDonut(segs, total, lbl, size=100) {
  const r=38, cx=50, cy=50, circ=2*Math.PI*r;
  let off=0;
  const paths = segs.map(s => {
    const len=(s.v/total)*circ;
    const el=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.c}" stroke-width="9" stroke-dasharray="${len.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-off).toFixed(1)}" stroke-linecap="round"/>`;
    off+=len; return el;
  });
  return `<div class="donut-wrap">
    <div class="donut-svg" style="position:relative;width:${size}px;height:${size}px">
      <svg width="${size}" height="${size}" viewBox="0 0 100 100" style="transform:rotate(-90deg)">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="9"/>
        ${paths.join('')}
      </svg>
      <div class="donut-inner"><div class="donut-inner-val">${total}</div><div class="donut-inner-lbl">${lbl}</div></div>
    </div>
    <div class="donut-legend">${segs.map(s=>`
      <div class="d-leg-row"><span class="d-leg-dot" style="background:${s.c}"></span><span>${s.l}</span><span class="d-leg-val">${s.v}</span></div>`).join('')}
    </div>
  </div>`;
}

// ---- ACTIVITY FEED HELPER ----
function makeActivity(items) {
  return `<div class="act-feed">${items.map(a=>`
    <div class="act-item">
      <div class="act-left"><div class="act-dot" style="background:${a.c}"></div><div class="act-line"></div></div>
      <div><div class="act-text">${a.t}</div><div class="act-time">${a.time}</div></div>
    </div>`).join('')}</div>`;
}
""")

w("""
// =====================================================
//  PAGE RENDERERS
// =====================================================
const PAGES = {};

// ---- CITIZEN DASHBOARD ----
PAGES['citizen_dashboard'] = () => `
<div class="anim-fade-up">
  <div class="ph">
    <div class="ph-top">
      <div>
        <div class="ph-title"><span class="ph-title-icon">👋</span> Good morning, Amit!</div>
        <div class="ph-subtitle">Here's what's happening in your constituency today.</div>
      </div>
      <div class="ph-actions">
        <button class="btn btn-g btn-sm">📅 This Week</button>
        <button class="btn btn-p btn-sm" onclick="loadPage('submit')">+ Submit Issue</button>
      </div>
    </div>
  </div>

  <!-- KPIs -->
  <div class="kpi-grid">
    <div class="kpi" style="border-color:rgba(99,102,241,.2)">
      <div class="kpi-glow" style="background:#6366f1"></div>
      <div class="kpi-icon-wrap" style="background:rgba(99,102,241,.15)">
        <svg viewBox="0 0 24 24" fill="none" stroke="#818cf8" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
      </div>
      <div class="kpi-label">Total Complaints</div>
      <div class="kpi-val" data-count="1247">0</div>
      <div class="kpi-change kpi-up">↑ 18% this month</div>
      <div class="kpi-bar" style="background:linear-gradient(90deg,#4f46e5,#818cf8)"></div>
    </div>
    <div class="kpi" style="border-color:rgba(239,68,68,.2)">
      <div class="kpi-glow" style="background:#ef4444"></div>
      <div class="kpi-icon-wrap" style="background:rgba(239,68,68,.15)">
        <svg viewBox="0 0 24 24" fill="none" stroke="#fca5a5" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
      </div>
      <div class="kpi-label">High Priority</div>
      <div class="kpi-val" data-count="47">0</div>
      <div class="kpi-change kpi-down">↑ 6 from yesterday</div>
      <div class="kpi-bar" style="background:linear-gradient(90deg,#ef4444,#f97316)"></div>
    </div>
    <div class="kpi" style="border-color:rgba(16,185,129,.2)">
      <div class="kpi-glow" style="background:#10b981"></div>
      <div class="kpi-icon-wrap" style="background:rgba(16,185,129,.15)">
        <svg viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      </div>
      <div class="kpi-label">Resolved Issues</div>
      <div class="kpi-val" data-count="892">0</div>
      <div class="kpi-change kpi-up">↑ 24% resolution rate</div>
      <div class="kpi-bar" style="background:linear-gradient(90deg,#10b981,#34d399)"></div>
    </div>
    <div class="kpi" style="border-color:rgba(245,158,11,.2)">
      <div class="kpi-glow" style="background:#f59e0b"></div>
      <div class="kpi-icon-wrap" style="background:rgba(245,158,11,.15)">
        <svg viewBox="0 0 24 24" fill="none" stroke="#fcd34d" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      </div>
      <div class="kpi-label">Pending Issues</div>
      <div class="kpi-val" data-count="308">0</div>
      <div class="kpi-change kpi-neutral">Avg wait: 47 hrs</div>
      <div class="kpi-bar" style="background:linear-gradient(90deg,#f59e0b,#fcd34d)"></div>
    </div>
    <div class="kpi" style="border-color:rgba(139,92,246,.2)">
      <div class="kpi-glow" style="background:#8b5cf6"></div>
      <div class="kpi-icon-wrap" style="background:rgba(139,92,246,.15)">
        <svg viewBox="0 0 24 24" fill="none" stroke="#c4b5fd" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/></svg>
      </div>
      <div class="kpi-label">AI Accuracy</div>
      <div class="kpi-val" data-count="98">0</div>
      <div class="kpi-change kpi-up">% classification rate</div>
      <div class="kpi-bar" style="background:linear-gradient(90deg,#8b5cf6,#c4b5fd)"></div>
    </div>
    <div class="kpi" style="border-color:rgba(6,182,212,.2)">
      <div class="kpi-glow" style="background:#06b6d4"></div>
      <div class="kpi-icon-wrap" style="background:rgba(6,182,212,.15)">
        <svg viewBox="0 0 24 24" fill="none" stroke="#67e8f9" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
      </div>
      <div class="kpi-label">Active Citizens</div>
      <div class="kpi-val" data-count="2400000">0</div>
      <div class="kpi-change kpi-up">↑ 12% this quarter</div>
      <div class="kpi-bar" style="background:linear-gradient(90deg,#06b6d4,#67e8f9)"></div>
    </div>
    <div class="kpi" style="border-color:rgba(249,115,22,.2)">
      <div class="kpi-glow" style="background:#f97316"></div>
      <div class="kpi-icon-wrap" style="background:rgba(249,115,22,.15)">
        <svg viewBox="0 0 24 24" fill="none" stroke="#fb923c" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
      </div>
      <div class="kpi-label">Avg Response Time</div>
      <div class="kpi-val" data-count="47">0</div>
      <div class="kpi-change kpi-up">hrs — ↓ from 72hrs</div>
      <div class="kpi-bar" style="background:linear-gradient(90deg,#f97316,#fb923c)"></div>
    </div>
    <div class="kpi" style="border-color:rgba(16,185,129,.2)">
      <div class="kpi-glow" style="background:#10b981"></div>
      <div class="kpi-icon-wrap" style="background:rgba(16,185,129,.15)">
        <svg viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      </div>
      <div class="kpi-label">Development Score</div>
      <div class="kpi-val" data-count="84">0</div>
      <div class="kpi-change kpi-up">/ 100 — ↑ 6pts</div>
      <div class="kpi-bar" style="background:linear-gradient(90deg,#10b981,#06b6d4)"></div>
    </div>
  </div>

  <!-- AI Insights Row -->
  <div class="grid-3 mb16">
    <div class="ai-card">
      <div class="ai-card-icon">🔥</div>
      <div class="ai-card-label">Top Issue Today</div>
      <div class="ai-card-text">Infrastructure complaints surged <strong style="color:#f1f5f9">34%</strong> this week. Road repairs are the #1 priority across 6 wards.</div>
    </div>
    <div class="ai-card">
      <div class="ai-card-icon">📈</div>
      <div class="ai-card-label">AI Prediction</div>
      <div class="ai-card-text">Based on seasonal patterns, water supply issues expected to rise <strong style="color:#f1f5f9">40%</strong> in the next 2 weeks.</div>
    </div>
    <div class="ai-card">
      <div class="ai-card-icon">⚡</div>
      <div class="ai-card-label">Quick Win</div>
      <div class="ai-card-text"><strong style="color:#f1f5f9">3 complaints</strong> in Ward 5 can be resolved with a single PWD visit. AI has auto-bundled them.</div>
    </div>
  </div>

  <!-- Charts + Activity -->
  <div class="grid-21 mb16">
    <div class="card">
      <div class="card-h">
        <div class="card-h-title"><span class="card-h-icon">📊</span>Complaint Trends (Last 7 Days)</div>
        <div class="card-h-actions"><button class="btn btn-g btn-sm">Export</button></div>
      </div>
      <div class="card-b">
        ${makeBarChart(
          [{l:'Mon',v:45},{l:'Tue',v:62},{l:'Wed',v:38},{l:'Thu',v:71},{l:'Fri',v:55},{l:'Sat',v:83},{l:'Sun',v:69}],
          ['linear-gradient(to top,rgba(99,102,241,.8),rgba(139,92,246,.6))']
        )}
      </div>
    </div>
    <div class="card">
      <div class="card-h"><div class="card-h-title"><span class="card-h-icon">🎯</span>Category Split</div></div>
      <div class="card-b">
        ${makeDonut(
          [{l:'Infrastructure',v:38,c:'#6366f1'},{l:'Healthcare',v:22,c:'#ef4444'},{l:'Water',v:18,c:'#06b6d4'},{l:'Sanitation',v:12,c:'#10b981'},{l:'Other',v:10,c:'#f59e0b'}],
          100, 'Total', 90
        )}
      </div>
    </div>
  </div>

  <!-- Priority Issues + Activity -->
  <div class="grid-21">
    <div class="card">
      <div class="card-h">
        <div class="card-h-title"><span class="card-h-icon">🚨</span>Top Priority Issues</div>
        <div class="card-h-actions">
          <button class="btn btn-g btn-sm" onclick="loadPage('my-complaints')">View All</button>
        </div>
      </div>
      <div class="card-b">
        <div class="issue-list">
          ${ISSUES.filter(i=>i.priority==='critical'||i.priority==='high').slice(0,4).map(issue=>`
          <div class="issue-card ic-${issue.priority}" onclick="showIssueDetail('${issue.id}')">
            <div class="issue-card-top">
              <div class="issue-cat-icon" style="background:${issue.cc}">${issue.ci}</div>
              <div class="issue-info">
                <div class="issue-title">${issue.title}</div>
                <div class="issue-meta">
                  <span class="issue-meta-item">${I.map}<span>${issue.ward}</span></span>
                  <span class="issue-meta-item">${I.clock}<span>${issue.date}</span></span>
                  <span class="issue-meta-item">👍 ${issue.votes}</span>
                </div>
              </div>
              ${prioBadge(issue.priority)}
            </div>
            <div class="issue-card-bottom">
              ${statusBadge(issue.status)}
              <div class="issue-ai-conf">${I.ai}<span>AI ${issue.ai}%</span></div>
              <div class="issue-actions">
                <button class="btn btn-g btn-sm" onclick="event.stopPropagation();showIssueDetail('${issue.id}')">View</button>
              </div>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-h"><div class="card-h-title"><span class="card-h-icon">⚡</span>Live Activity</div></div>
      <div class="card-b">${makeActivity(ACTIVITIES)}</div>
    </div>
  </div>
</div>`;
""")

w("""
// ---- SUBMIT COMPLAINT PAGE ----
let submitStep = 1;
let submitData = {};

PAGES['citizen_submit'] = () => `
<div class="anim-fade-up">
  <div class="ph">
    <div class="ph-top">
      <div>
        <div class="ph-title"><span class="ph-title-icon">📝</span>Submit a Complaint</div>
        <div class="ph-subtitle">Report an issue in your constituency. AI will process and route it instantly.</div>
      </div>
    </div>
  </div>

  <div style="max-width:720px;margin:0 auto">
    <!-- Stepper -->
    <div class="stepper" id="stepper">
      <div class="step ${submitStep>=1?'active':''}" id="step1">
        <div class="step-num">1</div>
        <div class="step-lbl">Details</div>
      </div>
      <div class="step ${submitStep>=2?'active':''}" id="step2">
        <div class="step-num">2</div>
        <div class="step-lbl">Media</div>
      </div>
      <div class="step ${submitStep>=3?'active':''}" id="step3">
        <div class="step-num">3</div>
        <div class="step-lbl">Location</div>
      </div>
      <div class="step ${submitStep>=4?'active':''}" id="step4">
        <div class="step-num">4</div>
        <div class="step-lbl">Review</div>
      </div>
    </div>

    <div id="stepContent">${renderSubmitStep(1)}</div>
  </div>
</div>`;

function renderSubmitStep(s) {
  if(s===1) return `
    <div class="card anim-scale-in">
      <div class="card-h"><div class="card-h-title">📋 Complaint Details</div></div>
      <div class="card-b">
        <!-- Input method tabs -->
        <div style="display:flex;gap:8px;margin-bottom:20px;flex-wrap:wrap">
          <button class="btn btn-p btn-sm" id="tabText" onclick="switchInputMethod('text')">✏️ Text</button>
          <button class="btn btn-g btn-sm" id="tabVoice" onclick="switchInputMethod('voice')">🎤 Voice</button>
          <button class="btn btn-g btn-sm" id="tabPhoto" onclick="switchInputMethod('photo')">📷 Photo</button>
          <button class="btn btn-g btn-sm" id="tabVideo" onclick="switchInputMethod('video')">🎥 Video</button>
          <button class="btn btn-g btn-sm" id="tabDoc" onclick="switchInputMethod('doc')">📄 Document</button>
        </div>

        <div id="inputMethodArea">
          <div class="form-group">
            <label class="form-label">Complaint Title <span class="req">*</span></label>
            <input class="inp" type="text" placeholder="Brief description of the issue..." id="compTitle"/>
          </div>
          <div class="form-grid">
            <div class="form-group" style="margin:0">
              <label class="form-label">Category <span class="req">*</span></label>
              <select class="inp" id="compCat">
                <option value="">Select category...</option>
                <option>Infrastructure</option><option>Roads & Highways</option>
                <option>Water Supply</option><option>Electricity</option>
                <option>Sanitation</option><option>Healthcare</option>
                <option>Education</option><option>Traffic</option>
                <option>Public Safety</option><option>Environment</option>
              </select>
            </div>
            <div class="form-group" style="margin:0">
              <label class="form-label">Priority <span class="req">*</span></label>
              <select class="inp" id="compPriority">
                <option value="">Select priority...</option>
                <option>Critical — Immediate danger</option>
                <option>High — Urgent attention needed</option>
                <option>Medium — Important but not urgent</option>
                <option>Low — General improvement</option>
              </select>
            </div>
          </div>
          <div class="form-group" style="margin-top:14px">
            <label class="form-label">Detailed Description <span class="req">*</span></label>
            <textarea class="inp" rows="4" placeholder="Describe the issue in detail. Include when it started, how it affects people, and any previous complaints..." id="compDesc"></textarea>
            <div class="form-hint">Tip: More detail = better AI analysis. Write in any language.</div>
          </div>
          <div class="form-group">
            <label class="form-label">Number of People Affected (estimate)</label>
            <input class="inp" type="number" placeholder="e.g. 500" id="compAffected"/>
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;margin-top:4px">
          <button class="btn btn-p" onclick="goStep(2)">Next: Add Media <span>→</span></button>
        </div>
      </div>
    </div>`;

  if(s===2) return `
    <div class="card anim-scale-in">
      <div class="card-h"><div class="card-h-title">📎 Attach Media (Optional)</div></div>
      <div class="card-b">
        <div class="upload-area" id="uploadArea" ondragover="event.preventDefault();this.classList.add('drag-over')" ondragleave="this.classList.remove('drag-over')" ondrop="handleDrop(event)">
          <div class="upload-icon">☁️</div>
          <div class="upload-title">Drag & Drop files here</div>
          <div class="upload-sub">or click to browse</div>
          <input type="file" class="upload-input" multiple accept="image/*,video/*,.pdf,.doc,.docx" onchange="handleFileSelect(event)"/>
          <div class="upload-types">
            <span class="upload-type">📷 Images</span>
            <span class="upload-type">🎥 Videos</span>
            <span class="upload-type">📄 Documents</span>
          </div>
        </div>

        <div id="fileList" style="margin-top:16px"></div>

        <div style="background:rgba(99,102,241,.07);border:1px solid rgba(99,102,241,.2);border-radius:10px;padding:14px;margin-top:16px">
          <div style="font-size:12px;font-weight:700;color:#818cf8;margin-bottom:6px">🤖 AI will analyze your attachments to:</div>
          <div style="display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--t3)">
            <span>✓ Verify the issue location from photo metadata</span>
            <span>✓ Detect severity from visual damage assessment</span>
            <span>✓ Extract text from documents automatically</span>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;margin-top:20px">
          <button class="btn btn-g" onclick="goStep(1)">← Back</button>
          <button class="btn btn-p" onclick="goStep(3)">Next: Location →</button>
        </div>
      </div>
    </div>`;

  if(s===3) return `
    <div class="card anim-scale-in">
      <div class="card-h"><div class="card-h-title">📍 Issue Location</div></div>
      <div class="card-b">
        <div style="background:linear-gradient(135deg,rgba(99,102,241,.08),rgba(6,182,212,.05));border:1px solid rgba(99,102,241,.2);border-radius:12px;height:200px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;margin-bottom:20px;cursor:pointer;position:relative;overflow:hidden" onclick="detectLocation()">
          <div style="font-size:36px">🗺️</div>
          <div style="font-weight:700;color:var(--t1)">Click to detect current location</div>
          <div style="font-size:12px;color:var(--t4)">Or manually enter address below</div>
          <div id="locStatus" style="position:absolute;bottom:12px;font-size:12px;color:#818cf8"></div>
          <!-- decorative hotspots -->
          <div style="position:absolute;width:14px;height:14px;border-radius:50%;background:rgba(239,68,68,.4);border:2px solid rgba(239,68,68,.6);top:40%;left:35%;animation:pulse 2s infinite"></div>
          <div style="position:absolute;width:10px;height:10px;border-radius:50%;background:rgba(245,158,11,.4);border:2px solid rgba(245,158,11,.6);top:55%;left:60%"></div>
          <div style="position:absolute;width:12px;height:12px;border-radius:50%;background:rgba(99,102,241,.4);border:2px solid rgba(99,102,241,.6);top:30%;left:55%;animation:pulse 3s infinite 1s"></div>
          <style>@keyframes pulse{0%,100%{box-shadow:0 0 0 0 currentColor}50%{box-shadow:0 0 0 8px transparent}}</style>
        </div>

        <div class="form-grid">
          <div class="form-group" style="margin:0">
            <label class="form-label">State <span class="req">*</span></label>
            <select class="inp" id="locState">
              <option>Uttar Pradesh</option><option>Delhi</option><option>Maharashtra</option>
              <option>Tamil Nadu</option><option>Karnataka</option><option>Gujarat</option>
            </select>
          </div>
          <div class="form-group" style="margin:0">
            <label class="form-label">District <span class="req">*</span></label>
            <select class="inp" id="locDist">
              <option>Lucknow</option><option>Agra</option><option>Varanasi</option>
              <option>Kanpur</option><option>Prayagraj</option>
            </select>
          </div>
        </div>
        <div class="form-group" style="margin-top:14px">
          <label class="form-label">Ward / Area <span class="req">*</span></label>
          <input class="inp" type="text" value="Ward 7" id="locWard"/>
        </div>
        <div class="form-group">
          <label class="form-label">Exact Address / Landmark</label>
          <input class="inp" type="text" placeholder="e.g. Near Central Market, Sector 7..." id="locAddress"/>
        </div>

        <div style="display:flex;justify-content:space-between;margin-top:4px">
          <button class="btn btn-g" onclick="goStep(2)">← Back</button>
          <button class="btn btn-p" onclick="goStep(4)">Next: Review →</button>
        </div>
      </div>
    </div>`;

  if(s===4) return `
    <div class="card anim-scale-in">
      <div class="card-h"><div class="card-h-title">👁️ Review & Submit</div></div>
      <div class="card-b">
        <div style="background:rgba(16,185,129,.06);border:1px solid rgba(16,185,129,.2);border-radius:12px;padding:16px;margin-bottom:20px">
          <div style="font-weight:700;color:#34d399;margin-bottom:8px">✅ Ready to Submit</div>
          <div style="font-size:12px;color:var(--t3);line-height:1.7">
            Your complaint will be processed by our AI engine in <strong style="color:var(--t1)">under 10 seconds</strong>.
            You'll receive a tracking ID and real-time updates via notifications.
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px">
          <div style="background:var(--card);border:1px solid var(--bo);border-radius:10px;padding:14px">
            <div style="font-size:10px;font-weight:700;color:var(--t4);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">Category</div>
            <div style="font-size:14px;font-weight:600;color:var(--t1)">🏗️ Infrastructure</div>
          </div>
          <div style="background:var(--card);border:1px solid var(--bo);border-radius:10px;padding:14px">
            <div style="font-size:10px;font-weight:700;color:var(--t4);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">Priority</div>
            <div style="font-size:14px;font-weight:600;color:#fca5a5">🔴 High Priority</div>
          </div>
          <div style="background:var(--card);border:1px solid var(--bo);border-radius:10px;padding:14px">
            <div style="font-size:10px;font-weight:700;color:var(--t4);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">Location</div>
            <div style="font-size:14px;font-weight:600;color:var(--t1)">📍 Ward 7, Lucknow</div>
          </div>
          <div style="background:var(--card);border:1px solid var(--bo);border-radius:10px;padding:14px">
            <div style="font-size:10px;font-weight:700;color:var(--t4);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">Media</div>
            <div style="font-size:14px;font-weight:600;color:var(--t1)">📷 2 files attached</div>
          </div>
        </div>

        <div style="background:rgba(99,102,241,.07);border:1px solid rgba(99,102,241,.2);border-radius:10px;padding:14px;margin-bottom:20px;font-size:12px;color:var(--t3);line-height:1.7">
          <strong style="color:#818cf8">🤖 AI Pre-Analysis:</strong> Based on your description, this appears to be an infrastructure issue affecting approximately 500 residents.
          Suggested department: <strong style="color:var(--t1)">PWD (Public Works Department)</strong>.
          Estimated resolution time: <strong style="color:var(--t1)">5-7 days</strong>.
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center">
          <button class="btn btn-g" onclick="goStep(3)">← Back</button>
          <button class="btn btn-p btn-lg" onclick="submitComplaint()">
            🚀 Submit Complaint
          </button>
        </div>
      </div>
    </div>`;
}

function goStep(s) {
  submitStep = s;
  // update stepper
  const steps = ['step1','step2','step3','step4'];
  steps.forEach((id,i) => {
    const el = $(id);
    if(!el) return;
    el.classList.toggle('active', i+1<=s);
    el.classList.toggle('done', i+1<s);
    el.querySelector('.step-num').innerHTML = i+1<s
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="width:14px;height:14px"><polyline points="20 6 9 17 4 12"/></svg>'
      : String(i+1);
  });
  $('stepContent').innerHTML = renderSubmitStep(s);
  $('stepContent').style.opacity='0';
  setTimeout(()=>{ $('stepContent').style.transition='opacity .3s'; $('stepContent').style.opacity='1'; },10);
}

function switchInputMethod(method) {
  ['tabText','tabVoice','tabPhoto','tabVideo','tabDoc'].forEach(id => {
    const el=$(id); if(el){ el.className=id==='tab'+method.charAt(0).toUpperCase()+method.slice(1) ? 'btn btn-p btn-sm':'btn btn-g btn-sm'; }
  });
  const area = $('inputMethodArea');
  if(!area) return;
  if(method==='voice') {
    area.innerHTML=`<div style="text-align:center;padding:40px 20px">
      <div style="font-size:64px;margin-bottom:12px;animation:orbPulse 2s infinite">🎤</div>
      <div style="font-size:16px;font-weight:700;margin-bottom:8px;color:var(--t1)">Voice Input</div>
      <div style="font-size:13px;color:var(--t4);margin-bottom:20px">Speak your complaint in any language</div>
      <button class="btn btn-p" onclick="this.textContent='🔴 Recording... Click to stop';this.style.background='linear-gradient(135deg,#ef4444,#b91c1c)'">🎤 Start Recording</button>
      <div style="margin-top:16px;font-size:12px;color:var(--t4)">Supports Hindi, English, Tamil, Telugu, Bengali & 18 more languages</div>
    </div>`;
  } else if(method==='photo'||method==='video'||method==='doc') {
    area.innerHTML=`<div class="upload-area" style="padding:40px">
      <div class="upload-icon">${method==='photo'?'📷':method==='video'?'🎥':'📄'}</div>
      <div class="upload-title">Upload ${method==='photo'?'Photos':method==='video'?'Videos':'Documents'}</div>
      <div class="upload-sub">Drag & drop or click to browse</div>
      <input type="file" class="upload-input" ${method==='photo'?'accept="image/*"':method==='video'?'accept="video/*"':'accept=".pdf,.doc,.docx"'}/>
    </div>`;
  }
}

function handleDrop(e) {
  e.preventDefault();
  $('uploadArea')?.classList.remove('drag-over');
  showFileList(e.dataTransfer.files);
}
function handleFileSelect(e) { showFileList(e.target.files); }
function showFileList(files) {
  const fl = $('fileList'); if(!fl) return;
  fl.innerHTML = Array.from(files).map(f => `
    <div style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--card);border:1px solid var(--bo);border-radius:8px;margin-bottom:6px">
      <span style="font-size:18px">${f.type.includes('image')?'🖼️':f.type.includes('video')?'🎥':'📄'}</span>
      <div style="flex:1;min-width:0">
        <div style="font-size:12px;font-weight:600;color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${f.name}</div>
        <div style="font-size:11px;color:var(--t4)">${(f.size/1024).toFixed(0)} KB</div>
      </div>
      <div style="font-size:11px;color:#34d399">✓ Ready</div>
    </div>`).join('');
}
function detectLocation() {
  const st = $('locStatus'); if(st) { st.textContent='📍 Detecting location...'; setTimeout(()=>{ st.textContent='✅ Location detected: Ward 7, Lucknow, UP'; st.style.color='#34d399'; },1500); }
}

function submitComplaint() {
  const main = $('main');
  main.innerHTML = `
    <div style="max-width:560px;margin:0 auto;padding-top:20px">
      <div class="card"><div class="card-b"><div class="ai-proc" id="aiProc">
        <div class="ai-proc-orb">🤖</div>
        <div class="ai-proc-title">AI Processing Your Complaint</div>
        <div class="ai-proc-sub">Our advanced AI is analyzing your submission...</div>
        <div class="ai-steps" id="aiSteps">
          ${['Understanding Complaint...','Detecting Category...','Analyzing Severity...','Estimating Impact...','Generating Recommendations...','Preparing Report...'].map((s,i)=>`
          <div class="ai-step-row" id="ais${i}">
            <div class="ai-step-icon">${['📖','🏷️','⚠️','👥','💡','📋'][i]}</div>
            <span>${s}</span>
          </div>`).join('')}
        </div>
      </div></div></div>
    </div>`;
  
  const steps = 6;
  let cur = 0;
  const run = () => {
    if(cur > 0) {
      const prev = $('ais'+(cur-1));
      if(prev) { prev.classList.remove('active'); prev.classList.add('done'); prev.querySelector('span').after(Object.assign(document.createElement('span'),{className:'ai-step-check',innerHTML:'✓'})); }
    }
    if(cur < steps) {
      const el = $('ais'+cur);
      if(el){ el.classList.add('active'); const spin=document.createElement('div'); spin.className='ai-step-spin'; el.appendChild(spin); }
      cur++;
      setTimeout(run, 900);
    } else {
      setTimeout(showAIReport, 600);
    }
  };
  setTimeout(run, 400);
}
""")

w("""
function showAIReport() {
  const main = $('main');
  main.innerHTML = `
<div class="anim-fade-up" style="max-width:760px;margin:0 auto">
  <div style="text-align:center;margin-bottom:28px">
    <div style="font-size:48px;margin-bottom:10px">🎉</div>
    <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:22px;font-weight:800;color:var(--t1);margin-bottom:6px">Complaint Submitted Successfully!</div>
    <div style="font-size:13px;color:var(--t4)">Tracking ID: <strong style="color:#818cf8;font-size:15px">JV-1048</strong> &nbsp;|&nbsp; Submitted: Just now</div>
  </div>

  <div class="card mb16">
    <div class="card-h">
      <div class="card-h-title" style="font-size:15px">🤖 AI Analysis Report</div>
      <span class="badge b-ai">AI Generated</span>
    </div>
    <div class="card-b">
      <div class="conf-ring-wrap">
        <div class="conf-ring">
          <svg width="72" height="72" viewBox="0 0 72 72" style="transform:rotate(-90deg)">
            <circle cx="36" cy="36" r="28" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="8"/>
            <circle cx="36" cy="36" r="28" fill="none" stroke="#6366f1" stroke-width="8"
              stroke-dasharray="152 176" stroke-dashoffset="0" stroke-linecap="round"/>
          </svg>
          <div class="conf-ring-val">97%</div>
        </div>
        <div>
          <div style="font-size:11px;font-weight:700;color:#818cf8;text-transform:uppercase;letter-spacing:.6px;margin-bottom:4px">AI Confidence Score</div>
          <div style="font-size:14px;color:var(--t2);line-height:1.6">Our AI is <strong style="color:var(--t1)">97% confident</strong> in this analysis. This complaint has been auto-routed to the <strong style="color:var(--t1)">PWD Department</strong> with High priority.</div>
        </div>
      </div>

      <div class="report-grid">
        <div class="report-card">
          <div class="report-card-label">Complaint Category</div>
          <div class="report-card-val">🏗️ Infrastructure</div>
          <div class="report-card-sub">Road & Pathway Damage</div>
        </div>
        <div class="report-card" style="border-color:rgba(239,68,68,.3);background:rgba(239,68,68,.04)">
          <div class="report-card-label">Severity Level</div>
          <div class="report-card-val" style="color:#fca5a5">🔴 High</div>
          <div class="severity-bar"><div class="severity-fill" style="width:0%;background:linear-gradient(90deg,#ef4444,#f97316)" data-w="78%"></div></div>
        </div>
        <div class="report-card">
          <div class="report-card-label">People Affected</div>
          <div class="report-card-val" data-count="2400">0</div>
          <div class="report-card-sub">Estimated residents impacted</div>
        </div>
        <div class="report-card">
          <div class="report-card-label">Expected Resolution</div>
          <div class="report-card-val">5–7 Days</div>
          <div class="report-card-sub">Based on similar past issues</div>
        </div>
        <div class="report-card" style="border-color:rgba(99,102,241,.2);background:rgba(99,102,241,.04)">
          <div class="report-card-label">Assigned Department</div>
          <div class="report-card-val" style="color:#818cf8">PWD Dept.</div>
          <div class="report-card-sub">Public Works Department</div>
        </div>
        <div class="report-card" style="border-color:rgba(16,185,129,.2);background:rgba(16,185,129,.04)">
          <div class="report-card-label">Expected Impact</div>
          <div class="report-card-val" style="color:#34d399">High</div>
          <div class="report-card-sub">Resolution improves 3 other issues</div>
        </div>
      </div>

      <div style="background:rgba(99,102,241,.07);border:1px solid rgba(99,102,241,.2);border-radius:12px;padding:16px;margin-top:4px">
        <div style="font-size:11px;font-weight:700;color:#818cf8;text-transform:uppercase;letter-spacing:.6px;margin-bottom:10px">💡 AI Recommended Action</div>
        <div style="font-size:13px;color:var(--t2);line-height:1.7">
          Dispatch a PWD inspection team to Sector 7 market area within <strong style="color:var(--t1)">24 hours</strong>.
          This location has <strong style="color:var(--t1)">3 related complaints</strong> that can be bundled for a single visit,
          saving ₹45,000 in operational costs. Pothole repair with hot-mix asphalt recommended.
          Follow-up inspection required after <strong style="color:var(--t1)">30 days</strong>.
        </div>
      </div>

      <!-- Priority indicator -->
      <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">
        <div style="flex:1;min-width:140px;padding:12px;border-radius:10px;background:rgba(16,185,129,.08);border:1px solid rgba(16,185,129,.25);text-align:center">
          <div style="font-size:10px;font-weight:700;color:#34d399;text-transform:uppercase;margin-bottom:4px">Suggested Priority</div>
          <div style="display:flex;align-items:center;justify-content:center;gap:6px">
            <div style="width:12px;height:12px;border-radius:50%;background:#f97316"></div>
            <span style="font-size:15px;font-weight:800;color:var(--t1)">HIGH</span>
          </div>
        </div>
        <div style="flex:1;min-width:140px;padding:12px;border-radius:10px;background:rgba(99,102,241,.08);border:1px solid rgba(99,102,241,.25);text-align:center">
          <div style="font-size:10px;font-weight:700;color:#818cf8;text-transform:uppercase;margin-bottom:4px">Tracking Status</div>
          <div style="font-size:15px;font-weight:800;color:var(--t1)">🟡 Under Review</div>
        </div>
        <div style="flex:1;min-width:140px;padding:12px;border-radius:10px;background:rgba(6,182,212,.08);border:1px solid rgba(6,182,212,.25);text-align:center">
          <div style="font-size:10px;font-weight:700;color:#67e8f9;text-transform:uppercase;margin-bottom:4px">Complaint ID</div>
          <div style="font-size:15px;font-weight:800;color:var(--t1)">JV-1048</div>
        </div>
      </div>
    </div>
    <div class="card-f">
      <button class="btn btn-g" onclick="loadPage('my-complaints')">📋 View All My Complaints</button>
      <button class="btn btn-p" onclick="loadPage('submit')">+ Submit Another</button>
    </div>
  </div>
</div>`;
  // animate counters & bars in new content
  main.querySelectorAll('[data-count]').forEach(el => animCounter(el, parseFloat(el.dataset.count)));
  setTimeout(() => { main.querySelectorAll('.progress-fill[data-w], .severity-fill[data-w]').forEach(el => el.style.width = el.dataset.w); }, 300);
}

// ---- MY COMPLAINTS ----
PAGES['citizen_my-complaints'] = () => `
<div class="anim-fade-up">
  <div class="ph">
    <div class="ph-top">
      <div>
        <div class="ph-title"><span class="ph-title-icon">📋</span>My Complaints</div>
        <div class="ph-subtitle">Track all issues you've reported and their current status.</div>
      </div>
      <div class="ph-actions">
        <select class="inp" style="width:auto" onchange="">
          <option>All Status</option><option>Pending</option><option>In Progress</option><option>Resolved</option>
        </select>
        <button class="btn btn-p btn-sm" onclick="loadPage('submit')">+ New Issue</button>
      </div>
    </div>
  </div>

  <div class="card">
    <div class="card-h">
      <div class="card-h-title">All Submitted Issues (${ISSUES.length})</div>
      <div class="card-h-actions">
        <button class="btn btn-g btn-sm">Export CSV</button>
      </div>
    </div>
    <div class="tbl-wrap">
      <table class="tbl">
        <thead>
          <tr>
            <th>ID</th><th>Title</th><th>Category</th>
            <th>Ward</th><th>Priority</th><th>Status</th>
            <th>AI Conf.</th><th>Date</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${ISSUES.map(i=>`
          <tr onclick="showIssueDetail('${i.id}')" style="cursor:pointer">
            <td class="tbl-id">${i.id}</td>
            <td><div class="tbl-strong" style="max-width:200px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${i.title}</div></td>
            <td><span style="display:flex;align-items:center;gap:5px">${i.ci}<span style="font-size:12px">${i.cat}</span></span></td>
            <td>${i.ward}</td>
            <td>${prioBadge(i.priority)}</td>
            <td>${statusBadge(i.status)}</td>
            <td><span style="color:#818cf8;font-weight:700">${i.ai}%</span></td>
            <td style="white-space:nowrap">${i.date}</td>
            <td onclick="event.stopPropagation()">
              <button class="btn btn-g btn-sm" onclick="showIssueDetail('${i.id}')">View</button>
            </td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>
</div>`;
""")

w("""
// ---- AI ANALYSIS PAGE ----
PAGES['citizen_ai-analysis'] = () => `
<div class="anim-fade-up">
  <div class="ph">
    <div class="ph-top">
      <div>
        <div class="ph-title"><span class="ph-title-icon">🤖</span>AI Analysis Center</div>
        <div class="ph-subtitle">Real-time AI insights, pattern detection, and predictive analysis for your area.</div>
      </div>
      <div class="ph-actions">
        <button class="btn btn-g btn-sm">🔄 Refresh</button>
        <button class="btn btn-p btn-sm">Export Report</button>
      </div>
    </div>
  </div>

  <!-- AI Status Banner -->
  <div style="background:linear-gradient(135deg,rgba(99,102,241,.12),rgba(6,182,212,.08));border:1px solid rgba(99,102,241,.25);border-radius:14px;padding:18px 22px;margin-bottom:20px;display:flex;align-items:center;gap:16px">
    <div style="font-size:32px">🧠</div>
    <div style="flex:1">
      <div style="font-weight:700;font-size:14px;color:var(--t1);margin-bottom:4px">AI Engine Status: <span style="color:#34d399">● Active</span></div>
      <div style="font-size:12px;color:var(--t3)">Processing 347 new complaints · 98.2% accuracy · Last updated 2 min ago</div>
    </div>
    <div style="text-align:right">
      <div style="font-size:22px;font-weight:800;font-family:'Plus Jakarta Sans',sans-serif;color:var(--t1)" data-count="98">0</div>
      <div style="font-size:11px;color:var(--t4)">% Accuracy</div>
    </div>
  </div>

  <!-- AI Insights Grid -->
  <div class="grid-3 mb16">
    <div class="ai-card">
      <div class="ai-card-icon">🔮</div>
      <div class="ai-card-label">Predicted Surge</div>
      <div class="ai-card-text">Water supply complaints will increase by <strong style="color:var(--t1)">40%</strong> in Ward 3–6 over the next 2 weeks due to seasonal patterns.</div>
    </div>
    <div class="ai-card">
      <div class="ai-card-icon">🎯</div>
      <div class="ai-card-label">Smart Bundling</div>
      <div class="ai-card-text"><strong style="color:var(--t1)">12 complaints</strong> in Ward 7 have been auto-bundled into 3 batches, saving an estimated ₹1.2L in resolution costs.</div>
    </div>
    <div class="ai-card">
      <div class="ai-card-icon">⚠️</div>
      <div class="ai-card-label">Anomaly Detected</div>
      <div class="ai-card-text">Unusual spike in healthcare complaints in Ward 1. AI suspects a seasonal health event. Flagged for MP review.</div>
    </div>
  </div>

  <div class="grid-21 mb16">
    <!-- Category Analysis -->
    <div class="card">
      <div class="card-h"><div class="card-h-title">📊 Category Distribution This Month</div></div>
      <div class="card-b">
        ${makeBarChart(
          [{l:'Infra',v:38},{l:'Health',v:22},{l:'Water',v:18},{l:'Sanit.',v:12},{l:'Edu',v:8},{l:'Traffic',v:15},{l:'Other',v:10}],
          ['#6366f1','#ef4444','#06b6d4','#10b981','#ec4899','#f97316','#8b5cf6']
        )}
        <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px">
          ${[['Infrastructure','#6366f1',38],['Healthcare','#ef4444',22],['Water','#06b6d4',18],['Sanitation','#10b981',12],['Education','#ec4899',8]].map(([l,c,v])=>`
          <div style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--t3)">
            <span style="width:8px;height:8px;border-radius:50%;background:${c};display:inline-block"></span>${l} <strong style="color:var(--t1)">${v}%</strong>
          </div>`).join('')}
        </div>
      </div>
    </div>

    <!-- AI Confidence -->
    <div class="card">
      <div class="card-h"><div class="card-h-title">🎯 AI Confidence by Category</div></div>
      <div class="card-b">
        ${[['Infrastructure','#6366f1',97],['Healthcare','#ef4444',94],['Water Supply','#06b6d4',99],['Sanitation','#10b981',92],['Education','#ec4899',88],['Traffic','#f97316',95]].map(([l,c,v])=>`
        <div style="margin-bottom:12px">
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;font-size:12px">
            <span style="color:var(--t3)">${l}</span>
            <span style="color:var(--t1);font-weight:700">${v}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="background:${c};width:0%" data-w="${v}%"></div>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </div>

  <!-- Priority Distribution -->
  <div class="card">
    <div class="card-h"><div class="card-h-title">🚨 Priority Distribution</div></div>
    <div class="card-b">
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">
        ${[
          ['Critical','#ef4444','🔴',47,'Immediate action required'],
          ['High','#f97316','🟠',134,'Urgent attention needed'],
          ['Medium','#f59e0b','🟡',289,'Important to address'],
          ['Low','#10b981','🟢',778,'General improvements'],
        ].map(([l,c,ic,v,sub])=>`
        <div style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:16px;text-align:center;border-top:3px solid ${c}">
          <div style="font-size:24px;margin-bottom:6px">${ic}</div>
          <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:24px;font-weight:800;color:var(--t1)" data-count="${v}">0</div>
          <div style="font-size:12px;font-weight:700;color:${c};margin-bottom:3px">${l}</div>
          <div style="font-size:10px;color:var(--t4)">${sub}</div>
        </div>`).join('')}
      </div>
    </div>
  </div>
</div>`;

// ---- INSIGHTS PAGE ----
PAGES['citizen_insights'] = () => `
<div class="anim-fade-up">
  <div class="ph">
    <div class="ph-title"><span class="ph-title-icon">📈</span>Constituency Insights</div>
    <div class="ph-subtitle">Data-driven understanding of your area's development status.</div>
  </div>

  <div class="grid-3 mb16">
    ${[
      {icon:'🏆',label:'Development Score',val:'84/100',sub:'↑ 6 pts from last month',c:'rgba(99,102,241,.15)',bc:'rgba(99,102,241,.3)'},
      {icon:'⚡',label:'Resolution Speed',val:'47 hrs',sub:'Best in district ↑',c:'rgba(16,185,129,.12)',bc:'rgba(16,185,129,.25)'},
      {icon:'😊',label:'Citizen Satisfaction',val:'87%',sub:'Based on 2,847 ratings',c:'rgba(245,158,11,.12)',bc:'rgba(245,158,11,.25)'},
    ].map(c=>`
    <div class="card" style="border-color:${c.bc}">
      <div class="card-b" style="background:${c.c};text-align:center;padding:28px">
        <div style="font-size:36px;margin-bottom:10px">${c.icon}</div>
        <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:28px;font-weight:800;color:var(--t1);margin-bottom:4px">${c.val}</div>
        <div style="font-size:13px;font-weight:700;color:var(--t2);margin-bottom:4px">${c.label}</div>
        <div style="font-size:11px;color:var(--t4)">${c.sub}</div>
      </div>
    </div>`).join('')}
  </div>

  <div class="grid-2 mb16">
    <div class="card">
      <div class="card-h"><div class="card-h-title">📅 Monthly Trends</div></div>
      <div class="card-b">
        ${makeBarChart(
          [{l:'Jan',v:124},{l:'Feb',v:98},{l:'Mar',v:156},{l:'Apr',v:203},{l:'May',v:178},{l:'Jun',v:247}],
          ['linear-gradient(to top,rgba(99,102,241,.9),rgba(6,182,212,.7))']
        )}
      </div>
    </div>
    <div class="card">
      <div class="card-h"><div class="card-h-title">🏆 Ward Comparison</div></div>
      <div class="card-b">
        ${[['Ward 7 (Yours)','#6366f1',78],['Ward 12','#06b6d4',65],['Ward 3','#10b981',71],['Ward 9','#f97316',58],['Ward 1','#ef4444',44]].map(([l,c,v])=>`
        <div style="margin-bottom:11px">
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;font-size:12px">
            <span style="color:var(--t3)">${l}</span>
            <span style="color:var(--t1);font-weight:700">${v}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="background:${c};width:0%" data-w="${v}%"></div>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </div>
</div>`;
""")

w("""
// ---- NOTIFICATIONS PAGE ----
PAGES['citizen_notifications'] = () => `
<div class="anim-fade-up">
  <div class="ph">
    <div class="ph-top">
      <div>
        <div class="ph-title"><span class="ph-title-icon">🔔</span>Notifications</div>
        <div class="ph-subtitle">Stay updated on your complaints and constituency activity.</div>
      </div>
      <div class="ph-actions">
        <button class="btn btn-g btn-sm" onclick="document.querySelectorAll('.notif-item.unread').forEach(el=>el.classList.remove('unread'))">Mark all read</button>
      </div>
    </div>
  </div>

  <div style="max-width:680px">
    <div style="font-size:12px;font-weight:700;color:var(--t4);text-transform:uppercase;letter-spacing:.6px;margin-bottom:10px">Today</div>
    ${NOTIFS.map(n=>`
    <div class="notif-item ${n.unread?'unread':''}" onclick="this.classList.remove('unread')">
      <div class="notif-icon" style="background:${n.color}">${n.icon}</div>
      <div class="notif-content">
        <div class="notif-title">${n.title}</div>
        <div class="notif-desc">${n.desc}</div>
        <div class="notif-time">${n.time}</div>
      </div>
      ${n.unread?'<div class="notif-unread-dot"></div>':''}
    </div>`).join('')}
  </div>
</div>`;

// ---- REPORTS PAGE ----
PAGES['citizen_reports'] = () => `
<div class="anim-fade-up">
  <div class="ph">
    <div class="ph-title"><span class="ph-title-icon">📊</span>Reports</div>
    <div class="ph-subtitle">Download and view detailed reports on constituency performance.</div>
  </div>
  <div class="grid-3 mb16">
    ${[
      {icon:'📅',title:'Weekly Summary',desc:'Complaint trends, resolutions, and AI insights for this week.',btn:'Download PDF',c:'rgba(99,102,241,.15)',bc:'rgba(99,102,241,.3)'},
      {icon:'📆',title:'Monthly Report',desc:'Comprehensive monthly analysis with ward-level breakdown.',btn:'Download PDF',c:'rgba(6,182,212,.12)',bc:'rgba(6,182,212,.25)'},
      {icon:'📈',title:'Annual Report',desc:'Full year development progress, scores, and comparisons.',btn:'Download PDF',c:'rgba(16,185,129,.12)',bc:'rgba(16,185,129,.25)'},
    ].map(r=>`
    <div class="card" style="border-color:${r.bc}">
      <div class="card-b" style="background:${r.c};padding:24px">
        <div style="font-size:32px;margin-bottom:12px">${r.icon}</div>
        <div style="font-size:15px;font-weight:700;color:var(--t1);margin-bottom:8px">${r.title}</div>
        <div style="font-size:12px;color:var(--t3);margin-bottom:16px">${r.desc}</div>
        <button class="btn btn-p btn-sm btn-full">${r.btn}</button>
      </div>
    </div>`).join('')}
  </div>
</div>`;

// ---- PROFILE PAGE ----
PAGES['citizen_profile'] = () => `
<div class="anim-fade-up">
  <div class="ph"><div class="ph-title"><span class="ph-title-icon">👤</span>My Profile</div></div>
  <div style="max-width:640px">
    <div class="card mb16">
      <div class="card-b">
        <div style="display:flex;align-items:center;gap:20px;margin-bottom:24px">
          <div style="width:72px;height:72px;border-radius:50%;background:linear-gradient(135deg,#4f46e5,#7c3aed);display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:700;color:#fff;flex-shrink:0">AK</div>
          <div>
            <div style="font-size:20px;font-weight:800;color:var(--t1)">Amit Kumar</div>
            <div style="font-size:13px;color:var(--t4)">Citizen · Ward 7, Lucknow</div>
            <div style="margin-top:6px;display:flex;gap:6px">
              <span class="badge b-resolved"><span class="bd"></span>Verified Citizen</span>
              <span class="badge b-ai"><span class="bd"></span>Active User</span>
            </div>
          </div>
          <button class="btn btn-g" style="margin-left:auto">Edit Profile</button>
        </div>
        <div class="divider"></div>
        <div class="form-grid" style="margin-top:16px">
          <div class="form-group" style="margin:0">
            <div class="form-label">Full Name</div>
            <input class="inp" value="Amit Kumar" readonly/>
          </div>
          <div class="form-group" style="margin:0">
            <div class="form-label">Mobile Number</div>
            <input class="inp" value="+91 98765 43210" readonly/>
          </div>
          <div class="form-group" style="margin:0;margin-top:14px">
            <div class="form-label">Email Address</div>
            <input class="inp" value="amit.kumar@email.com" readonly/>
          </div>
          <div class="form-group" style="margin:0;margin-top:14px">
            <div class="form-label">Aadhaar (Masked)</div>
            <input class="inp" value="XXXX XXXX 3210" readonly/>
          </div>
        </div>
      </div>
      <div class="card-f">
        <div style="font-size:12px;color:var(--t4)">Member since January 2024 · <strong style="color:var(--t1)">8 complaints</strong> submitted</div>
        <button class="btn btn-g btn-sm" onclick="loadPage('settings')">Settings →</button>
      </div>
    </div>
  </div>
</div>`;

// ---- SETTINGS PAGE ----
PAGES['citizen_settings'] = () => `
<div class="anim-fade-up">
  <div class="ph"><div class="ph-title"><span class="ph-title-icon">⚙️</span>Settings</div></div>
  <div style="max-width:640px">
    ${[
      {title:'Notifications', items:[
        ['Email Notifications','Receive updates via email'],
        ['SMS Alerts','Get SMS for status changes'],
        ['Push Notifications','Browser push notifications'],
      ]},
      {title:'Privacy', items:[
        ['Public Profile','Allow others to see your profile'],
        ['Anonymous Complaints','Submit complaints anonymously'],
        ['Data Sharing','Share data for AI improvement'],
      ]},
      {title:'Language & Region', items:[
        ['Language','Hindi / English'],
        ['Region','Uttar Pradesh'],
      ]},
    ].map(sec=>`
    <div class="card mb16">
      <div class="card-h"><div class="card-h-title">${sec.title}</div></div>
      <div class="card-b">
        ${sec.items.map(([l,s],i)=>`
        <div style="display:flex;align-items:center;justify-content:space-between;padding:${i?'12px':'0'} 0 12px;border-bottom:${i<sec.items.length-1?'1px solid var(--bo)':'none'}">
          <div>
            <div style="font-size:13px;font-weight:600;color:var(--t1)">${l}</div>
            <div style="font-size:12px;color:var(--t4)">${s}</div>
          </div>
          <label style="position:relative;width:42px;height:24px;cursor:pointer">
            <input type="checkbox" checked style="opacity:0;width:0;height:0;position:absolute"/>
            <span style="position:absolute;inset:0;background:var(--pd);border-radius:100px;transition:.3s">
              <span style="position:absolute;top:3px;left:3px;width:18px;height:18px;background:#fff;border-radius:50%;transition:.3s;transform:translateX(18px)"></span>
            </span>
          </label>
        </div>`).join('')}
      </div>
    </div>`).join('')}
    <div style="text-align:center;padding:16px">
      <button class="btn btn-danger btn-sm" onclick="if(confirm('Sign out?'))location.href='index.html'">Sign Out</button>
    </div>
  </div>
</div>`;

// ---- MP DASHBOARD ----
PAGES['mp_dashboard'] = () => `
<div class="anim-fade-up">
  <div class="ph">
    <div class="ph-top">
      <div>
        <div class="ph-title"><span class="ph-title-icon">🏛️</span>Good morning, Rajesh Kumar!</div>
        <div class="ph-subtitle">MP, Lucknow East · Constituency overview for today.</div>
      </div>
      <div class="ph-actions">
        <button class="btn btn-g btn-sm">📅 June 2026</button>
        <button class="btn btn-p btn-sm">📤 Share Report</button>
      </div>
    </div>
  </div>

  <div class="kpi-grid mb16">
    ${[
      {label:'Total Constituency',val:'2847',icon:'📋',color:'#6366f1',change:'↑ 127 this week'},
      {label:'Critical Issues',val:'47',icon:'🚨',color:'#ef4444',change:'↑ 6 new today'},
      {label:'Resolved This Month',val:'423',icon:'✅',color:'#10b981',change:'↑ 34% rate'},
      {label:'Pending Action',val:'156',icon:'⏳',color:'#f59e0b',change:'Avg 47hr wait'},
      {label:'AI Inbox (Unread)',val:'12',icon:'🤖',color:'#8b5cf6',change:'Priority queue'},
      {label:'Citizen Satisfaction',val:'87',icon:'⭐',color:'#f59e0b',change:'% rating'},
      {label:'Departments Active',val:'8',icon:'🏢',color:'#06b6d4',change:'All departments'},
      {label:'Dev. Score',val:'84',icon:'🏆',color:'#10b981',change:'/100 pts this month'},
    ].map(k=>`
    <div class="kpi" style="border-color:rgba(${k.color==='#6366f1'?'99,102,241':k.color==='#ef4444'?'239,68,68':k.color==='#10b981'?'16,185,129':k.color==='#f59e0b'?'245,158,11':k.color==='#8b5cf6'?'139,92,246':k.color==='#06b6d4'?'6,182,212':'255,255,255'},.2)">
      <div class="kpi-icon-wrap" style="background:${k.color}22"><span>${k.icon}</span></div>
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-val" data-count="${k.val}">0</div>
      <div class="kpi-change kpi-up">${k.change}</div>
      <div class="kpi-bar" style="background:${k.color}"></div>
    </div>`).join('')}
  </div>

  <div class="grid-3 mb16">
    <div class="ai-card">
      <div class="ai-card-icon">🔥</div>
      <div class="ai-card-label">AI Priority Alert</div>
      <div class="ai-card-text">Healthcare complaints in Ward 1 surged <strong style="color:var(--t1)">180%</strong> this week. Immediate inspection recommended.</div>
    </div>
    <div class="ai-card">
      <div class="ai-card-icon">💰</div>
      <div class="ai-card-label">Budget Optimization</div>
      <div class="ai-card-text">AI identified <strong style="color:var(--t1)">23 complaints</strong> that can be bundled, saving an estimated <strong style="color:var(--t1)">₹3.4L</strong> in contractor fees.</div>
    </div>
    <div class="ai-card">
      <div class="ai-card-icon">📊</div>
      <div class="ai-card-label">Performance vs. Last Month</div>
      <div class="ai-card-text">Resolution rate improved by <strong style="color:var(--t1)">34%</strong>. Your constituency ranks <strong style="color:var(--t1)">#2</strong> out of 15 in the district.</div>
    </div>
  </div>

  <div class="grid-21 mb16">
    <div class="card">
      <div class="card-h"><div class="card-h-title">🚨 Critical Issues Requiring Your Attention</div></div>
      <div class="card-b">
        <div class="issue-list">
          ${ISSUES.filter(i=>i.priority==='critical').map(issue=>`
          <div class="issue-card ic-${issue.priority}">
            <div class="issue-card-top">
              <div class="issue-cat-icon" style="background:${issue.cc}">${issue.ci}</div>
              <div class="issue-info">
                <div class="issue-title">${issue.title}</div>
                <div class="issue-meta">
                  <span class="issue-meta-item">${I.map}<span>${issue.ward}</span></span>
                  <span class="issue-meta-item">👍 ${issue.votes} votes</span>
                  <span class="issue-meta-item">Dept: ${issue.dept}</span>
                </div>
              </div>
              ${prioBadge(issue.priority)}
            </div>
            <div class="issue-card-bottom">
              ${statusBadge(issue.status)}
              <div class="issue-ai-conf">${I.ai}<span>${issue.ai}% confidence</span></div>
              <button class="btn btn-p btn-sm" onclick="assignIssue('${issue.id}')">Assign →</button>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </div>
    <div style="display:flex;flex-direction:column;gap:16px">
      <div class="card">
        <div class="card-h"><div class="card-h-title">🎯 Priority Split</div></div>
        <div class="card-b">
          ${makeDonut(
            [{l:'Critical',v:47,c:'#ef4444'},{l:'High',v:134,c:'#f97316'},{l:'Medium',v:289,c:'#f59e0b'},{l:'Low',v:778,c:'#10b981'}],
            1248, 'Issues', 90
          )}
        </div>
      </div>
      <div class="card">
        <div class="card-h"><div class="card-h-title">⚡ Recent Activity</div></div>
        <div class="card-b">${makeActivity(ACTIVITIES.slice(0,3))}</div>
      </div>
    </div>
  </div>
</div>`;

function assignIssue(id) {
  openModal('Assign Issue ' + id, `
    <div class="form-group"><label class="form-label">Assign to Department</label>
      <select class="inp"><option>PWD Department</option><option>Jal Nigam</option><option>Health Department</option><option>MCD</option></select>
    </div>
    <div class="form-group"><label class="form-label">Priority</label>
      <select class="inp"><option>Critical</option><option>High</option><option>Medium</option></select>
    </div>
    <div class="form-group"><label class="form-label">Notes</label>
      <textarea class="inp" rows="3" placeholder="Add assignment notes..."></textarea>
    </div>
    <button class="btn btn-p btn-full" onclick="closeModal()">✅ Assign Issue</button>`);
}

// ---- ADMIN DASHBOARD ----
PAGES['admin_dashboard'] = () => `
<div class="anim-fade-up">
  <div class="ph">
    <div class="ph-top">
      <div>
        <div class="ph-title"><span class="ph-title-icon">⚙️</span>System Overview</div>
        <div class="ph-subtitle">Platform-wide statistics, AI health, and management controls.</div>
      </div>
      <div class="ph-actions">
        <button class="btn btn-g btn-sm">🔄 Refresh</button>
        <button class="btn btn-p btn-sm">+ Add MP</button>
      </div>
    </div>
  </div>

  <div class="kpi-grid mb16">
    ${[
      {label:'Total Users',val:'2400000',icon:'👥',color:'#6366f1',change:'↑ 12% this quarter'},
      {label:'MPs Onboarded',val:'500',icon:'🏛️',color:'#06b6d4',change:'28 states covered'},
      {label:'Total Complaints',val:'1247000',icon:'📋',color:'#8b5cf6',change:'Platform total'},
      {label:'AI Model Accuracy',val:'98',icon:'🤖',color:'#10b981',change:'% last 30 days'},
      {label:'System Uptime',val:'99',icon:'🟢',color:'#10b981',change:'.97% this month'},
      {label:'Avg Resolution',val:'47',icon:'⏱️',color:'#f59e0b',change:'hrs — ↓ 34%'},
      {label:'Active Sessions',val:'12847',icon:'⚡',color:'#f97316',change:'Right now'},
      {label:'AI Requests/hr',val:'45000',icon:'🔄',color:'#ec4899',change:'Peak: 120K/hr'},
    ].map(k=>`
    <div class="kpi">
      <div class="kpi-icon-wrap" style="background:${k.color}22"><span style="font-size:18px">${k.icon}</span></div>
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-val" data-count="${k.val.replace('%','')}">0</div>
      <div class="kpi-change kpi-up">${k.change}</div>
      <div class="kpi-bar" style="background:${k.color}"></div>
    </div>`).join('')}
  </div>

  <div class="grid-3 mb16">
    <div class="ai-card">
      <div class="ai-card-icon">🚀</div>
      <div class="ai-card-label">AI Engine Health</div>
      <div class="ai-card-text">All models operational. NLP accuracy at <strong style="color:var(--t1)">98.2%</strong>. Next scheduled training: <strong style="color:var(--t1)">July 10</strong>.</div>
    </div>
    <div class="ai-card">
      <div class="ai-card-icon">🔐</div>
      <div class="ai-card-label">Security Status</div>
      <div class="ai-card-text"><strong style="color:#34d399">No threats detected</strong>. Last security scan: 30 min ago. SSL certificates valid. 0 failed logins.</div>
    </div>
    <div class="ai-card">
      <div class="ai-card-icon">📊</div>
      <div class="ai-card-label">Platform Growth</div>
      <div class="ai-card-text">Platform grew <strong style="color:var(--t1)">47%</strong> this quarter. New feature adoption rate: <strong style="color:var(--t1)">68%</strong>.</div>
    </div>
  </div>

  <div class="grid-21">
    <div class="card">
      <div class="card-h"><div class="card-h-title">📊 Platform Usage (Last 7 Days)</div></div>
      <div class="card-b">
        ${makeBarChart(
          [{l:'Mon',v:12400},{l:'Tue',v:15600},{l:'Wed',v:11200},{l:'Thu',v:18900},{l:'Fri',v:14300},{l:'Sat',v:9800},{l:'Sun',v:13200}],
          ['linear-gradient(to top,rgba(99,102,241,.9),rgba(139,92,246,.6))']
        )}
      </div>
    </div>
    <div class="card">
      <div class="card-h"><div class="card-h-title">⚡ System Activity</div></div>
      <div class="card-b">${makeActivity(ACTIVITIES)}</div>
    </div>
  </div>
</div>`;

// Shared aliases
['mp_ai-analysis','mp_my-complaints','mp_insights','mp_notifications','mp_reports','mp_profile','mp_settings',
 'admin_ai-analysis','admin_my-complaints','admin_insights','admin_notifications','admin_reports','admin_profile','admin_settings'].forEach(k => {
  const [p, pg] = k.split('_');
  PAGES[k] = PAGES['citizen_'+pg] || PAGES['citizen_dashboard'];
});

// ---- ISSUE DETAIL ----
function showIssueDetail(id) {
  const issue = ISSUES.find(i=>i.id===id);
  if(!issue) return;
  openModal('Issue Details — ' + id, `
    <div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">
        <div style="width:48px;height:48px;border-radius:12px;background:${issue.cc};display:flex;align-items:center;justify-content:center;font-size:24px">${issue.ci}</div>
        <div>
          <div style="font-size:15px;font-weight:700;color:var(--t1)">${issue.title}</div>
          <div style="font-size:12px;color:var(--t4)">${issue.ward} · ${issue.date}</div>
        </div>
        <div style="margin-left:auto">${prioBadge(issue.priority)}</div>
      </div>
      <div class="divider"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:16px 0">
        <div style="background:var(--card);border:1px solid var(--bo);border-radius:10px;padding:12px">
          <div style="font-size:10px;color:var(--t4);font-weight:700;text-transform:uppercase;margin-bottom:3px">Status</div>
          <div>${statusBadge(issue.status)}</div>
        </div>
        <div style="background:var(--card);border:1px solid var(--bo);border-radius:10px;padding:12px">
          <div style="font-size:10px;color:var(--t4);font-weight:700;text-transform:uppercase;margin-bottom:3px">Department</div>
          <div style="font-size:13px;font-weight:600;color:var(--t1)">${issue.dept}</div>
        </div>
        <div style="background:rgba(99,102,241,.08);border:1px solid rgba(99,102,241,.2);border-radius:10px;padding:12px">
          <div style="font-size:10px;color:#818cf8;font-weight:700;text-transform:uppercase;margin-bottom:3px">AI Confidence</div>
          <div style="font-size:16px;font-weight:800;color:var(--t1)">${issue.ai}%</div>
        </div>
        <div style="background:var(--card);border:1px solid var(--bo);border-radius:10px;padding:12px">
          <div style="font-size:10px;color:var(--t4);font-weight:700;text-transform:uppercase;margin-bottom:3px">Votes</div>
          <div style="font-size:16px;font-weight:800;color:var(--t1)">👍 ${issue.votes}</div>
        </div>
      </div>
      <div style="background:var(--card);border:1px solid var(--bo);border-radius:10px;padding:14px;margin-bottom:16px">
        <div style="font-size:12px;font-weight:700;color:var(--t3);margin-bottom:6px">Description</div>
        <div style="font-size:13px;color:var(--t2);line-height:1.7">${issue.desc}</div>
      </div>
      <div style="display:flex;gap:8px">
        <button class="btn btn-success" onclick="closeModal()">✓ Mark Resolved</button>
        <button class="btn btn-p" onclick="assignIssue('${issue.id}');void(0)">Assign to Dept</button>
        <button class="btn btn-g" onclick="closeModal()">Close</button>
      </div>
    </div>`);
}
</script>
</body>
</html>""")

out.close()
print("Build complete! janvoice-ai.html written.")
import os
size = os.path.getsize("janvoice-ai.html")
print(f"File size: {size:,} bytes ({size//1024} KB)")
