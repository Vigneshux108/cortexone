import { useState } from "react";

// ── Icons ──────────────────────────────────────────────────────────────────
const Icon = ({ d, size = 16, color = "currentColor", strokeWidth = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const SearchIcon = () => <Icon d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />;
const BellIcon = () => <Icon d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />;
const ChevronRightIcon = () => <Icon d="M9 18l6-6-6-6" size={14} />;
const ChevronDownIcon = () => <Icon d="M6 9l6 6 6-6" size={14} />;
const ArrowLeftIcon = () => <Icon d="M19 12H5M12 5l-7 7 7 7" size={16} />;
const RefreshIcon = () => <Icon d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" size={14} />;
const SettingsIcon = () => <Icon d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" size={16} />;
const FileTextIcon = () => <Icon d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8" size={16} />;
const LayersIcon = () => <Icon d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" size={16} />;
const MonitorIcon = () => <Icon d="M20 3H4a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1zM8 21h8M12 17v4" size={16} />;
const WrenchIcon = () => <Icon d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" size={16} />;
const CodeIcon = () => <Icon d="M16 18l6-6-6-6M8 6l-6 6 6 6" size={16} />;
const BarChartIcon = () => <Icon d="M12 20V10M18 20V4M6 20v-4" size={16} />;
const UsersIcon = () => <Icon d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" size={16} />;
const PlusIcon = () => <Icon d="M12 5v14M5 12h14" size={14} />;
const RecordIcon = () => <Icon d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z" />;
const SparkleIcon = () => <Icon d="M12 3l1.88 5.47L19 10l-5.12 3.53L15.76 19 12 15.93 8.24 19l1.88-5.47L5 10l5.12-1.53z" size={14} />;
const DatabaseIcon = () => <Icon d="M12 2C6.48 2 2 4.24 2 7v10c0 2.76 4.48 5 10 5s10-2.24 10-5V7c0-2.76-4.48-5-10-5zM2 12c0 2.76 4.48 5 10 5s10-2.24 10-5M2 7c0 2.76 4.48 5 10 5s10-2.24 10-5" size={16} />;
const SaveIcon = () => <Icon d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2zM17 21v-8H7v8M7 3v5h8" size={14} />;
const EnrichIcon = () => <Icon d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" size={14} />;
const TaskIcon = () => <Icon d="M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" size={16} />;
const EditIcon = () => <Icon d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" size={14} />;
const TrashIcon = () => <Icon d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" size={14} color="#ef4444" />;
const ShieldIcon = () => <Icon d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" size={16} />;
const LockIcon = () => <Icon d="M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zM7 11V7a5 5 0 0 1 10 0v4" size={16} />;
const UserPlusIcon = () => <Icon d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M8.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM20 8v6M23 11h-6" size={16} />;
const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
);
const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
);

// ── Styles ────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --c1-navy: #0D1B2A;
    --c1-dark: #111827;
    --c1-blue: #2563EB;
    --c1-blue-light: #3B82F6;
    --c1-indigo: #4338CA;
    --c1-purple: #7C3AED;
    --c1-red: #EF4444;
    --c1-green: #10B981;
    --c1-yellow: #F59E0B;
    --c1-orange: #F97316;
    --c1-gray-50: #F9FAFB;
    --c1-gray-100: #F3F4F6;
    --c1-gray-200: #E5E7EB;
    --c1-gray-300: #D1D5DB;
    --c1-gray-400: #9CA3AF;
    --c1-gray-500: #6B7280;
    --c1-gray-600: #4B5563;
    --c1-gray-700: #374151;
    --c1-gray-800: #1F2937;
    --c1-gray-900: #111827;
    --font: 'Geist', sans-serif;
    --mono: 'Geist Mono', monospace;
    --radius: 8px;
    --shadow-sm: 0 1px 2px rgba(0,0,0,.05);
    --shadow: 0 1px 3px rgba(0,0,0,.1), 0 1px 2px rgba(0,0,0,.06);
    --shadow-md: 0 4px 6px rgba(0,0,0,.07), 0 2px 4px rgba(0,0,0,.06);
    --shadow-lg: 0 10px 15px rgba(0,0,0,.1), 0 4px 6px rgba(0,0,0,.05);
  }

  body { font-family: var(--font); background: var(--c1-gray-50); color: var(--c1-gray-900); -webkit-font-smoothing: antialiased; }

  /* ── Layout ── */
  .app { min-height: 100vh; display: flex; flex-direction: column; background: #fff; }

  /* ── Topnav ── */
  .topnav {
    height: 56px; display: flex; align-items: center; gap: 16px;
    padding: 0 20px; border-bottom: 1px solid var(--c1-gray-200);
    background: #fff; position: sticky; top: 0; z-index: 100;
  }
  .topnav-logo { display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 600; color: var(--c1-gray-900); text-decoration: none; }
  .logo-box { width: 32px; height: 32px; background: var(--c1-gray-900); color: #fff; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; letter-spacing: -0.5px; }
  .topnav-search { flex: 1; max-width: 480px; position: relative; }
  .topnav-search input { width: 100%; height: 36px; border: 1px solid var(--c1-gray-200); border-radius: 8px; padding: 0 12px 0 36px; font-size: 13.5px; font-family: var(--font); color: var(--c1-gray-600); background: var(--c1-gray-50); outline: none; }
  .topnav-search input::placeholder { color: var(--c1-gray-400); }
  .topnav-search input:focus { border-color: var(--c1-blue); background: #fff; }
  .search-icon { position: absolute; left: 10px; top: 50%; transform: translateY(-50%); color: var(--c1-gray-400); }
  .topnav-actions { margin-left: auto; display: flex; align-items: center; gap: 10px; }
  .btn-access { height: 34px; padding: 0 14px; border: 1px solid var(--c1-gray-300); border-radius: 8px; font-size: 13px; font-family: var(--font); font-weight: 500; cursor: pointer; background: #fff; color: var(--c1-gray-700); display: flex; align-items: center; gap: 6px; }
  .btn-access:hover { background: var(--c1-gray-50); }
  .icon-btn { width: 34px; height: 34px; border-radius: 8px; border: none; background: transparent; cursor: pointer; display: flex; align-items: center; justify-content: center; color: var(--c1-gray-500); position: relative; }
  .icon-btn:hover { background: var(--c1-gray-100); }
  .notif-dot { width: 7px; height: 7px; background: var(--c1-blue); border-radius: 50%; position: absolute; top: 6px; right: 6px; border: 1.5px solid #fff; }
  .avatar { width: 34px; height: 34px; border-radius: 50%; background: var(--c1-gray-800); display: flex; align-items: center; justify-content: center; cursor: pointer; }

  /* ── Hero Banner ── */
  .hero-banner {
    margin: 20px 20px 0;
    background: linear-gradient(135deg, #1e3a6e 0%, #1a2f5a 40%, #2d1b69 80%, #3b0764 100%);
    border-radius: 12px; padding: 28px 32px; color: #fff;
    display: flex; align-items: center; justify-content: space-between;
    position: relative; overflow: hidden;
  }
  .hero-banner::before {
    content: ''; position: absolute; right: 140px; top: 50%; transform: translateY(-50%);
    width: 80px; height: 80px; background: rgba(255,255,255,0.04); border-radius: 50%;
    box-shadow: 0 0 0 20px rgba(255,255,255,0.03);
  }
  .hero-tag { display: flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #fbbf24; margin-bottom: 10px; }
  .hero-title { font-size: 28px; font-weight: 700; line-height: 1.15; margin-bottom: 10px; }
  .hero-sub { font-size: 13.5px; color: rgba(255,255,255,0.7); line-height: 1.55; max-width: 420px; }
  .hero-btns { display: flex; gap: 12px; flex-shrink: 0; }
  .btn-add { height: 38px; padding: 0 18px; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.2); border-radius: 8px; color: #fff; font-size: 13px; font-family: var(--font); font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 6px; backdrop-filter: blur(4px); }
  .btn-add:hover { background: rgba(255,255,255,0.22); }
  .btn-record { height: 38px; padding: 0 18px; background: var(--c1-red); border: none; border-radius: 8px; color: #fff; font-size: 13px; font-family: var(--font); font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 7px; }
  .btn-record:hover { background: #dc2626; }
  .record-dot { width: 7px; height: 7px; background: #fff; border-radius: 50%; animation: pulse 1.4s ease-in-out infinite; }
  @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }

  /* ── Filter Bar ── */
  .filter-bar { padding: 18px 20px 0; display: flex; gap: 16px; }
  .filter-group { flex: 1; }
  .filter-label { font-size: 11px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--c1-gray-500); margin-bottom: 6px; }
  .filter-select { width: 100%; height: 36px; border: 1px solid var(--c1-gray-200); border-radius: 8px; padding: 0 12px; font-size: 13px; font-family: var(--font); color: var(--c1-gray-700); background: #fff; outline: none; cursor: pointer; appearance: none; background-image: url("data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236B7280' stroke-width='2' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 10px center; }

  /* ── Table ── */
  .table-wrap { margin: 18px 20px 20px; border: 1px solid var(--c1-gray-200); border-radius: 12px; overflow: hidden; background: #fff; }
  .table { width: 100%; border-collapse: collapse; }
  .table th { font-size: 11px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--c1-gray-500); padding: 12px 16px; text-align: left; border-bottom: 1px solid var(--c1-gray-200); background: var(--c1-gray-50); }
  .table td { padding: 14px 16px; border-bottom: 1px solid var(--c1-gray-100); font-size: 13.5px; color: var(--c1-gray-700); vertical-align: middle; }
  .table tr:last-child td { border-bottom: none; }
  .table tr:hover td { background: var(--c1-gray-50); }
  .use-case-cell { display: flex; align-items: center; gap: 12px; }
  .uc-icon { width: 34px; height: 34px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .uc-name { font-size: 13.5px; font-weight: 500; color: var(--c1-gray-900); }
  .uc-desc { font-size: 12px; color: var(--c1-gray-400); margin-top: 1px; }
  .badge { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 500; }
  .badge-inprogress { background: #dbeafe; color: #1d4ed8; }
  .badge-planning { background: #fef3c7; color: #92400e; }
  .badge-completed { background: #d1fae5; color: #065f46; }
  .badge-failed { background: #fee2e2; color: #991b1b; }
  .badge-running { background: #fef3c7; color: #92400e; }
  .btn-view { height: 30px; padding: 0 14px; border: 1px solid var(--c1-gray-200); border-radius: 6px; font-size: 12.5px; font-family: var(--font); font-weight: 500; color: var(--c1-blue); background: #fff; cursor: pointer; }
  .btn-view:hover { background: #eff6ff; border-color: var(--c1-blue); }

  /* ── Detail page shared ── */
  .detail-page { flex: 1; display: flex; flex-direction: column; }
  .detail-header { padding: 16px 24px 14px; border-bottom: 1px solid var(--c1-gray-200); }
  .breadcrumbs { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
  .breadcrumb-back { width: 28px; height: 28px; border-radius: 6px; border: none; background: transparent; cursor: pointer; display: flex; align-items: center; justify-content: center; color: var(--c1-gray-500); }
  .breadcrumb-back:hover { background: var(--c1-gray-100); }
  .breadcrumb-tag { padding: 2px 10px; border-radius: 20px; font-size: 12px; font-weight: 500; }
  .tag-dept { background: #dbeafe; color: #1d4ed8; }
  .tag-status { background: #fef3c7; color: #92400e; }
  .tag-type { background: #d1fae5; color: #065f46; }
  .detail-title { font-size: 22px; font-weight: 700; color: var(--c1-gray-900); margin-bottom: 6px; }
  .detail-meta { display: flex; align-items: center; gap: 16px; font-size: 13px; color: var(--c1-gray-500); }
  .detail-meta span { display: flex; align-items: center; gap: 5px; }
  .detail-actions { display: flex; align-items: center; gap: 10px; }
  .btn-refresh { height: 32px; padding: 0 12px; border: 1px solid var(--c1-gray-200); border-radius: 7px; font-size: 13px; font-family: var(--font); font-weight: 500; color: var(--c1-gray-600); background: #fff; cursor: pointer; display: flex; align-items: center; gap: 6px; }
  .btn-autobuild { height: 32px; padding: 0 14px; background: var(--c1-blue); border: none; border-radius: 7px; font-size: 13px; font-family: var(--font); font-weight: 500; color: #fff; cursor: pointer; display: flex; align-items: center; gap: 6px; }
  .btn-autobuild:hover { background: #1d4ed8; }

  /* ── Detail body ── */
  .detail-body { flex: 1; display: flex; }
  .sidebar-nav { width: 200px; border-right: 1px solid var(--c1-gray-200); padding: 16px 0; flex-shrink: 0; }
  .sidebar-section { font-size: 10.5px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--c1-gray-400); padding: 0 16px 8px; }
  .sidebar-item { display: flex; align-items: center; gap: 10px; padding: 8px 16px; font-size: 13.5px; color: var(--c1-gray-600); cursor: pointer; border-radius: 0; position: relative; }
  .sidebar-item:hover { background: var(--c1-gray-50); color: var(--c1-gray-900); }
  .sidebar-item.active { color: var(--c1-blue); font-weight: 500; }
  .sidebar-item.active .sidebar-icon { color: var(--c1-blue); }
  .sidebar-item.active::before { content: ''; position: absolute; left: 0; top: 4px; bottom: 4px; width: 3px; background: var(--c1-blue); border-radius: 0 3px 3px 0; }
  .sidebar-icon-wrap { width: 28px; height: 28px; border-radius: 7px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .sidebar-icon-wrap.active { background: var(--c1-blue); }
  .sidebar-icon-wrap.active svg { color: #fff; }
  .sidebar-chevron { margin-left: auto; color: var(--c1-gray-400); }

  /* ── Content Panel ── */
  .content-panel { flex: 1; padding: 20px; overflow-y: auto; }

  /* ── Source & Config ── */
  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .panel-card { border: 1px solid var(--c1-gray-200); border-radius: 12px; background: #fff; overflow: hidden; }
  .panel-card-header { padding: 14px 18px; border-bottom: 1px solid var(--c1-gray-100); display: flex; align-items: center; gap: 10px; }
  .panel-icon { width: 32px; height: 32px; border-radius: 8px; background: var(--c1-gray-100); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .panel-title { font-size: 14px; font-weight: 600; color: var(--c1-gray-900); }
  .panel-sub { font-size: 12px; color: var(--c1-gray-400); }
  .panel-body { padding: 16px 18px; }
  .code-block { background: var(--c1-gray-900); border-radius: 8px; padding: 16px; color: #e2e8f0; font-family: var(--mono); font-size: 12.5px; line-height: 1.7; min-height: 240px; overflow-y: auto; }
  .code-block .warn { color: #fbbf24; }
  .code-block .success { color: #34d399; }
  .code-block .info { color: #93c5fd; }
  .config-textarea { width: 100%; min-height: 160px; border: 1px solid var(--c1-gray-200); border-radius: 8px; padding: 12px; font-size: 13px; font-family: var(--font); color: var(--c1-gray-700); resize: vertical; outline: none; }
  .config-textarea:focus { border-color: var(--c1-blue); }
  .config-textarea::placeholder { color: var(--c1-gray-400); }
  .btn-save { height: 38px; padding: 0 18px; background: var(--c1-blue); border: none; border-radius: 8px; color: #fff; font-size: 13.5px; font-family: var(--font); font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 7px; width: 100%; justify-content: center; margin-top: 12px; }
  .btn-save:hover { background: #1d4ed8; }

  /* ── BRD / PRD ── */
  .doc-toolbar { display: flex; align-items: center; justify-content: space-between; padding: 12px 18px; border-bottom: 1px solid var(--c1-gray-100); }
  .doc-title-select { font-size: 14px; font-weight: 600; color: var(--c1-gray-900); display: flex; align-items: center; gap: 6px; cursor: pointer; }
  .doc-actions { display: flex; align-items: center; gap: 8px; }
  .btn-enrich { height: 32px; padding: 0 12px; border: 1px solid var(--c1-gray-200); border-radius: 7px; font-size: 12.5px; font-family: var(--font); font-weight: 500; color: var(--c1-gray-600); background: #fff; cursor: pointer; display: flex; align-items: center; gap: 6px; }
  .btn-regen { height: 32px; padding: 0 12px; border: 1.5px solid var(--c1-blue); border-radius: 7px; font-size: 12.5px; font-family: var(--font); font-weight: 500; color: var(--c1-blue); background: #fff; cursor: pointer; display: flex; align-items: center; gap: 6px; }
  .btn-regen:hover { background: #eff6ff; }
  .doc-content { padding: 28px 32px; }
  .doc-content h2 { font-size: 22px; font-weight: 700; margin-bottom: 20px; }
  .doc-content h3 { font-size: 15px; font-weight: 700; margin: 24px 0 10px; }
  .doc-content p { font-size: 13.5px; line-height: 1.7; color: var(--c1-gray-700); margin-bottom: 10px; }
  .doc-content ul { padding-left: 20px; }
  .doc-content li { font-size: 13.5px; line-height: 1.7; color: var(--c1-gray-700); margin-bottom: 4px; }
  .doc-content strong { color: var(--c1-gray-900); }

  /* ── Code Studio ── */
  .code-studio { display: flex; flex-direction: column; height: calc(100vh - 160px); }
  .code-studio-toolbar { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; border-bottom: 1px solid var(--c1-gray-200); background: var(--c1-gray-50); flex-shrink: 0; }
  .code-studio-title { display: flex; align-items: center; gap: 8px; font-size: 13.5px; font-weight: 600; color: var(--c1-gray-800); }
  .studio-menus { display: flex; gap: 2px; }
  .studio-menu { padding: 4px 10px; font-size: 12.5px; color: var(--c1-gray-600); cursor: pointer; border-radius: 5px; }
  .studio-menu:hover { background: var(--c1-gray-200); }
  .studio-actions { display: flex; gap: 8px; }
  .btn-fullmode { height: 30px; padding: 0 12px; border: 1px solid var(--c1-gray-300); border-radius: 6px; font-size: 12px; font-family: var(--font); font-weight: 500; color: var(--c1-gray-700); background: #fff; cursor: pointer; display: flex; align-items: center; gap: 5px; }
  .btn-ai-assist { height: 30px; padding: 0 12px; border: 1px solid var(--c1-blue); border-radius: 6px; font-size: 12px; font-family: var(--font); font-weight: 500; color: var(--c1-blue); background: #fff; cursor: pointer; display: flex; align-items: center; gap: 5px; }
  .btn-run { height: 30px; padding: 0 14px; background: #1d4ed8; border: none; border-radius: 6px; font-size: 12px; font-family: var(--font); font-weight: 500; color: #fff; cursor: pointer; display: flex; align-items: center; gap: 5px; }
  .code-studio-body { display: flex; flex: 1; overflow: hidden; }
  .file-explorer { width: 220px; border-right: 1px solid var(--c1-gray-200); background: var(--c1-gray-50); padding: 10px; flex-shrink: 0; font-size: 12.5px; font-family: var(--mono); }
  .explorer-label { font-size: 10.5px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--c1-gray-400); margin-bottom: 8px; padding: 0 4px; }
  .file-tree { display: flex; flex-direction: column; gap: 2px; }
  .file-item { padding: 3px 8px; border-radius: 5px; cursor: pointer; color: var(--c1-gray-600); display: flex; align-items: center; gap: 6px; }
  .file-item:hover { background: var(--c1-gray-200); }
  .file-item.active { background: #dbeafe; color: var(--c1-blue); }
  .file-item.folder { font-weight: 500; color: var(--c1-gray-700); }
  .indent-1 { padding-left: 20px; }
  .indent-2 { padding-left: 32px; }
  .code-editor { flex: 1; background: var(--c1-gray-900); display: flex; flex-direction: column; overflow: hidden; }
  .editor-tabs { display: flex; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.08); background: #1a1a2e; }
  .editor-tab { padding: 8px 16px; font-size: 12px; font-family: var(--mono); color: rgba(255,255,255,0.5); cursor: pointer; border-right: 1px solid rgba(255,255,255,0.06); display: flex; align-items: center; gap: 6px; }
  .editor-tab.active { color: #fff; background: var(--c1-gray-900); border-bottom: 2px solid var(--c1-blue); }
  .editor-code { flex: 1; padding: 16px; overflow-y: auto; font-family: var(--mono); font-size: 12.5px; line-height: 1.75; color: #e2e8f0; }
  .editor-code .kw { color: #93c5fd; }
  .editor-code .fn { color: #fbbf24; }
  .editor-code .str { color: #86efac; }
  .editor-code .cm { color: #6b7280; }
  .editor-code .type { color: #c084fc; }
  .terminal-area { border-top: 1px solid rgba(255,255,255,0.08); background: #0f172a; flex-shrink: 0; }
  .terminal-tabs { display: flex; border-bottom: 1px solid rgba(255,255,255,0.06); }
  .terminal-tab { padding: 7px 14px; font-size: 12px; font-family: var(--mono); color: rgba(255,255,255,0.4); cursor: pointer; }
  .terminal-tab.active { color: #fff; border-bottom: 1.5px solid var(--c1-blue); }
  .terminal-output { padding: 10px 14px; font-family: var(--mono); font-size: 12px; color: rgba(255,255,255,0.7); line-height: 1.7; }
  .terminal-output .prompt { color: #34d399; }
  .terminal-output .success { color: #34d399; }

  /* ── Model Logs ── */
  .model-logs-body { display: flex; gap: 16px; }
  .build-list { width: 260px; flex-shrink: 0; display: flex; flex-direction: column; gap: 8px; }
  .build-card { border: 1px solid var(--c1-gray-200); border-radius: 10px; padding: 14px; background: #fff; cursor: pointer; }
  .build-card.selected { border-color: var(--c1-blue); box-shadow: 0 0 0 2px #dbeafe; }
  .build-card-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
  .build-date { font-size: 11.5px; color: var(--c1-gray-400); }
  .build-row { display: flex; justify-content: space-between; font-size: 12.5px; margin-bottom: 5px; }
  .build-label { color: var(--c1-gray-500); }
  .build-value { color: var(--c1-gray-800); font-weight: 500; }
  .build-value.cost { color: var(--c1-blue); }
  .build-value.acc { color: var(--c1-green); }
  .metrics-panel { flex: 1; border: 1px solid var(--c1-gray-200); border-radius: 12px; background: #fff; overflow: hidden; }
  .metrics-header { padding: 16px 20px; border-bottom: 1px solid var(--c1-gray-100); display: flex; align-items: center; justify-content: space-between; }
  .metrics-title { font-size: 15px; font-weight: 600; display: flex; align-items: center; gap: 8px; }
  .metrics-date { font-size: 12px; color: var(--c1-gray-400); }
  .metrics-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: var(--c1-gray-100); }
  .metric-cell { background: #fff; padding: 16px 20px; }
  .metric-label { font-size: 11px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--c1-gray-400); margin-bottom: 6px; }
  .metric-value { font-size: 22px; font-weight: 700; color: var(--c1-gray-900); }
  .build-log-section { padding: 16px 20px; }
  .build-log-title { font-size: 13px; font-weight: 600; margin-bottom: 10px; }

  /* ── Admin / IAM ── */
  .iam-banner { margin: 20px 20px 0; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #ec4899 100%); border-radius: 12px; padding: 24px 28px; color: #fff; display: flex; align-items: center; justify-content: space-between; }
  .iam-title { font-size: 22px; font-weight: 700; }
  .iam-sub { font-size: 13px; color: rgba(255,255,255,0.8); margin-top: 4px; }
  .btn-add-user { height: 36px; padding: 0 16px; background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.3); border-radius: 8px; color: #fff; font-size: 13px; font-family: var(--font); font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 6px; }
  .btn-add-user:hover { background: rgba(255,255,255,0.3); }
  .stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; padding: 16px 20px 0; }
  .stat-card { border: 1px solid var(--c1-gray-200); border-radius: 10px; padding: 14px 16px; background: #fff; }
  .stat-label { font-size: 10.5px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--c1-gray-400); margin-bottom: 8px; display: flex; align-items: center; gap: 6px; }
  .stat-value { font-size: 26px; font-weight: 700; color: var(--c1-gray-900); }
  .stat-sub { font-size: 12px; color: var(--c1-gray-400); margin-top: 3px; }
  .iam-body { padding: 16px 20px; display: flex; gap: 16px; }
  .users-table-wrap { flex: 1; border: 1px solid var(--c1-gray-200); border-radius: 10px; overflow: hidden; background: #fff; }
  .users-table-header { padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--c1-gray-100); }
  .users-table-title { font-size: 15px; font-weight: 600; }
  .search-users { height: 32px; border: 1px solid var(--c1-gray-200); border-radius: 7px; padding: 0 12px; font-size: 13px; font-family: var(--font); outline: none; width: 180px; }
  .user-avatar { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11.5px; font-weight: 700; color: #fff; flex-shrink: 0; }
  .role-badge { padding: 2px 10px; border-radius: 20px; font-size: 12px; font-weight: 500; }
  .role-admin { background: #fee2e2; color: #991b1b; }
  .role-developer { background: #dbeafe; color: #1d4ed8; }
  .role-pm { background: #ede9fe; color: #6d28d9; }
  .role-designer { background: #fce7f3; color: #9d174d; }
  .role-viewer { background: var(--c1-gray-100); color: var(--c1-gray-600); }
  .status-dot { width: 7px; height: 7px; border-radius: 50%; display: inline-block; margin-right: 5px; }
  .status-active { background: var(--c1-green); }
  .status-inactive { background: var(--c1-gray-300); }
  .roles-panel { width: 240px; flex-shrink: 0; display: flex; flex-direction: column; gap: 12px; }
  .roles-card { border: 1px solid var(--c1-gray-200); border-radius: 10px; background: #fff; overflow: hidden; }
  .roles-card-title { font-size: 14px; font-weight: 600; padding: 12px 14px; border-bottom: 1px solid var(--c1-gray-100); }
  .role-item { padding: 10px 14px; border-bottom: 1px solid var(--c1-gray-50); }
  .role-item:last-child { border-bottom: none; }
  .role-item-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 3px; }
  .role-item-name { font-size: 13.5px; font-weight: 600; display: flex; align-items: center; gap: 6px; }
  .role-item-count { font-size: 12px; color: var(--c1-gray-400); }
  .role-item-perms { font-size: 12px; color: var(--c1-gray-400); }
  .activity-card { border: 1px solid var(--c1-gray-200); border-radius: 10px; background: #fff; }
  .activity-title { font-size: 14px; font-weight: 600; padding: 12px 14px; border-bottom: 1px solid var(--c1-gray-100); }
  .activity-item { padding: 10px 14px; border-bottom: 1px solid var(--c1-gray-50); display: flex; gap: 8px; }
  .activity-item:last-child { border-bottom: none; }
  .activity-text { font-size: 12.5px; font-weight: 500; color: var(--c1-gray-800); }
  .activity-sub { font-size: 12px; color: var(--c1-gray-400); }
  .activity-time { font-size: 11px; color: var(--c1-gray-400); margin-top: 2px; }

  /* ── Stats cards for model logs ── */
  .model-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 16px; }
  .model-stat-card { border: 1px solid var(--c1-gray-200); border-radius: 10px; padding: 14px; background: #fff; }
  .model-stat-label { font-size: 10.5px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--c1-gray-400); margin-bottom: 8px; display: flex; align-items: center; gap: 6px; }
  .model-stat-value { font-size: 24px; font-weight: 700; color: var(--c1-gray-900); }
  .filter-chips { display: flex; gap: 8px; margin-bottom: 14px; }
  .chip { padding: 5px 14px; border: 1px solid var(--c1-gray-200); border-radius: 20px; font-size: 12.5px; color: var(--c1-gray-600); cursor: pointer; background: #fff; font-family: var(--font); }
  .chip.active { background: var(--c1-gray-900); color: #fff; border-color: var(--c1-gray-900); }

  /* ── Login Page ── */
  .login-page { min-height: 100vh; display: flex; }
  .login-left { width: 50%; background: linear-gradient(160deg, #0d1b2a 0%, #1a2f5a 50%, #0f172a 100%); padding: 40px; display: flex; flex-direction: column; position: relative; overflow: hidden; }
  .login-left::before { content: ''; position: absolute; bottom: -60px; right: -60px; width: 300px; height: 300px; background: radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%); }
  .login-brand { display: flex; align-items: center; gap: 10px; }
  .login-brand-name { font-size: 17px; font-weight: 600; color: #fff; }
  .login-hero { flex: 1; display: flex; flex-direction: column; justify-content: center; padding: 20px 0; }
  .login-hero h1 { font-size: 38px; font-weight: 800; color: #fff; line-height: 1.15; margin-bottom: 16px; }
  .login-hero p { font-size: 14.5px; color: rgba(255,255,255,0.65); line-height: 1.65; max-width: 340px; }
  .login-features { display: flex; gap: 28px; margin-top: 48px; }
  .login-feature { display: flex; flex-direction: column; gap: 6px; }
  .feature-icon { width: 36px; height: 36px; background: rgba(255,255,255,0.08); border-radius: 9px; display: flex; align-items: center; justify-content: center; }
  .feature-title { font-size: 13px; font-weight: 600; color: #fff; }
  .feature-desc { font-size: 12px; color: rgba(255,255,255,0.5); }
  .login-right { flex: 1; display: flex; align-items: center; justify-content: center; background: #fff; padding: 40px; }
  .login-form-wrap { width: 100%; max-width: 360px; }
  .login-form-wrap h2 { font-size: 26px; font-weight: 700; margin-bottom: 6px; }
  .login-form-wrap p { font-size: 14px; color: var(--c1-gray-500); margin-bottom: 28px; }
  .form-group { margin-bottom: 16px; }
  .form-label { font-size: 13.5px; font-weight: 500; color: var(--c1-gray-700); margin-bottom: 6px; display: block; }
  .form-input { width: 100%; height: 42px; border: 1px solid var(--c1-gray-200); border-radius: 8px; padding: 0 12px 0 38px; font-size: 13.5px; font-family: var(--font); outline: none; color: var(--c1-gray-800); }
  .form-input:focus { border-color: var(--c1-blue); box-shadow: 0 0 0 3px rgba(37,99,235,0.08); }
  .form-input-wrap { position: relative; }
  .form-input-icon { position: absolute; left: 11px; top: 50%; transform: translateY(-50%); color: var(--c1-gray-400); }
  .form-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
  .checkbox-label { display: flex; align-items: center; gap: 7px; font-size: 13.5px; color: var(--c1-gray-600); cursor: pointer; }
  .forgot-link { font-size: 13.5px; color: var(--c1-gray-700); font-weight: 500; cursor: pointer; text-decoration: none; }
  .btn-signin { width: 100%; height: 44px; background: var(--c1-gray-900); border: none; border-radius: 8px; color: #fff; font-size: 14px; font-family: var(--font); font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 20px; }
  .btn-signin:hover { background: #000; }
  .divider { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
  .divider-line { flex: 1; height: 1px; background: var(--c1-gray-200); }
  .divider-text { font-size: 12.5px; color: var(--c1-gray-400); white-space: nowrap; }
  .social-btns { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 20px; }
  .social-btn { height: 40px; border: 1px solid var(--c1-gray-200); border-radius: 8px; background: #fff; font-size: 13.5px; font-family: var(--font); font-weight: 500; color: var(--c1-gray-700); cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; }
  .social-btn:hover { background: var(--c1-gray-50); }
  .signup-link { text-align: center; font-size: 13.5px; color: var(--c1-gray-500); }
  .signup-link a { color: var(--c1-gray-900); font-weight: 600; cursor: pointer; text-decoration: none; }

  /* ── Scrollbar ── */
  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--c1-gray-300); border-radius: 4px; }

  /* ── Transition ── */
  .fade-in { animation: fadeIn 0.18s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
`;

// ── Data ──────────────────────────────────────────────────────────────────
const USE_CASES = [
  { id: 1, icon: "💡", iconBg: "#eff6ff", name: "Anomaly Detection", desc: "Real-time anomaly detection in transaction patterns", status: "In Progress", owner: "Alice", org: "Internal", source: "Document", industry: "Healthcare", build: "MVP" },
  { id: 2, icon: "📈", iconBg: "#f0fdf4", name: "Predictive Maintenance", desc: "AI-driven predictive maintenance for critical infrastructure", status: "Planning", owner: "David", org: "Internal", source: "Audio", industry: "Construction & Infrastructure", build: "Internal" },
  { id: 3, icon: "🎯", iconBg: "#f0fdf4", name: "Customer Segmentation", desc: "ML-based customer segmentation", status: "In Progress", owner: "Charlie", org: "Client", source: "Manual", industry: "Legal & Compliance", build: "POC" },
  { id: 4, icon: "⚙️", iconBg: "#fff7ed", name: "Process Optimization", desc: "ML-powered process optimization", status: "Completed", owner: "Michael", org: "Internal", source: "Document", industry: "Technical Support", build: "Internal" },
  { id: 5, icon: "🛡️", iconBg: "#fef2f2", name: "Fraud Detection", desc: "Real-time fraud detection system", status: "In Progress", owner: "Sarah", org: "Client", source: "Manual", industry: "Banking & Finance", build: "POC" },
];

const USERS = [
  { id: 1, name: "Sarah Johnson", email: "sarah.j@company.com", role: "Admin", status: "Active", lastActive: "2 min ago", initials: "SJ", color: "#7c3aed" },
  { id: 2, name: "Michael Chen", email: "michael.c@company.com", role: "Developer", status: "Active", lastActive: "15 min ago", initials: "MC", color: "#2563eb" },
  { id: 3, name: "Emily Rodriguez", email: "emily.r@company.com", role: "Project Manager", status: "Active", lastActive: "1 hour ago", initials: "ER", color: "#d97706" },
  { id: 4, name: "David Kim", email: "david.k@company.com", role: "Developer", status: "Active", lastActive: "3 hours ago", initials: "DK", color: "#0891b2" },
  { id: 5, name: "Lisa Anderson", email: "lisa.a@company.com", role: "Viewer", status: "Inactive", lastActive: "2 days ago", initials: "LA", color: "#6b7280" },
  { id: 6, name: "James Wilson", email: "james.w@company.com", role: "Developer", status: "Active", lastActive: "5 hours ago", initials: "JW", color: "#059669" },
  { id: 7, name: "Maria Garcia", email: "maria.g@company.com", role: "Designer", status: "Active", lastActive: "30 min ago", initials: "MG", color: "#db2777" },
];

const BUILD_LOGS = [
  { id: 1, status: "Success", date: "29/04/2026, 16:12", duration: "1h 21m", model: "GPT-4", cost: "$0.42", accuracy: "92.0%", accuracy_v: 0.92, latency: "4.485", requests: "12,305", tokens: "50,040", log: `[INFO] Starting build process...\n[INFO] Loading model: GPT-4\n[INFO] Initializing environment variables...\n[WARN] Cache not found, building from scratch\n[INFO] Processing dataset: /data/training_v2.json\n[INFO] Running inference on 12,305 requests...\n[SUCCESS] Build completed successfully\n[SUCCESS] Accuracy: 92.0%\n[SUCCESS] Average latency: 4.485s\n[INFO] Total tokens processed: 50,040\n[INFO] Estimated cost: $0.42` },
  { id: 2, status: "Running", date: "29/04/2026, 15:23", duration: "45m", model: "Claude 3.5", cost: "$0.28", accuracy: "—", accuracy_v: null, latency: "—", requests: "—", tokens: "—", log: `[INFO] Starting build process...\n[INFO] Loading model: Claude 3.5\n[INFO] Initializing environment...\n[INFO] Processing dataset...\n[INFO] Running inference...` },
  { id: 3, status: "Failed", date: "29/04/2026, 14:05", duration: "12m", model: "GPT-4", cost: "$0.15", accuracy: "—", accuracy_v: null, latency: "—", requests: "—", tokens: "—", log: `[INFO] Starting build process...\n[INFO] Loading model: GPT-4\n[ERROR] Failed to load dataset: File not found\n[ERROR] Build terminated unexpectedly` },
];

// ── Shared Topnav ─────────────────────────────────────────────────────────
function Topnav({ onLogoClick }) {
  return (
    <nav className="topnav">
      <div className="topnav-logo" onClick={onLogoClick} style={{ cursor: "pointer" }}>
        <div className="logo-box">C1</div>
        CortexOne
      </div>
      <div className="topnav-search">
        <span className="search-icon"><SearchIcon /></span>
        <input placeholder="Search use cases..." />
      </div>
      <div className="topnav-actions">
        <button className="icon-btn">
          <BellIcon />
          <span className="notif-dot" />
        </button>
        <div className="avatar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </div>
      </div>
    </nav>
  );
}

// ── Detail page shared header ─────────────────────────────────────────────
function DetailHeader({ onBack, title, showAutobuild = false, rightAction }) {
  return (
    <div className="detail-header">
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div style={{ flex: 1 }}>
          <div className="breadcrumbs">
            <button className="breadcrumb-back" onClick={onBack}><ArrowLeftIcon /></button>
            <span className="breadcrumb-tag tag-dept">Engineering & AI Development</span>
            <span className="breadcrumb-tag tag-status">Drafting</span>
            <span className="breadcrumb-tag tag-type">MVP</span>
          </div>
          <div className="detail-title">{title}</div>
          <div className="detail-meta">
            <span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              Sricharan
            </span>
            <span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
              April 23, 2026
            </span>
            <span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              Version 1.0
            </span>
          </div>
        </div>
        <div className="detail-actions">
          <button className="btn-refresh"><RefreshIcon /> Refresh</button>
          {rightAction}
        </div>
      </div>
    </div>
  );
}

// ── Sidebar Nav ───────────────────────────────────────────────────────────
function SidebarNav({ active, onChange }) {
  const items = [
    { key: "source", label: "Source & Config", icon: <SettingsIcon /> },
    { key: "brd", label: "BRD", icon: <FileTextIcon />, hasArrow: true },
    { key: "prd", label: "PRD", icon: <FileTextIcon />, hasArrow: true },
    { key: "design", label: "Design Review", icon: <LayersIcon />, hasArrow: true },
    { key: "ppt", label: "PPT Generation", icon: <MonitorIcon />, hasArrow: true },
    { key: "autobuild", label: "Autobuild", icon: <WrenchIcon />, hasArrow: true },
    { key: "code", label: "Code Studio", icon: <CodeIcon /> },
    { key: "logs", label: "Model Logs", icon: <BarChartIcon /> },
    { key: "users", label: "User Management", icon: <UsersIcon /> },
  ];
  return (
    <div className="sidebar-nav">
      <div className="sidebar-section">Next Steps</div>
      {items.map(item => (
        <div
          key={item.key}
          className={`sidebar-item ${active === item.key ? "active" : ""}`}
          onClick={() => onChange(item.key)}
        >
          <div className={`sidebar-icon-wrap ${active === item.key ? "active" : ""}`}>
            {item.icon}
          </div>
          {item.label}
          {item.hasArrow && <span className="sidebar-chevron"><ChevronRightIcon /></span>}
        </div>
      ))}
    </div>
  );
}

// ── Source & Config ───────────────────────────────────────────────────────
function SourceConfig() {
  const RAW = `Project: Airport Engineering Intelligence\n& Wayfinding System (AEIWS)\nVersion: 1.0\nStatus: Draft for Stakeholder Review\nDate: April 23, 2026\n\n1. Executive Summary\nThe AEIWS initiative aims to modernize airport\nfacility management by transforming static,\nvectorized CAD engineering drawings into a dynamic,\nqueryable, and intelligent digital twin. The system\nwill automate the extraction of facility assets\n(rooms, security gates, retail) and provide a\nconversational interface to assist users with\nreal-time navigation and asset inquiry.\n\n2. Project Objectives\nAutomated Data Ingestion: Ingest DWG/DXF\nvectorized CAD files to extract structured\ngeometric and metadata information.\n\nSemantic Mapping: Link physical space coordinates\nto functional business entities (e.g., Gate A5,\nLounge, Retail Store).`;
  return (
    <div className="two-col" style={{ height: "100%" }}>
      <div className="panel-card">
        <div className="panel-card-header">
          <div className="panel-icon" style={{ background: "#eff6ff" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          </div>
          <div>
            <div className="panel-title">Raw Context</div>
            <div className="panel-sub">Project source documentation</div>
          </div>
        </div>
        <div className="panel-body">
          <div className="code-block" style={{ whiteSpace: "pre-wrap" }}>{RAW}</div>
        </div>
      </div>
      <div className="panel-card">
        <div className="panel-card-header">
          <div className="panel-icon" style={{ background: "#f0fdf4" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>
          </div>
          <div>
            <div className="panel-title">Tech Stack & Configuration</div>
            <div className="panel-sub">Define build requirements</div>
          </div>
        </div>
        <div className="panel-body">
          <p style={{ fontSize: 13, color: "var(--c1-gray-500)", marginBottom: 12, lineHeight: 1.6 }}>
            Define constraints, cloud platforms, or specific requirements. The AI uses this for BRD/PRD and the build engine uses it for code generation.
          </p>
          <textarea
            className="config-textarea"
            placeholder="E.g., Must deploy on Azure, Frontend in React, Backend in FastAPI, DB in PostgreSQL..."
          />
          <button className="btn-save"><SaveIcon /> Save Configuration</button>
        </div>
      </div>
    </div>
  );
}

// ── BRD / PRD Doc ─────────────────────────────────────────────────────────
// ── Enrich Document Modal ─────────────────────────────────────────────────
function EnrichDocumentModal({ onClose }) {
  const [prompt, setPrompt] = useState("");
  const [applying, setApplying] = useState(false);
  const [done, setDone] = useState(false);

  const handleApply = () => {
    if (!prompt.trim()) return;
    setApplying(true);
    setTimeout(() => { setApplying(false); setDone(true); }, 1600);
    setTimeout(() => { onClose(); }, 2400);
  };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", backdropFilter: "blur(4px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
      animation: "fadeIn 0.18s ease"
    }}>
      <div style={{
        width: 420, background: "#f5f3ff", borderRadius: 20,
        boxShadow: "0 24px 60px rgba(109,40,217,0.18)", overflow: "hidden",
        animation: "slideUp 0.22s ease"
      }}>
        {/* Header */}
        <div style={{ padding: "22px 22px 16px", background: "#f5f3ff" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            {/* Purple sparkle icon box */}
            <div style={{
              width: 42, height: 42, borderRadius: 12,
              background: "linear-gradient(135deg, #7c3aed, #a855f7)",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round">
                <path d="M12 3l1.88 5.47L19 10l-5.12 3.53L15.76 19 12 15.93 8.24 19l1.88-5.47L5 10l5.12-1.53z"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize: 17, fontWeight: 700, color: "#111827" }}>Enrich Document</div>
            </div>
          </div>
          <p style={{ fontSize: 13.5, color: "#6b7280", lineHeight: 1.55, paddingLeft: 54 }}>
            Add additional requirements or refine existing sections with AI assistance
          </p>
        </div>

        {/* Body */}
        <div style={{ padding: "0 18px 18px", background: "#f5f3ff" }}>
          <div style={{ fontSize: 13.5, fontWeight: 600, color: "#111827", marginBottom: 10 }}>
            What would you like to add or change?
          </div>

          <textarea
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder={"E.g., Add security requirements, Include compliance standards, Expand on user personas..."}
            style={{
              width: "100%", minHeight: 240, border: "1.5px solid #ede9fe",
              borderRadius: 12, padding: "14px", fontSize: 13.5,
              fontFamily: "var(--font)", color: "#374151", resize: "none",
              outline: "none", lineHeight: 1.65, background: "#fff",
              transition: "border-color 0.15s"
            }}
            onFocus={e => e.target.style.borderColor = "#7c3aed"}
            onBlur={e => e.target.style.borderColor = "#ede9fe"}
          />

          {/* Apply button */}
          <button
            onClick={handleApply}
            disabled={applying || done}
            style={{
              width: "100%", height: 46, marginTop: 14, border: "none",
              borderRadius: 12, cursor: prompt.trim() ? "pointer" : "not-allowed",
              background: done
                ? "linear-gradient(135deg, #059669, #10b981)"
                : applying
                ? "linear-gradient(135deg, #5b21b6, #7c3aed)"
                : "linear-gradient(135deg, #6d28d9, #7c3aed)",
              color: "#fff", fontSize: 14.5, fontFamily: "var(--font)",
              fontWeight: 600, display: "flex", alignItems: "center",
              justifyContent: "center", gap: 8, transition: "all 0.2s",
              opacity: !prompt.trim() && !applying && !done ? 0.7 : 1
            }}
          >
            {done ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                Changes Applied!
              </>
            ) : applying ? (
              <>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" style={{ animation: "spin 0.8s linear infinite" }}>
                  <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                </svg>
                Applying Changes...
              </>
            ) : (
              <>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M12 3l1.88 5.47L19 10l-5.12 3.53L15.76 19 12 15.93 8.24 19l1.88-5.47L5 10l5.12-1.53z"/>
                </svg>
                Apply Changes
              </>
            )}
          </button>

          {/* Cancel button */}
          <button
            onClick={onClose}
            style={{
              width: "100%", height: 42, marginTop: 10, border: "1.5px solid #e5e7eb",
              borderRadius: 12, cursor: "pointer", background: "#fff",
              color: "#374151", fontSize: 14, fontFamily: "var(--font)", fontWeight: 500
            }}
          >
            Cancel
          </button>

          {/* Tip */}
          <div style={{
            display: "flex", alignItems: "flex-start", gap: 8, marginTop: 14,
            padding: "10px 12px", background: "#ede9fe", borderRadius: 10
          }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="1.8" strokeLinecap="round" style={{ flexShrink: 0, marginTop: 1 }}>
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            <span style={{ fontSize: 12.5, color: "#5b21b6", lineHeight: 1.5 }}>
              <strong>Tip:</strong> Be specific about what you want to add or modify for better results
            </span>
          </div>
        </div>
      </div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// ── BRD / PRD Doc ─────────────────────────────────────────────────────────
function DocView({ type }) {
  const [showEnrich, setShowEnrich] = useState(false);
  const isBRD = type === "brd";
  const title = isBRD ? "Business Requirements Document" : "Product Requirements Document";
  const regenLabel = isBRD ? "Regenerate BRD" : "Regenerate PRD";
  return (
    <div className="panel-card" style={{ height: "100%" }}>
      {showEnrich && <EnrichDocumentModal onClose={() => setShowEnrich(false)} />}
      <div className="doc-toolbar">
        <div className="doc-title-select">{title} <ChevronDownIcon /></div>
        <div className="doc-actions">
          <button className="btn-enrich" onClick={() => setShowEnrich(true)}><EnrichIcon /> Enrich Document</button>
          <button className="btn-regen"><RefreshIcon /> {regenLabel}</button>
        </div>
      </div>
      <div className="doc-content" style={{ overflowY: "auto", maxHeight: "calc(100vh - 280px)" }}>
        <h2>Airport Engineering Intelligence & Wayfinding System (AEIWS)</h2>
        <h3>1. Executive Summary</h3>
        <p>The AEIWS initiative aims to modernize airport facility management by transforming static, vectorized CAD engineering drawings into a dynamic, queryable, and intelligent digital twin. The system will automate the extraction of facility assets (rooms, security gates, retail) and provide a conversational interface to assist users with real-time navigation and asset inquiry.</p>
        <h3>2. {isBRD ? "Business Objectives" : "Product Goals"}</h3>
        <ul>
          <li>Reduce facility management operational costs by 30%</li>
          <li>Improve passenger navigation efficiency by 40%</li>
          <li>Enable real-time asset tracking and updates</li>
          <li>Provide data-driven insights for facility optimization</li>
        </ul>
        <h3>3. Stakeholders</h3>
        <ul>
          <li><strong>Airport Operations:</strong> Facility managers and maintenance teams</li>
          <li><strong>Passengers & Visitors:</strong> End-users requiring navigation assistance</li>
          <li><strong>IT & Data Teams:</strong> System integrators and data architects</li>
          <li><strong>Executive Leadership:</strong> Decision-makers seeking operational efficiency</li>
        </ul>
        <h3>4. {isBRD ? "Functional Requirements" : "Feature Specifications"}</h3>
        <p>The system shall support automated ingestion of DWG/DXF files, semantic entity extraction, real-time querying via natural language, and integration with existing airport management systems. All data shall be stored securely with role-based access controls.</p>
        <h3>5. Technical Constraints</h3>
        <ul>
          <li>Must deploy on Azure Cloud infrastructure</li>
          <li>Frontend: React + TypeScript</li>
          <li>Backend: FastAPI with PostgreSQL</li>
          <li>AI/ML: LangChain with GPT-4 integration</li>
        </ul>
      </div>
    </div>
  );
}

// ── Design Review ─────────────────────────────────────────────────────────
function DesignReviewView() {
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5;

  const [comments, setComments] = useState([
    { id: 1, initials: "SC", name: "Sarah Chen", color: "#2563eb", time: "2h ago", text: "The stats cards look great! Can we add tooltips to explain what each metric means?", resolved: false },
    { id: 2, initials: "MR", name: "Michael Rodriguez", color: "#7c3aed", time: "5h ago", text: "The map needs zoom controls. Also, can we show the user's current location?", resolved: false },
    { id: 3, initials: "JD", name: "Jane Doe", color: "#059669", time: "1d ago", text: "Navigation bar alignment looks off on smaller screens.", resolved: true },
  ]);

  const activeCount = comments.filter(c => !c.resolved).length;
  const resolvedCount = comments.filter(c => c.resolved).length;

  const handleResolve = (id) => {
    setComments(prev => prev.map(c => c.id === id ? { ...c, resolved: !c.resolved } : c));
  };

  const handlePost = () => {
    if (!newComment.trim()) return;
    setComments(prev => [...prev, {
      id: Date.now(), initials: "VR", name: "Vignesh R.", color: "#dc2626",
      time: "Just now", text: newComment.trim(), resolved: false
    }]);
    setNewComment("");
  };

  return (
    <div style={{ display: "flex", height: "100%", gap: 0 }}>
      {/* Main design canvas area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Toolbar */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "12px 18px", borderBottom: "1px solid var(--c1-gray-100)",
          background: "#fff", borderRadius: showComments ? "0" : "0"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 600, color: "#111827", cursor: "pointer" }}>
            Design Review
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{
              height: 32, padding: "0 14px", border: "1px solid var(--c1-gray-200)", borderRadius: 7,
              background: "#fff", fontSize: 13, fontFamily: "var(--font)", fontWeight: 500,
              color: "var(--c1-gray-700)", cursor: "pointer", display: "flex", alignItems: "center", gap: 6
            }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>
              View Full Mode
            </button>
            <button
              onClick={() => setShowComments(v => !v)}
              style={{
                height: 32, padding: "0 14px", borderRadius: 7, border: "1.5px solid",
                borderColor: showComments ? "#2563eb" : "var(--c1-gray-200)",
                background: showComments ? "#eff6ff" : "#fff",
                fontSize: 13, fontFamily: "var(--font)", fontWeight: 500,
                color: showComments ? "#2563eb" : "var(--c1-gray-700)",
                cursor: "pointer", display: "flex", alignItems: "center", gap: 6
              }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              {showComments ? "Hide Comments" : "Add Comments"}
              {activeCount > 0 && (
                <span style={{
                  width: 18, height: 18, borderRadius: "50%", background: "#2563eb",
                  color: "#fff", fontSize: 11, fontWeight: 700,
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>{activeCount}</span>
              )}
            </button>
          </div>
        </div>

        {/* Design canvas — blank white frame */}
        <div style={{ flex: 1, padding: 16, background: "var(--c1-gray-50)", display: "flex", flexDirection: "column" }}>
          <div style={{
            flex: 1, background: "#fff", borderRadius: 8,
            border: "1px solid var(--c1-gray-200)", minHeight: 420,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "var(--c1-gray-300)", fontSize: 13
          }}>
            <div style={{ textAlign: "center" }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ marginBottom: 10, opacity: 0.4 }}>
                <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
              </svg>
              <div style={{ fontSize: 14, color: "var(--c1-gray-400)" }}>Design Preview</div>
              <div style={{ fontSize: 12, color: "var(--c1-gray-300)", marginTop: 4 }}>Dashboard Overview</div>
            </div>
          </div>

          {/* Pagination */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            paddingTop: 14, flexShrink: 0
          }}>
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              style={{
                height: 32, padding: "0 14px", border: "1px solid var(--c1-gray-200)",
                borderRadius: 7, background: "#fff", fontSize: 13, fontFamily: "var(--font)",
                fontWeight: 500, color: currentPage === 1 ? "var(--c1-gray-300)" : "var(--c1-gray-700)",
                cursor: currentPage === 1 ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center", gap: 5
              }}
            >← Previous</button>

            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setCurrentPage(p)} style={{
                  width: 30, height: 30, borderRadius: 6, border: "none",
                  background: currentPage === p ? "#2563eb" : "transparent",
                  color: currentPage === p ? "#fff" : "var(--c1-gray-600)",
                  fontSize: 13, fontWeight: currentPage === p ? 600 : 400,
                  cursor: "pointer", fontFamily: "var(--font)"
                }}>{p}</button>
              ))}
              <span style={{ fontSize: 12, color: "var(--c1-gray-400)", marginLeft: 8 }}>
                Next →
              </span>
            </div>

            <span style={{ fontSize: 12.5, color: "var(--c1-gray-500)" }}>
              Dashboard Overview · <strong>Screen {currentPage} of {totalPages}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Comments panel — slide in from right */}
      {showComments && (
        <div style={{
          width: 300, flexShrink: 0, borderLeft: "1px solid var(--c1-gray-200)",
          background: "#fff", display: "flex", flexDirection: "column",
          animation: "slideInRight 0.2s ease"
        }}>
          <style>{`@keyframes slideInRight { from { opacity:0; transform:translateX(16px); } to { opacity:1; transform:translateX(0); } }`}</style>

          {/* Panel header */}
          <div style={{
            padding: "14px 16px", borderBottom: "1px solid var(--c1-gray-100)",
            display: "flex", alignItems: "center", justifyContent: "space-between"
          }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>Comments</div>
              <div style={{ fontSize: 12, color: "var(--c1-gray-400)", marginTop: 2 }}>
                {activeCount} active • {resolvedCount} resolved
              </div>
            </div>
            <button onClick={() => setShowComments(false)} style={{
              width: 28, height: 28, border: "none", background: "transparent",
              cursor: "pointer", color: "var(--c1-gray-400)", fontSize: 18,
              display: "flex", alignItems: "center", justifyContent: "center",
              borderRadius: 6
            }}>×</button>
          </div>

          {/* Comment list */}
          <div style={{ flex: 1, overflowY: "auto", padding: "12px 12px 0" }}>
            {comments.map(c => (
              <div key={c.id} style={{
                border: "1px solid var(--c1-gray-100)", borderRadius: 10,
                padding: "12px 12px 10px", marginBottom: 10,
                background: c.resolved ? "#fafafa" : "#fff",
                opacity: c.resolved ? 0.75 : 1
              }}>
                {/* Comment header */}
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 7 }}>
                  <div style={{
                    width: 30, height: 30, borderRadius: "50%", background: c.color,
                    color: "#fff", fontSize: 11, fontWeight: 700, flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center"
                  }}>{c.initials}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 4 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: "#111827", truncate: true }}>{c.name}</span>
                      <span style={{ fontSize: 11.5, color: "var(--c1-gray-400)", flexShrink: 0 }}>{c.time}</span>
                    </div>
                  </div>
                </div>

                {/* Resolved badge inline for resolved ones */}
                {c.resolved && (
                  <div style={{ marginBottom: 6 }}>
                    <span style={{
                      fontSize: 11, fontWeight: 700, color: "#059669",
                      background: "#d1fae5", padding: "2px 8px", borderRadius: 20,
                      letterSpacing: "0.05em"
                    }}>RESOLVED</span>
                  </div>
                )}

                {/* Comment text */}
                <p style={{ fontSize: 13, color: "var(--c1-gray-600)", lineHeight: 1.55, marginBottom: 8 }}>{c.text}</p>

                {/* Actions */}
                {!c.resolved && (
                  <div style={{ display: "flex", gap: 12 }}>
                    <button style={{
                      background: "none", border: "none", padding: 0,
                      fontSize: 12.5, color: "#2563eb", fontWeight: 600,
                      cursor: "pointer", fontFamily: "var(--font)"
                    }}>Reply</button>
                    <button onClick={() => handleResolve(c.id)} style={{
                      background: "none", border: "none", padding: 0,
                      fontSize: 12.5, color: "#059669", fontWeight: 600,
                      cursor: "pointer", fontFamily: "var(--font)"
                    }}>Resolve</button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Add comment input */}
          <div style={{
            padding: "12px", borderTop: "1px solid var(--c1-gray-100)", flexShrink: 0
          }}>
            <textarea
              value={newComment}
              onChange={e => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              onKeyDown={e => { if (e.key === "Enter" && e.metaKey) handlePost(); }}
              style={{
                width: "100%", minHeight: 72, border: "1px solid var(--c1-gray-200)",
                borderRadius: 8, padding: "10px 12px", fontSize: 13,
                fontFamily: "var(--font)", color: "#374151", resize: "none",
                outline: "none", lineHeight: 1.55, marginBottom: 10,
                background: "var(--c1-gray-50)"
              }}
              onFocus={e => { e.target.style.borderColor = "#2563eb"; e.target.style.background = "#fff"; }}
              onBlur={e => { e.target.style.borderColor = "var(--c1-gray-200)"; e.target.style.background = "var(--c1-gray-50)"; }}
            />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <button style={{
                background: "none", border: "none", fontSize: 12.5, color: "var(--c1-gray-500)",
                cursor: "pointer", fontFamily: "var(--font)", display: "flex", alignItems: "center", gap: 5
              }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
                Attach file
              </button>
              <button
                onClick={handlePost}
                style={{
                  height: 34, padding: "0 16px", border: "none", borderRadius: 8,
                  background: newComment.trim() ? "#2563eb" : "var(--c1-gray-200)",
                  color: newComment.trim() ? "#fff" : "var(--c1-gray-400)",
                  fontSize: 13, fontFamily: "var(--font)", fontWeight: 600,
                  cursor: newComment.trim() ? "pointer" : "not-allowed",
                  transition: "all 0.15s"
                }}
              >Post Comment</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


function CodeStudioView() {
  const CODE = `<span class="kw">import</span> { <span class="type">useState</span> } <span class="kw">from</span> <span class="str">'react'</span>;
<span class="kw">import</span> { <span class="type">Terminal</span>, <span class="type">Database</span>, <span class="type">Cloud</span> } <span class="kw">from</span> <span class="str">'lucide-react'</span>;

<span class="kw">interface</span> <span class="type">AEIWSProps</span> {
  facilityData: <span class="type">FacilityData</span>;
  onNavigate: (location: <span class="type">string</span>) => <span class="type">void</span>;
}

<span class="kw">export function</span> <span class="fn">AirportWayfinding</span>({ facilityData, onNavigate }: <span class="type">AEIWSProps</span>) {
  <span class="kw">const</span> [searchQuery, setSearchQuery] = <span class="fn">useState</span>(<span class="str">''</span>);
  <span class="kw">const</span> [selectedAsset, setSelectedAsset] = <span class="fn">useState</span>&lt;<span class="type">Asset</span> | <span class="type">null</span>&gt;(<span class="kw">null</span>);

  <span class="cm">// Handle asset search and navigation</span>
  <span class="kw">const</span> <span class="fn">handleSearch</span> = <span class="kw">async</span> (query: <span class="type">string</span>) => {
    <span class="kw">const</span> results = <span class="kw">await</span> facilityData.<span class="fn">search</span>(query);
    <span class="kw">return</span> results.<span class="fn">map</span>(asset => ({
      id: asset.id,
      name: asset.name,
      location: asset.coordinates,
      type: asset.category
    }));
  };`;

  return (
    <div className="code-studio">
      <div className="code-studio-toolbar">
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div className="code-studio-title"><CodeIcon /> Code Studio</div>
          <div className="studio-menus">
            {["File", "Edit", "View", "Run"].map(m => <span key={m} className="studio-menu">{m}</span>)}
          </div>
        </div>
        <div className="studio-actions">
          <button className="btn-fullmode">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>
            View Full Mode
          </button>
          <button className="btn-ai-assist"><SparkleIcon /> AI Assistant</button>
          <button className="btn-run">▶ Run Code</button>
        </div>
      </div>
      <div className="code-studio-body">
        <div className="file-explorer">
          <div className="explorer-label">Explorer</div>
          <div className="file-tree">
            <div className="file-item folder">📁 aeiws-project</div>
            <div className="file-item folder indent-1">📁 src</div>
            <div className="file-item active indent-2">📄 app.tsx ×</div>
            <div className="file-item indent-2">📄 components.tsx</div>
            <div className="file-item indent-2">📄 utils.ts</div>
            <div className="file-item indent-1">📄 package.json</div>
            <div className="file-item indent-1">📄 tsconfig.json</div>
          </div>
        </div>
        <div className="code-editor">
          <div className="editor-tabs">
            <div className="editor-tab active">📄 src/app.tsx ×</div>
          </div>
          <div className="editor-code" dangerouslySetInnerHTML={{ __html: CODE }} />
          <div className="terminal-area">
            <div className="terminal-tabs">
              {["Terminal", "Problems", "Output", "Debug Console"].map(t => (
                <div key={t} className={`terminal-tab ${t === "Terminal" ? "active" : ""}`}>{t}</div>
              ))}
            </div>
            <div className="terminal-output">
              <div><span className="prompt">$</span> npm run dev</div>
              <div>Server running at http://localhost:3000</div>
              <div className="success">✓ Compiled successfully</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── PPT Generation ───────────────────────────────────────────────────────
function PPTGenerationView() {
  const [selectedDocs, setSelectedDocs] = useState({ brd: false, prd: false });
  const [template, setTemplate] = useState("");
  const [slideCount, setSlideCount] = useState("");
  const [includes, setIncludes] = useState({ exec: false, charts: false, timeline: false });
  const [format, setFormat] = useState("pptx");
  const [currentSlide, setCurrentSlide] = useState(1);
  const [showEnrich, setShowEnrich] = useState(false);
  const [enrichText, setEnrichText] = useState("");
  const [enrichApplying, setEnrichApplying] = useState(false);
  const [enrichDone, setEnrichDone] = useState(false);
  const totalSlides = 12;

  const handleEnrichApply = () => {
    if (!enrichText.trim()) return;
    setEnrichApplying(true);
    setTimeout(() => { setEnrichApplying(false); setEnrichDone(true); }, 1600);
    setTimeout(() => { setShowEnrich(false); setEnrichDone(false); setEnrichText(""); }, 2400);
  };

  const toggleDoc = (key) => setSelectedDocs(prev => ({ ...prev, [key]: !prev[key] }));

  const SLIDES = [
    { title: "Airport Engineering Intelligence & Wayfinding System", sub: "Project Presentation", meta: "April 2026 • Version 1.0" },
    { title: "Executive Summary", sub: "Key Objectives & Goals" },
    { title: "Business Objectives", sub: "ROI & Value Proposition" },
    { title: "Stakeholder Analysis", sub: "Roles & Responsibilities" },
    { title: "Technical Architecture", sub: "System Design Overview" },
    { title: "Feature Roadmap", sub: "Q2 2026 – Q4 2026" },
    { title: "Data Flow Diagram", sub: "CAD → Digital Twin Pipeline" },
    { title: "Security & Compliance", sub: "Enterprise-grade Protection" },
    { title: "Implementation Plan", sub: "Milestones & Deliverables" },
    { title: "Cost Analysis", sub: "Budget & Resource Allocation" },
    { title: "Success Metrics", sub: "KPIs & Measurement Framework" },
    { title: "Next Steps", sub: "Action Items & Timeline" },
  ];

  const slide = SLIDES[currentSlide - 1];

  return (
    <div style={{ display: "flex", height: "100%", gap: 16 }}>
      {/* Enrich Modal */}
      {showEnrich && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", backdropFilter: "blur(4px)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
          animation: "fadeIn 0.18s ease"
        }}>
          <div style={{
            width: 420, background: "#f5f3ff", borderRadius: 20,
            boxShadow: "0 24px 60px rgba(109,40,217,0.18)", overflow: "hidden",
            animation: "slideUp 0.22s ease"
          }}>
            <div style={{ padding: "22px 22px 16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                <div style={{ width: 42, height: 42, borderRadius: 12, background: "linear-gradient(135deg, #7c3aed, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"><path d="M12 3l1.88 5.47L19 10l-5.12 3.53L15.76 19 12 15.93 8.24 19l1.88-5.47L5 10l5.12-1.53z"/></svg>
                </div>
                <div style={{ fontSize: 17, fontWeight: 700, color: "#111827" }}>Enhance Presentation</div>
              </div>
              <p style={{ fontSize: 13.5, color: "#6b7280", lineHeight: 1.55, paddingLeft: 54 }}>Refine slides or add new sections with AI assistance</p>
            </div>
            <div style={{ padding: "0 18px 18px" }}>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: "#111827", marginBottom: 10 }}>What would you like to add or change?</div>
              <textarea
                value={enrichText} onChange={e => setEnrichText(e.target.value)}
                placeholder="E.g., Add a competitive analysis slide, Make the executive summary more concise, Include ROI projections..."
                style={{ width: "100%", minHeight: 200, border: "1.5px solid #ede9fe", borderRadius: 12, padding: 14, fontSize: 13.5, fontFamily: "var(--font)", color: "#374151", resize: "none", outline: "none", lineHeight: 1.65, background: "#fff" }}
                onFocus={e => e.target.style.borderColor = "#7c3aed"}
                onBlur={e => e.target.style.borderColor = "#ede9fe"}
              />
              <button onClick={handleEnrichApply} disabled={enrichApplying || enrichDone} style={{
                width: "100%", height: 46, marginTop: 14, border: "none", borderRadius: 12,
                cursor: enrichText.trim() ? "pointer" : "not-allowed",
                background: enrichDone ? "linear-gradient(135deg,#059669,#10b981)" : enrichApplying ? "linear-gradient(135deg,#5b21b6,#7c3aed)" : "linear-gradient(135deg,#6d28d9,#7c3aed)",
                color: "#fff", fontSize: 14.5, fontFamily: "var(--font)", fontWeight: 600,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                opacity: !enrichText.trim() && !enrichApplying && !enrichDone ? 0.7 : 1, transition: "all 0.2s"
              }}>
                {enrichDone ? (<><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>Applied!</>) :
                  enrichApplying ? (<><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" style={{ animation: "spin 0.8s linear infinite" }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>Applying...</>) :
                  (<><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"><path d="M12 3l1.88 5.47L19 10l-5.12 3.53L15.76 19 12 15.93 8.24 19l1.88-5.47L5 10l5.12-1.53z"/></svg>Apply Changes</>)}
              </button>
              <button onClick={() => { setShowEnrich(false); setEnrichText(""); }} style={{ width: "100%", height: 42, marginTop: 10, border: "1.5px solid #e5e7eb", borderRadius: 12, cursor: "pointer", background: "#fff", color: "#374151", fontSize: 14, fontFamily: "var(--font)", fontWeight: 500 }}>Cancel</button>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginTop: 14, padding: "10px 12px", background: "#ede9fe", borderRadius: 10 }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="1.8" strokeLinecap="round" style={{ flexShrink: 0, marginTop: 1 }}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                <span style={{ fontSize: 12.5, color: "#5b21b6", lineHeight: 1.5 }}><strong>Tip:</strong> Be specific about slide content or structure for better results</span>
              </div>
            </div>
          </div>
          <style>{`@keyframes spin { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }`}</style>
        </div>
      )}

      {/* Left panel */}
      <div style={{ width: 320, flexShrink: 0, display: "flex", flexDirection: "column", gap: 14, overflowY: "auto" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: "#fff", border: "1px solid var(--c1-gray-200)", borderRadius: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "#ff5722", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>PPT Generation</div>
            <div style={{ fontSize: 12, color: "var(--c1-gray-400)" }}>Create presentation from BRD and PRD documents</div>
          </div>
        </div>

        {/* Source docs */}
        <div style={{ background: "#fff", border: "1px solid var(--c1-gray-200)", borderRadius: 12, padding: "14px 16px" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#111827", marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            Select Source Documents
          </div>
          {[
            { key: "brd", label: "Business Requirements Document", sub: "Include business objectives and stakeholders" },
            { key: "prd", label: "Product Requirements Document", sub: "Include technical specs and features" },
          ].map(doc => (
            <div key={doc.key} onClick={() => toggleDoc(doc.key)} style={{
              display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 12px",
              border: `1.5px solid ${selectedDocs[doc.key] ? "#2563eb" : "var(--c1-gray-200)"}`,
              borderRadius: 9, marginBottom: 8, cursor: "pointer", background: selectedDocs[doc.key] ? "#eff6ff" : "#fff",
              transition: "all 0.15s"
            }}>
              <input type="checkbox" checked={selectedDocs[doc.key]} onChange={() => {}} style={{ marginTop: 2, accentColor: "#2563eb", cursor: "pointer" }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#111827", display: "flex", alignItems: "center", gap: 6 }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                  {doc.label}
                </div>
                <div style={{ fontSize: 11.5, color: "var(--c1-gray-400)", marginTop: 2 }}>{doc.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Presentation Options */}
        <div style={{ background: "#fff", border: "1px solid var(--c1-gray-200)", borderRadius: 12, padding: "14px 16px" }}>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: "#111827", marginBottom: 14 }}>Presentation Options</div>
          {[
            { label: "Template", ph: "e.g. Corporate Blue", val: template, set: setTemplate },
            { label: "Slide Count", ph: "e.g. 12", val: slideCount, set: setSlideCount },
          ].map(f => (
            <div key={f.label} style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 12.5, fontWeight: 500, color: "var(--c1-gray-600)", marginBottom: 5 }}>{f.label}</div>
              <input value={f.val} onChange={e => f.set(e.target.value)} placeholder={f.ph} style={{ width: "100%", height: 34, border: "1px solid var(--c1-gray-200)", borderRadius: 7, padding: "0 10px", fontSize: 13, fontFamily: "var(--font)", outline: "none" }} onFocus={e => e.target.style.borderColor = "#2563eb"} onBlur={e => e.target.style.borderColor = "var(--c1-gray-200)"} />
            </div>
          ))}
          <div style={{ fontSize: 12.5, fontWeight: 500, color: "var(--c1-gray-600)", marginBottom: 8 }}>Include</div>
          {[
            { key: "exec", label: "Executive Summary" },
            { key: "charts", label: "Visual Charts & Diagrams" },
            { key: "timeline", label: "Timeline & Milestones" },
          ].map(opt => (
            <label key={opt.key} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--c1-gray-700)", marginBottom: 6, cursor: "pointer" }}>
              <input type="checkbox" checked={includes[opt.key]} onChange={() => setIncludes(p => ({ ...p, [opt.key]: !p[opt.key] }))} style={{ accentColor: "#2563eb" }} />
              {opt.label}
            </label>
          ))}
          <div style={{ fontSize: 12.5, fontWeight: 500, color: "var(--c1-gray-600)", margin: "12px 0 8px" }}>Download Format</div>
          <div style={{ display: "flex", gap: 8 }}>
            {["pptx", "pdf"].map(f => (
              <button key={f} onClick={() => setFormat(f)} style={{
                flex: 1, height: 36, borderRadius: 8, border: "none",
                background: format === f ? "#ff5722" : "var(--c1-gray-100)",
                color: format === f ? "#fff" : "var(--c1-gray-600)",
                fontSize: 13, fontFamily: "var(--font)", fontWeight: 600,
                cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
                transition: "all 0.15s"
              }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                {f.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — Slide Preview */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "#fff", border: "1px solid var(--c1-gray-200)", borderRadius: 12, overflow: "hidden" }}>
        {/* Preview toolbar */}
        <div style={{ padding: "12px 18px", borderBottom: "1px solid var(--c1-gray-100)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Slide Preview</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <button onClick={() => setCurrentSlide(s => Math.max(1, s - 1))} disabled={currentSlide === 1} style={{ background: "none", border: "none", fontSize: 13, color: currentSlide === 1 ? "var(--c1-gray-300)" : "var(--c1-gray-600)", cursor: currentSlide === 1 ? "not-allowed" : "pointer", fontFamily: "var(--font)", display: "flex", alignItems: "center", gap: 4 }}>← Previous</button>
              <span style={{ fontSize: 13, color: "var(--c1-gray-500)", fontWeight: 500 }}>Slide {currentSlide} of {totalSlides}</span>
              <button onClick={() => setCurrentSlide(s => Math.min(totalSlides, s + 1))} disabled={currentSlide === totalSlides} style={{ background: "none", border: "none", fontSize: 13, color: currentSlide === totalSlides ? "var(--c1-gray-300)" : "var(--c1-gray-600)", cursor: currentSlide === totalSlides ? "not-allowed" : "pointer", fontFamily: "var(--font)", display: "flex", alignItems: "center", gap: 4 }}>Next →</button>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => setShowEnrich(true)} style={{ height: 32, padding: "0 12px", border: "1px solid var(--c1-gray-200)", borderRadius: 7, background: "#fff", fontSize: 12.5, fontFamily: "var(--font)", fontWeight: 500, color: "var(--c1-gray-600)", cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 3l1.88 5.47L19 10l-5.12 3.53L15.76 19 12 15.93 8.24 19l1.88-5.47L5 10l5.12-1.53z"/></svg>
                Enhance
              </button>
              <button style={{ height: 32, padding: "0 14px", border: "1.5px solid #2563eb", borderRadius: 7, background: "#fff", fontSize: 12.5, fontFamily: "var(--font)", fontWeight: 600, color: "#2563eb", cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download PPT
              </button>
            </div>
          </div>
        </div>

        {/* Slide canvas */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "#f8fafc", padding: 24 }}>
          <div style={{
            width: "100%", maxWidth: 680, aspectRatio: "16/9",
            background: currentSlide === 1
              ? "linear-gradient(135deg, #2d4ef5 0%, #3b5bfc 40%, #1e3a8a 100%)"
              : "linear-gradient(135deg, #1e3a8a 0%, #2d4ef5 100%)",
            borderRadius: 12, boxShadow: "0 12px 40px rgba(37,99,235,0.25)",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            position: "relative", overflow: "hidden", padding: 40, textAlign: "center"
          }}>
            {/* Decorative circles */}
            <div style={{ position: "absolute", top: -30, right: -30, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
            <div style={{ position: "absolute", bottom: -40, left: -20, width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />

            {currentSlide === 1 && (
              <div style={{ width: 70, height: 70, borderRadius: 16, background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                <span style={{ fontSize: 32, fontWeight: 800, color: "#fff", fontFamily: "var(--font)" }}>A</span>
              </div>
            )}

            <div style={{ fontSize: currentSlide === 1 ? 26 : 30, fontWeight: 800, color: "#fff", lineHeight: 1.2, marginBottom: 12, position: "relative" }}>
              {slide.title}
            </div>
            {slide.sub && (
              <div style={{ fontSize: 15, color: "rgba(255,255,255,0.75)", position: "relative" }}>{slide.sub}</div>
            )}
            {currentSlide === 1 && (
              <>
                <div style={{ width: 60, height: 2, background: "rgba(255,255,255,0.3)", margin: "16px auto" }} />
                <div style={{ fontSize: 13.5, color: "rgba(255,255,255,0.65)" }}>Project Presentation</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>April 2026 • Version 1.0</div>
              </>
            )}

            {/* Slide number */}
            <div style={{ position: "absolute", bottom: 14, right: 18, fontSize: 11, color: "rgba(255,255,255,0.4)", fontFamily: "var(--font)" }}>
              {currentSlide} / {totalSlides}
            </div>
          </div>
        </div>

        {/* Slide strip */}
        <div style={{ padding: "10px 18px", borderTop: "1px solid var(--c1-gray-100)", display: "flex", gap: 8, overflowX: "auto" }}>
          {SLIDES.map((s, i) => (
            <div key={i} onClick={() => setCurrentSlide(i + 1)} style={{
              flexShrink: 0, width: 72, height: 46,
              background: "linear-gradient(135deg, #2d4ef5, #1e3a8a)",
              borderRadius: 6, cursor: "pointer",
              border: currentSlide === i + 1 ? "2px solid #2563eb" : "2px solid transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: currentSlide === i + 1 ? "0 0 0 2px #93c5fd" : "none",
              transition: "all 0.1s"
            }}>
              <span style={{ fontSize: 9, color: "rgba(255,255,255,0.7)", textAlign: "center", padding: "0 4px", lineHeight: 1.3 }}>{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Autobuild View ─────────────────────────────────────────────────────────
function AutobuildView() {
  const [repoName, setRepoName] = useState("Ecommerce-agent");
  const [branchPrefix, setBranchPrefix] = useState("feature");
  const [building, setBuilding] = useState(false);
  const [logs, setLogs] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | running | done

  const LOG_LINES = [
    { text: "[INFO] Initializing Autobuild pipeline...", color: "#93c5fd" },
    { text: "[INFO] Reading PRD configuration...", color: "#93c5fd" },
    { text: "[INFO] Connecting to GitHub: kishore-klassy/Ecommerce-agent", color: "#93c5fd" },
    { text: "[INFO] Creating branch: feature/uc-bfff-autobuild", color: "#93c5fd" },
    { text: "[INFO] Generating project scaffold...", color: "#93c5fd" },
    { text: "[WARN] Claude CLI injecting agent context...", color: "#fbbf24" },
    { text: "[INFO] Writing FastAPI backend routes...", color: "#93c5fd" },
    { text: "[INFO] Generating React frontend components...", color: "#93c5fd" },
    { text: "[INFO] Configuring Docker environment...", color: "#93c5fd" },
    { text: "[SUCCESS] All files committed to branch", color: "#34d399" },
    { text: "[SUCCESS] PR created: feature/uc-bfff-autobuild → main", color: "#34d399" },
    { text: "[SUCCESS] Autobuild complete! 🎉", color: "#34d399" },
  ];

  const handleStart = () => {
    setBuilding(true);
    setStatus("running");
    setLogs([]);
    LOG_LINES.forEach((line, i) => {
      setTimeout(() => {
        setLogs(prev => [...prev, line]);
        if (i === LOG_LINES.length - 1) setStatus("done");
      }, i * 500);
    });
  };

  const preflight = [
    { label: "PRD Generated", status: "ok", value: null },
    { label: "GitHub Token", status: "ok", value: null },
    { label: "GitHub Org/User", status: "ok", value: "kishore-klassy" },
    { label: "Claude CLI", status: "runtime", value: "Runtime" },
    { label: "Docker", status: "runtime", value: "Runtime" },
  ];

  return (
    <div style={{ display: "flex", gap: 16, height: "100%" }}>
      {/* Left: Config panel */}
      <div style={{ width: 360, flexShrink: 0, display: "flex", flexDirection: "column", gap: 14 }}>
        {/* Status cards row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
          {[
            { icon: "🚀", label: "Build Status", sub: "Ready to launch", tag: "All systems ready", tagColor: "#059669" },
            { icon: null, label: "Repository", sub: "GitHub target", val: "kishore-klassy/Ecommerce-agent" },
            { icon: null, label: "Branch", sub: "Target branch", val: "feature/uc-bfff-autobuild", valColor: "#2563eb" },
          ].map((c, i) => (
            <div key={i} style={{ background: "#fff", border: "1px solid var(--c1-gray-200)", borderRadius: 10, padding: "12px 14px" }}>
              {i === 0 ? (
                <>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#2563eb,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                    </div>
                    <div>
                      <div style={{ fontSize: 12.5, fontWeight: 700, color: "#111827" }}>{c.label}</div>
                      <div style={{ fontSize: 11, color: "var(--c1-gray-400)" }}>{c.sub}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#10b981", display: "inline-block" }} />
                    <span style={{ fontSize: 11.5, color: "#059669", fontWeight: 600 }}>{c.tag}</span>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                    {i === 1 ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--c1-gray-500)" strokeWidth="1.8"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                       : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--c1-gray-500)" strokeWidth="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>}
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>{c.label}</div>
                  </div>
                  <div style={{ fontSize: 11, color: "var(--c1-gray-400)", marginBottom: 4 }}>{c.sub}</div>
                  <div style={{ fontSize: 11.5, color: c.valColor || "#374151", fontWeight: c.valColor ? 600 : 400, wordBreak: "break-all" }}>{c.val}</div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Config card */}
        <div style={{ background: "#fff", border: "1px solid var(--c1-gray-200)", borderRadius: 12, padding: "16px", flex: 1 }}>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: "#111827", marginBottom: 4 }}>Configuration</div>
          <div style={{ fontSize: 12, color: "var(--c1-gray-400)", marginBottom: 16 }}>Setup your build parameters</div>

          {/* Pre-flight checks */}
          <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--c1-gray-400)", marginBottom: 10 }}>Pre-flight Checks</div>
          {preflight.map((p, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--c1-gray-50)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${p.status === "ok" ? "#10b981" : "#f59e0b"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {p.status === "ok" && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>}
                </div>
                <span style={{ fontSize: 13, color: "#374151" }}>{p.label}</span>
              </div>
              {p.value && <span style={{ fontSize: 12, color: p.status === "ok" ? "#2563eb" : "#f59e0b", fontWeight: 500 }}>{p.value}</span>}
              {!p.value && p.status === "ok" && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>}
            </div>
          ))}

          {/* Repo settings */}
          <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--c1-gray-400)", margin: "16px 0 10px" }}>Repository Settings</div>
          {[
            { label: "Repository Name", val: repoName, set: setRepoName },
            { label: "Branch Prefix", val: branchPrefix, set: setBranchPrefix },
          ].map(f => (
            <div key={f.label} style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 12.5, fontWeight: 500, color: "var(--c1-gray-600)", marginBottom: 5 }}>{f.label}</div>
              <input value={f.val} onChange={e => f.set(e.target.value)} style={{ width: "100%", height: 36, border: "1px solid var(--c1-gray-200)", borderRadius: 8, padding: "0 10px", fontSize: 13, fontFamily: "var(--font)", outline: "none", color: "#374151" }} onFocus={e => e.target.style.borderColor = "#2563eb"} onBlur={e => e.target.style.borderColor = "var(--c1-gray-200)"} />
            </div>
          ))}

          {/* Advanced settings */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", border: "1px solid var(--c1-gray-200)", borderRadius: 8, cursor: "pointer", marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13, color: "#374151" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
              Advanced Settings
            </div>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 9l6 6 6-6"/></svg>
          </div>

          {/* Start button */}
          <button onClick={handleStart} disabled={building && status === "running"} style={{
            width: "100%", height: 44, border: "none", borderRadius: 10,
            background: status === "done" ? "linear-gradient(135deg,#059669,#10b981)" : "linear-gradient(135deg,#2563eb,#7c3aed)",
            color: "#fff", fontSize: 14.5, fontFamily: "var(--font)", fontWeight: 700,
            cursor: status === "running" ? "not-allowed" : "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            transition: "all 0.2s"
          }}>
            {status === "done" ? (
              <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>Build Complete!</>
            ) : status === "running" ? (
              <><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" style={{ animation: "spin 0.8s linear infinite" }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>Building...</>
            ) : (
              <><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>Start Autobuild</>
            )}
          </button>
        </div>
      </div>

      {/* Right: Terminal */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "#111827", borderRadius: 12, overflow: "hidden", border: "1px solid #1f2937" }}>
        {/* Terminal titlebar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "#1a1f2e" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ display: "flex", gap: 5 }}>
              <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#ef4444" }} />
              <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#f59e0b" }} />
              <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#10b981" }} />
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.7)", marginLeft: 8, fontFamily: "var(--mono)" }}>Build Terminal</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: status === "running" ? "#10b981" : status === "done" ? "#10b981" : "#6b7280", display: "inline-block", animation: status === "running" ? "pulse 1.2s ease-in-out infinite" : "none" }} />
            <span style={{ fontSize: 11.5, color: "rgba(255,255,255,0.4)", fontFamily: "var(--mono)", letterSpacing: "0.04em" }}>
              {status === "idle" ? "IDLE" : status === "running" ? "RUNNING" : "DONE"}
            </span>
          </div>
        </div>

        {/* Terminal body */}
        <div style={{ flex: 1, padding: "16px", fontFamily: "var(--mono)", fontSize: 12.5, lineHeight: 1.8, overflowY: "auto" }}>
          {logs.length === 0 ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 12 }}>
              <div style={{ width: 52, height: 52, borderRadius: 12, background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
              </div>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, textAlign: "center", lineHeight: 1.6 }}>
                Build output will appear here<br />
                <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 12 }}>Click <span style={{ color: "#60a5fa" }}>Start Autobuild</span> to begin</span>
              </div>
            </div>
          ) : (
            logs.map((line, i) => (
              <div key={i} style={{ color: line.color, animation: "fadeIn 0.2s ease" }}>{line.text}</div>
            ))
          )}
        </div>
      </div>
      <style>{`@keyframes spin { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }`}</style>
    </div>
  );
}

// ── Model Logs ────────────────────────────────────────────────────────────
function ModelLogsView() {
  const [selected, setSelected] = useState(0);
  const log = BUILD_LOGS[selected];
  const statusColor = { Success: "badge-completed", Running: "badge-running", Failed: "badge-failed" };
  return (
    <div>
      <div className="model-stats">
        {[
          { label: "Success Rate", value: "0%", icon: "✅", color: "#059669" },
          { label: "Avg Cost", value: "$0.0000", icon: "💰", color: "#d97706" },
          { label: "Avg Duration", value: "—", icon: "⏱️", color: "#2563eb" },
          { label: "Total Builds", value: "0", icon: "🔧", color: "#7c3aed" },
        ].map(s => (
          <div key={s.label} className="model-stat-card">
            <div className="model-stat-label">{s.icon} {s.label}</div>
            <div className="model-stat-value">{s.value}</div>
          </div>
        ))}
      </div>
      <div className="model-logs-body">
        <div className="build-list">
          <div className="filter-chips">
            <button className="chip active">All Status</button>
            <button className="chip">All Models</button>
          </div>
          {BUILD_LOGS.map((b, i) => (
            <div key={b.id} className={`build-card ${selected === i ? "selected" : ""}`} onClick={() => setSelected(i)}>
              <div className="build-card-header">
                <span className={`badge ${statusColor[b.status]}`}>{b.status}</span>
                <span className="build-date">{b.date}</span>
              </div>
              <div className="build-row"><span className="build-label">Duration:</span><span className="build-value">{b.duration}</span></div>
              <div className="build-row"><span className="build-label">Model:</span><span className="build-value">{b.model}</span></div>
              <div className="build-row"><span className="build-label">Cost:</span><span className="build-value cost">{b.cost}</span></div>
              {b.accuracy !== "—" && <div className="build-row"><span className="build-label">Accuracy:</span><span className="build-value acc">{b.accuracy}</span></div>}
            </div>
          ))}
        </div>
        <div className="metrics-panel">
          <div className="metrics-header">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span className={`badge ${statusColor[log.status]}`}>{log.status}</span>
              <span className="metrics-title">Build #{log.id}</span>
            </div>
            <span className="metrics-date">{log.date}</span>
          </div>
          <div className="metrics-stats">
            {[
              { label: "Accuracy", value: log.accuracy_v ? log.accuracy_v.toFixed(3) : "—" },
              { label: "Avg Latency (s)", value: log.latency },
              { label: "Requests", value: log.requests },
              { label: "Total Tokens", value: log.tokens },
            ].map(m => (
              <div key={m.label} className="metric-cell">
                <div className="metric-label">{m.label}</div>
                <div className="metric-value">{m.value}</div>
              </div>
            ))}
          </div>
          <div className="build-log-section">
            <div className="build-log-title">Build Log</div>
            <div className="code-block" style={{ whiteSpace: "pre-wrap", maxHeight: 280 }}>
              {log.log.split("\n").map((line, i) => {
                const cls = line.includes("[WARN]") ? "warn" : line.includes("[SUCCESS]") ? "success" : line.includes("[ERROR]") ? "badge-failed" : line.includes("[INFO]") ? "info" : "";
                return <div key={i} className={cls}>{line}</div>;
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Admin / IAM ───────────────────────────────────────────────────────────
function AdminView() {
  const roleBadge = { Admin: "role-admin", Developer: "role-developer", "Project Manager": "role-pm", Designer: "role-designer", Viewer: "role-viewer" };
  return (
    <div style={{ flex: 1 }}>
      <div className="iam-banner">
        <div>
          <div className="iam-title">Identity & Access Management</div>
          <div className="iam-sub">Manage users, roles, and permissions for your project</div>
        </div>
        <button className="btn-add-user"><UserPlusIcon /> Add User</button>
      </div>
      <div className="stats-row">
        {[
          { label: "Total Users", value: "24", sub: "8 active today", icon: <UsersIcon />, color: "#eff6ff" },
          { label: "Roles", value: "6", sub: "3 custom roles", icon: <ShieldIcon />, color: "#f5f3ff" },
          { label: "Permissions", value: "42", sub: "Across all modules", icon: <LockIcon />, color: "#f0fdf4" },
          { label: "Pending Invites", value: "3", sub: "Sent this week", icon: <UserPlusIcon />, color: "#fff7ed" },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-label">
              <div style={{ width: 22, height: 22, borderRadius: 6, background: s.color, display: "flex", alignItems: "center", justifyContent: "center" }}>{s.icon}</div>
              {s.label}
            </div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>
      <div className="iam-body">
        <div className="users-table-wrap">
          <div className="users-table-header">
            <span className="users-table-title">Users</span>
            <input className="search-users" placeholder="Search users..." />
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>User</th><th>Role</th><th>Status</th><th>Last Active</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {USERS.map(u => (
                <tr key={u.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div className="user-avatar" style={{ background: u.color }}>{u.initials}</div>
                      <div>
                        <div style={{ fontWeight: 500, fontSize: 13.5 }}>{u.name}</div>
                        <div style={{ fontSize: 12, color: "var(--c1-gray-400)" }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className={`role-badge ${roleBadge[u.role] || "role-viewer"}`}>{u.role}</span></td>
                  <td>
                    <span className={`status-dot ${u.status === "Active" ? "status-active" : "status-inactive"}`} />
                    {u.status}
                  </td>
                  <td style={{ color: "var(--c1-gray-500)", fontSize: 13 }}>{u.lastActive}</td>
                  <td>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button style={{ background: "none", border: "none", cursor: "pointer", color: "var(--c1-gray-500)" }}><EditIcon /></button>
                      <button style={{ background: "none", border: "none", cursor: "pointer" }}><TrashIcon /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="roles-panel">
          <div className="roles-card">
            <div className="roles-card-title">Roles</div>
            {[
              { name: "Admin", count: 2, perms: "All Access", color: "#ef4444" },
              { name: "Developer", count: 8, perms: "Code Access · Deploy", color: "#6366f1" },
              { name: "Project Manager", count: 3, perms: "View · Edit Documents", color: "#6366f1" },
              { name: "Viewer", count: 7, perms: "View Only", color: "var(--c1-gray-400)" },
            ].map(r => (
              <div key={r.name} className="role-item">
                <div className="role-item-header">
                  <span className="role-item-name">
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: r.color, display: "inline-block" }} />
                    {r.name}
                  </span>
                  <span className="role-item-count">{r.count} users</span>
                </div>
                <div className="role-item-perms">{r.perms}</div>
              </div>
            ))}
          </div>
          <div className="activity-card">
            <div className="activity-title">Recent Activity</div>
            {[
              { text: "User added", sub: "Added Michael Chen as Developer", time: "5 min ago" },
              { text: "Role changed", sub: "Updated to Project Manager", time: "1 hour ago" },
              { text: "Permission granted", sub: "Lisa Anderson: View access", time: "3 hours ago" },
            ].map((a, i) => (
              <div key={i} className="activity-item">
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--c1-gray-100)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <UsersIcon />
                </div>
                <div>
                  <div className="activity-text">{a.text}</div>
                  <div className="activity-sub">{a.sub}</div>
                  <div className="activity-time">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Login Page ────────────────────────────────────────────────────────────
function LoginPage({ onLogin }) {
  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-brand">
          <div className="logo-box">C1</div>
          <span className="login-brand-name">CortexOne</span>
        </div>
        <div className="login-hero">
          <h1>Transform your workflow with AI-powered intelligence</h1>
          <p>Automate use case management, streamline processes, and make data-driven decisions with confidence.</p>
        </div>
        <div className="login-features">
          {[
            { icon: "⚡", title: "Lightning Fast", desc: "Process workflows in seconds" },
            { icon: "🛡️", title: "Secure", desc: "Enterprise-grade encryption" },
            { icon: "🤖", title: "AI-Powered", desc: "Smart automation built-in" },
          ].map(f => (
            <div key={f.title} className="login-feature">
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="login-right">
        <div className="login-form-wrap">
          <h2>Welcome back</h2>
          <p>Sign in to continue to your account</p>
          <div className="form-group">
            <label className="form-label">Email</label>
            <div className="form-input-wrap">
              <span className="form-input-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </span>
              <input className="form-input" type="email" placeholder="name@company.com" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="form-input-wrap">
              <span className="form-input-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </span>
              <input className="form-input" type="password" placeholder="Enter your password" />
            </div>
          </div>
          <div className="form-row">
            <label className="checkbox-label"><input type="checkbox" /> Remember me</label>
            <a className="forgot-link">Forgot password?</a>
          </div>
          <button className="btn-signin" onClick={() => onLogin()}>Sign in →</button>
          <div className="divider">
            <div className="divider-line" />
            <span className="divider-text">Or continue with</span>
            <div className="divider-line" />
          </div>
          <div className="social-btns">
            <button className="social-btn"><GoogleIcon /> Google</button>
            <button className="social-btn"><GithubIcon /> GitHub</button>
          </div>
          <div className="signup-link">Don't have an account? <a>Create account</a></div>
        </div>
      </div>
    </div>
  );
}

// ── Recording Modal ───────────────────────────────────────────────────────
function RecordingModal({ onClose, onStart }) {
  const [dontShow, setDontShow] = useState(false);
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
      animation: "fadeIn 0.2s ease"
    }}>
      <div style={{
        width: 420, borderRadius: 16, overflow: "hidden", background: "#fff",
        boxShadow: "0 24px 60px rgba(0,0,0,0.25)", animation: "slideUp 0.22s ease"
      }}>
        <style>{`
          @keyframes slideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        `}</style>

        {/* Red top section */}
        <div style={{
          background: "linear-gradient(160deg, #f43f3f 0%, #dc2626 100%)",
          padding: "32px 28px 28px", textAlign: "center", position: "relative"
        }}>
          <button onClick={onClose} style={{
            position: "absolute", top: 14, right: 14, width: 30, height: 30,
            border: "none", background: "rgba(255,255,255,0.2)", borderRadius: "50%",
            color: "#fff", fontSize: 16, cursor: "pointer", display: "flex",
            alignItems: "center", justifyContent: "center", lineHeight: 1
          }}>×</button>

          {/* Camera icon box */}
          <div style={{
            width: 64, height: 64, borderRadius: 16, background: "rgba(255,255,255,0.22)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 18px"
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 10l4.553-2.069A1 1 0 0 1 21 8.82v6.36a1 1 0 0 1-1.447.892L15 14M3 8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z"/>
            </svg>
          </div>

          <div style={{ fontSize: 22, fontWeight: 800, color: "#fff", marginBottom: 8 }}>Start Recording</div>
          <div style={{ fontSize: 13.5, color: "rgba(255,255,255,0.85)", lineHeight: 1.5 }}>
            Describe your use case by speaking - it's faster and easier!
          </div>
        </div>

        {/* White bottom section */}
        <div style={{ padding: "24px 28px 28px" }}>
          <p style={{
            fontSize: 14, color: "var(--c1-gray-600)", lineHeight: 1.65,
            textAlign: "center", marginBottom: 20
          }}>
            Click the button below to capture your ideas through voice recording. Our AI will help you create structured documentation.
          </p>

          {/* Don't show checkbox */}
          <label style={{
            display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
            border: "1px solid var(--c1-gray-200)", borderRadius: 8, cursor: "pointer",
            marginBottom: 20, fontSize: 13.5, color: "var(--c1-gray-600)"
          }}>
            <input
              type="checkbox"
              checked={dontShow}
              onChange={e => setDontShow(e.target.checked)}
              style={{ width: 16, height: 16, accentColor: "var(--c1-blue)", cursor: "pointer" }}
            />
            Don't show this again
          </label>

          {/* Buttons */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <button onClick={onClose} style={{
              height: 44, border: "1px solid var(--c1-gray-200)", borderRadius: 10,
              background: "#fff", fontSize: 14, fontFamily: "var(--font)", fontWeight: 500,
              color: "var(--c1-gray-700)", cursor: "pointer"
            }}>
              Maybe Later
            </button>
            <button onClick={onStart} style={{
              height: 44, border: "none", borderRadius: 10,
              background: "#dc2626", fontSize: 14, fontFamily: "var(--font)", fontWeight: 600,
              color: "#fff", cursor: "pointer", display: "flex", alignItems: "center",
              justifyContent: "center", gap: 8
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 10l4.553-2.069A1 1 0 0 1 21 8.82v6.36a1 1 0 0 1-1.447.892L15 14M3 8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z"/>
              </svg>
              Start Recording
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Recording In Progress Modal ───────────────────────────────────────────
function RecordingInProgressModal({ onClose }) {
  const [isRecording, setIsRecording] = useState(true);
  const [seconds, setSeconds] = useState(0);
  const [bars, setBars] = useState(Array.from({ length: 40 }, () => Math.random()));

  // Timer
  useState(() => {
    // init
  });

  const [tick, setTick] = useState(0);
  // Use effect via re-render trick with setInterval stored in ref
  const intervalRef = typeof window !== "undefined" ? window.__cortexInterval : null;

  // Simple timer using React state + recursive setTimeout pattern
  const [timerActive, setTimerActive] = useState(true);

  // We'll use a custom hook pattern inline
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);

  // Animate waveform bars
  const animateBars = () => {
    setBars(Array.from({ length: 40 }, (_, i) => {
      const base = 0.2 + Math.random() * 0.8;
      return base;
    }));
  };

  // Timer logic via useState + useEffect-like polling
  // Since we can only use useState/useState, we track with a ref-like approach
  const [, forceUpdate] = useState(0);
  const stateRef = { elapsed, paused };

  // Kick off interval on mount using a clever trick
  if (typeof window !== "undefined" && !window.__cortexTimer) {
    window.__cortexTimer = setInterval(() => {
      setElapsed(prev => {
        if (!window.__cortexPaused) return prev + 1;
        return prev;
      });
      if (!window.__cortexPaused) {
        setBars(Array.from({ length: 40 }, () => 0.15 + Math.random() * 0.85));
      }
    }, 1000);
    window.__cortexPaused = false;
  }

  const handleClose = () => {
    if (window.__cortexTimer) { clearInterval(window.__cortexTimer); window.__cortexTimer = null; }
    onClose();
  };

  const handlePause = () => {
    const next = !paused;
    setPaused(next);
    window.__cortexPaused = next;
    if (next) setBars(Array.from({ length: 40 }, () => 0.08 + Math.random() * 0.15));
  };

  const handleStop = () => {
    if (window.__cortexTimer) { clearInterval(window.__cortexTimer); window.__cortexTimer = null; }
    onClose();
  };

  const mins = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const secs = String(elapsed % 60).padStart(2, "0");

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1001,
      animation: "fadeIn 0.2s ease"
    }}>
      <div style={{
        width: 460, borderRadius: 16, overflow: "hidden", background: "#fff",
        boxShadow: "0 24px 60px rgba(0,0,0,0.3)", animation: "slideUp 0.22s ease"
      }}>

        {/* Red header */}
        <div style={{
          background: "linear-gradient(160deg, #f43f3f 0%, #dc2626 100%)",
          padding: "18px 22px", display: "flex", alignItems: "center", gap: 14, position: "relative"
        }}>
          {/* Mic icon box */}
          <div style={{ position: "relative", flexShrink: 0 }}>
            <div style={{
              width: 52, height: 52, borderRadius: 14, background: "rgba(255,255,255,0.2)",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/>
              </svg>
            </div>
            {/* Pulsing red dot */}
            {!paused && (
              <div style={{
                position: "absolute", top: 4, right: 4, width: 10, height: 10,
                background: "#fff", borderRadius: "50%", border: "2px solid #dc2626",
                animation: "pulse 1.2s ease-in-out infinite"
              }} />
            )}
          </div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 700, color: "#fff" }}>Recording in Progress</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)" }}>Capturing your audio input</div>
          </div>
          <button onClick={handleClose} style={{
            position: "absolute", top: 14, right: 16, width: 30, height: 30,
            border: "none", background: "rgba(255,255,255,0.2)", borderRadius: "50%",
            color: "#fff", fontSize: 17, cursor: "pointer", display: "flex",
            alignItems: "center", justifyContent: "center"
          }}>×</button>
        </div>

        {/* Body */}
        <div style={{ padding: "28px 28px 20px", background: "#fafafa" }}>

          {/* Timer */}
          <div style={{
            fontSize: 56, fontWeight: 900, textAlign: "center", letterSpacing: 2,
            color: "#111", fontFamily: "var(--mono)", lineHeight: 1, marginBottom: 16
          }}>
            {mins}<span style={{ opacity: 0.5 }}>:</span>{secs}
          </div>

          {/* Status badge */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 7,
              padding: "6px 16px", borderRadius: 20,
              background: paused ? "#fff0f0" : "#fff0f0",
              border: "1px solid #fca5a5"
            }}>
              {/* Radio waves icon */}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round">
                <path d="M2 12c0-5.52 4.48-10 10-10s10 4.48 10 10"/>
                <path d="M5 12c0-3.87 3.13-7 7-7s7 3.13 7 7"/>
                <path d="M8 12c0-2.21 1.79-4 4-4s4 1.79 4 4"/>
                <circle cx="12" cy="12" r="1" fill="#dc2626"/>
              </svg>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#dc2626", letterSpacing: "0.08em" }}>
                {paused ? "PAUSED" : "LIVE RECORDING"}
              </span>
            </div>
          </div>

          {/* Waveform or Pause icon */}
          <div style={{ height: 72, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
            {paused ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <div style={{ display: "flex", gap: 8 }}>
                  <div style={{ width: 10, height: 40, background: "#d1d5db", borderRadius: 4 }} />
                  <div style={{ width: 10, height: 40, background: "#d1d5db", borderRadius: 4 }} />
                </div>
                <div style={{ fontSize: 12.5, color: "var(--c1-gray-400)" }}>Recording paused</div>
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: 3, height: 72 }}>
                {bars.map((h, i) => (
                  <div key={i} style={{
                    width: 5, borderRadius: 3,
                    height: `${Math.max(8, h * 68)}px`,
                    background: `linear-gradient(180deg, #f87171 0%, #dc2626 100%)`,
                    opacity: 0.7 + h * 0.3,
                    transition: "height 0.15s ease"
                  }} />
                ))}
              </div>
            )}
          </div>

          {/* Controls */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 20 }}>
            {/* Pause / Play button */}
            <button onClick={handlePause} style={{
              width: 52, height: 52, borderRadius: 14, border: "1.5px solid var(--c1-gray-200)",
              background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--c1-gray-700)"
            }}>
              {paused ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polygon points="5 3 19 12 5 21 5 3" fill="currentColor" stroke="none"/></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
              )}
            </button>

            {/* Stop button */}
            <button onClick={handleStop} style={{
              width: 52, height: 52, borderRadius: 14, border: "none",
              background: "#dc2626", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>
            </button>

            {/* Add to Use Case */}
            <button onClick={handleStop} style={{
              height: 52, padding: "0 24px", borderRadius: 14, border: "none",
              background: "#2563eb", cursor: "pointer", display: "flex", alignItems: "center",
              gap: 8, fontSize: 14.5, fontFamily: "var(--font)", fontWeight: 600, color: "#fff"
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
              Add to Use Case
            </button>
          </div>

          {/* Footer */}
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            paddingTop: 14, borderTop: "1px solid var(--c1-gray-200)",
            fontSize: 12.5, color: "var(--c1-gray-500)"
          }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#10b981", display: "inline-block" }} />
              Audio quality: Excellent
            </span>
            <span>{paused ? "Recording paused" : "Recording active"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Ingest New Use Case Wizard ────────────────────────────────────────────
function IngestUseCaseModal({ onClose, onComplete }) {
  const [wizardStep, setWizardStep] = useState(1); // 1=Input, 2=Context, 3=Review
  const [inputTab, setInputTab] = useState("audio"); // audio | document | text
  const [textInput, setTextInput] = useState("");
  const [businessContext, setBusinessContext] = useState("");
  const [techReqs, setTechReqs] = useState("");
  const [expectedOutcomes, setExpectedOutcomes] = useState("");
  const [approved, setApproved] = useState(false);

  const steps = [
    { num: 1, label: "Input" },
    { num: 2, label: "Context" },
    { num: 3, label: "Review" },
  ];

  const StepIndicator = () => (
    <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 24 }}>
      {steps.map((s, i) => (
        <div key={s.num} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : "none" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
            <div style={{
              width: 28, height: 28, borderRadius: "50%",
              background: wizardStep >= s.num ? "#2563eb" : "#f3f4f6",
              color: wizardStep >= s.num ? "#fff" : "#9ca3af",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 13, fontWeight: 700, flexShrink: 0,
              transition: "all 0.2s"
            }}>{s.num}</div>
            <span style={{
              fontSize: 14, fontWeight: wizardStep === s.num ? 600 : 400,
              color: wizardStep >= s.num ? "#111827" : "#9ca3af",
              transition: "all 0.2s"
            }}>{s.label}</span>
          </div>
          {i < steps.length - 1 && (
            <div style={{
              flex: 1, height: 1.5, margin: "0 16px",
              background: wizardStep > s.num ? "#2563eb" : "#e5e7eb",
              transition: "background 0.3s"
            }} />
          )}
        </div>
      ))}
    </div>
  );

  const InputTabBar = () => {
    const tabs = [
      { key: "audio", label: "Audio", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/></svg> },
      { key: "document", label: "Document", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg> },
      { key: "text", label: "Text", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><line x1="21" y1="6" x2="3" y2="6"/><line x1="15" y1="12" x2="3" y2="12"/><line x1="17" y1="18" x2="3" y2="18"/></svg> },
    ];
    return (
      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        {tabs.map(t => (
          <button key={t.key} onClick={() => setInputTab(t.key)} style={{
            height: 34, padding: "0 14px", borderRadius: 8,
            border: inputTab === t.key ? "1.5px solid #2563eb" : "1px solid #e5e7eb",
            background: inputTab === t.key ? "#eff6ff" : "#fff",
            color: inputTab === t.key ? "#2563eb" : "#6b7280",
            fontSize: 13.5, fontFamily: "var(--font)", fontWeight: inputTab === t.key ? 600 : 400,
            cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
            transition: "all 0.15s"
          }}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>
    );
  };

  const UploadZone = ({ title, subtitle, hint, badge, isBadgeMic }) => (
    <div style={{
      flex: 1, border: "1.5px dashed #e5e7eb", borderRadius: 12,
      background: "#fafafa", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", padding: 40, gap: 0,
      minHeight: 340
    }}>
      {/* Cloud + badge icon */}
      <div style={{ position: "relative", marginBottom: 20 }}>
        <div style={{
          width: 72, height: 72, borderRadius: 18, background: "#eff6ff",
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.6" strokeLinecap="round">
            <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
          </svg>
        </div>
        <div style={{
          position: "absolute", bottom: -4, right: -4,
          width: 26, height: 26, borderRadius: "50%",
          background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center",
          border: "2px solid #fff"
        }}>
          {isBadgeMic ? (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
            </svg>
          ) : (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
            </svg>
          )}
        </div>
      </div>
      <div style={{ fontSize: 18, fontWeight: 700, color: "#111827", marginBottom: 8 }}>{title}</div>
      <div style={{ fontSize: 13.5, color: "#6b7280", marginBottom: 22 }}>{subtitle}</div>
      <div style={{ display: "flex", gap: 10 }}>
        <button style={{
          height: 40, padding: "0 20px", borderRadius: 10,
          border: "1.5px solid #e5e7eb", background: "#fff",
          fontSize: 14, fontFamily: "var(--font)", fontWeight: 500,
          color: "#374151", cursor: "pointer"
        }}>Select File</button>
        {isBadgeMic && (
          <button style={{
            height: 40, padding: "0 20px", borderRadius: 10,
            border: "none", background: "#2563eb",
            fontSize: 14, fontFamily: "var(--font)", fontWeight: 600,
            color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 7
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
            </svg>
            Record
          </button>
        )}
      </div>
      <div style={{ fontSize: 12.5, color: "#9ca3af", marginTop: 14 }}>{hint}</div>
    </div>
  );

  const renderStep1 = () => (
    <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
      <InputTabBar />
      {inputTab === "audio" && (
        <UploadZone
          title="Upload or Record Audio"
          subtitle="Choose an audio file or start recording"
          hint="MP3, WAV, M4A, OGG • Max 100MB"
          isBadgeMic={true}
        />
      )}
      {inputTab === "document" && (
        <UploadZone
          title="Upload Document"
          subtitle="Drag and drop or choose a file"
          hint="PDF, DOCX, TXT • Max 50MB"
          isBadgeMic={false}
        />
      )}
      {inputTab === "text" && (
        <div style={{ flex: 1, border: "1.5px solid #e5e7eb", borderRadius: 12, overflow: "hidden", background: "#fff" }}>
          <div style={{ padding: "14px 18px", borderBottom: "1px solid #f3f4f6" }}>
            <span style={{ fontSize: 14.5, fontWeight: 600, color: "#111827" }}>Enter Text Description</span>
          </div>
          <textarea
            value={textInput}
            onChange={e => setTextInput(e.target.value)}
            placeholder="Describe your use case in detail..."
            style={{
              width: "100%", minHeight: 320, border: "none", padding: "16px 18px",
              fontSize: 14, fontFamily: "var(--font)", color: "#374151",
              resize: "none", outline: "none", background: "transparent",
              lineHeight: 1.65
            }}
          />
        </div>
      )}
    </div>
  );

  const renderStep2 = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, flex: 1 }}>
      {[
        { label: "Business Context", placeholder: "Describe the business problem or opportunity...", val: businessContext, set: setBusinessContext, rows: 4 },
        { label: "Technical Requirements", placeholder: "List any technical constraints, integrations, or requirements...", val: techReqs, set: setTechReqs, rows: 4 },
        { label: "Expected Outcomes", placeholder: "What should this use case accomplish?", val: expectedOutcomes, set: setExpectedOutcomes, rows: 4 },
      ].map(f => (
        <div key={f.label}>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 10 }}>{f.label}</div>
          <textarea
            value={f.val}
            onChange={e => f.set(e.target.value)}
            placeholder={f.placeholder}
            rows={f.rows}
            style={{
              width: "100%", border: "1.5px solid #e5e7eb", borderRadius: 10,
              padding: "12px 14px", fontSize: 14, fontFamily: "var(--font)",
              color: "#374151", resize: "none", outline: "none", lineHeight: 1.65,
            }}
            onFocus={e => e.target.style.borderColor = "#2563eb"}
            onBlur={e => e.target.style.borderColor = "#e5e7eb"}
          />
        </div>
      ))}
    </div>
  );

  const renderStep3 = () => (
    <div style={{
      flex: 1, border: "1.5px solid #e5e7eb", borderRadius: 12,
      background: "#fff", padding: "22px 24px", position: "relative"
    }}>
      {/* Title row */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>SMPC to PIL Conversion</div>
        <div style={{ display: "flex", gap: 8, flexShrink: 0, marginLeft: 16 }}>
          {[
            { label: "Engineering & AI Development", color: "#2563eb", bg: "#eff6ff" },
            { label: "Drafting", color: "#7c3aed", bg: "#f5f3ff" },
            { label: "MVP", color: "#059669", bg: "#f0fdf4" },
          ].map(t => (
            <span key={t.label} style={{
              padding: "4px 12px", borderRadius: 20, fontSize: 12.5, fontWeight: 500,
              color: t.color, background: t.bg, border: `1px solid ${t.color}22`
            }}>{t.label}</span>
          ))}
        </div>
      </div>
      <p style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.7 }}>
        A project focused on text extraction and automated conversion of Summary of Product Characteristics (SMPC) documents to Patient Information Leaflets (PIL) within the pharmaceutical domain.
      </p>
      {/* Approve button bottom right */}
      <div style={{ position: "absolute", bottom: 20, right: 20 }}>
        <button
          onClick={() => setApproved(true)}
          style={{
            height: 40, padding: "0 20px", borderRadius: 10,
            border: "1.5px solid #059669", background: approved ? "#059669" : "#f0fdf4",
            color: approved ? "#fff" : "#059669",
            fontSize: 14, fontFamily: "var(--font)", fontWeight: 600,
            cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
            transition: "all 0.2s"
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={approved ? "#fff" : "#059669"} strokeWidth="2" strokeLinecap="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
          {approved ? "Approved!" : "Approve"}
        </button>
      </div>
    </div>
  );

  const footerLeft = wizardStep === 1
    ? <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 14, color: "#6b7280", cursor: "pointer", fontFamily: "var(--font)" }}>Cancel</button>
    : <button onClick={() => { setWizardStep(w => w - 1); setApproved(false); }} style={{ background: "none", border: "none", fontSize: 14, color: "#6b7280", cursor: "pointer", fontFamily: "var(--font)", display: "flex", alignItems: "center", gap: 5 }}>← Back</button>;

  const footerRight = wizardStep < 3
    ? <button onClick={() => setWizardStep(w => w + 1)} style={{ height: 40, padding: "0 24px", borderRadius: 10, border: "none", background: "#2563eb", color: "#fff", fontSize: 14, fontFamily: "var(--font)", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
        {wizardStep === 1 ? "Continue to Context" : "Continue to Review"} →
      </button>
    : <button onClick={() => { onComplete(); onClose(); }} style={{ height: 40, padding: "0 24px", borderRadius: 10, border: "none", background: "#2563eb", color: "#fff", fontSize: 14, fontFamily: "var(--font)", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
        Complete Review →
      </button>;

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
      animation: "fadeIn 0.18s ease", padding: 20
    }}>
      <div style={{
        width: "100%", maxWidth: 780, background: "#fff", borderRadius: 16,
        boxShadow: "0 24px 60px rgba(0,0,0,0.2)", display: "flex", flexDirection: "column",
        maxHeight: "90vh", animation: "slideUp 0.22s ease", overflow: "hidden"
      }}>
        {/* Header */}
        <div style={{ padding: "22px 28px 18px", borderBottom: "1px solid #f3f4f6" }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: "#111827", marginBottom: 4 }}>Ingest New Use Case</div>
          <div style={{ fontSize: 13.5, color: "#6b7280" }}>Transform multi-modal inputs into structured autonomous agent workflows.</div>
        </div>

        {/* Body */}
        <div style={{ padding: "22px 28px", flex: 1, overflowY: "auto", display: "flex", flexDirection: "column" }}>
          <StepIndicator />
          {wizardStep === 1 && renderStep1()}
          {wizardStep === 2 && renderStep2()}
          {wizardStep === 3 && renderStep3()}
        </div>

        {/* Footer */}
        <div style={{
          padding: "16px 28px", borderTop: "1px solid #f3f4f6",
          display: "flex", alignItems: "center", justifyContent: "space-between"
        }}>
          {footerLeft}
          {footerRight}
        </div>
      </div>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("login"); // login | catalogue | detail
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [showRecordingModal, setShowRecordingModal] = useState(false);
  const [showIngestModal, setShowIngestModal] = useState(false);
  const [sidebarTab, setSidebarTab] = useState("source");
  const [selectedCase, setSelectedCase] = useState(null);

  const CASE_TITLE = "Airport Engineering Intelligence & Wayfinding System (AEIWS)";

  const statusBadge = s => {
    if (s === "In Progress") return "badge-inprogress";
    if (s === "Planning") return "badge-planning";
    if (s === "Completed") return "badge-completed";
    return "";
  };

  const renderDetailContent = () => {
    if (sidebarTab === "source") return <SourceConfig />;
    if (sidebarTab === "brd") return <DocView type="brd" />;
    if (sidebarTab === "prd") return <DocView type="prd" />;
    if (sidebarTab === "design") return <DesignReviewView />;
    if (sidebarTab === "ppt") return <PPTGenerationView />;
    if (sidebarTab === "autobuild") return <AutobuildView />;
    if (sidebarTab === "code") return <CodeStudioView />;
    if (sidebarTab === "logs") return <ModelLogsView />;
    if (sidebarTab === "users") return <AdminView />;
    return (
      <div style={{ padding: 32, color: "var(--c1-gray-400)", textAlign: "center", marginTop: 60 }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>🚧</div>
        <div style={{ fontSize: 15, fontWeight: 600, color: "var(--c1-gray-600)", marginBottom: 6 }}>Coming Soon</div>
        <div style={{ fontSize: 13 }}>This section is under construction.</div>
      </div>
    );
  };

  if (page === "login") {
    return (
      <>
        <style>{styles}</style>
        <LoginPage onLogin={() => { setPage("catalogue"); setShowRecordModal(true); }} />
      </>
    );
  }

  if (page === "catalogue") {
    return (
      <>
        <style>{styles}</style>
        <div className="app">
          <Topnav onLogoClick={() => setPage("catalogue")} />
          {showIngestModal && (
            <IngestUseCaseModal
              onClose={() => setShowIngestModal(false)}
              onComplete={() => setShowIngestModal(false)}
            />
          )}
          {showRecordModal && (
            <RecordingModal
              onClose={() => setShowRecordModal(false)}
              onStart={() => { setShowRecordModal(false); setShowRecordingModal(true); }}
            />
          )}
          {showRecordingModal && (
            <RecordingInProgressModal onClose={() => setShowRecordingModal(false)} />
          )}
          <div className="hero-banner">
            <div>
              <div className="hero-tag"><SparkleIcon /> AI-Powered Solutions</div>
              <div className="hero-title">Use Case Catalogue</div>
              <div className="hero-sub">Browse and explore our comprehensive collection of AI and ML use cases across different industries and categories. Discover innovative solutions and best practices.</div>
            </div>
            <div className="hero-btns">
              <button className="btn-add" onClick={() => setShowIngestModal(true)}><PlusIcon /> Add New Use Case</button>
              <button className="btn-record" onClick={() => setShowRecordingModal(true)}><span className="record-dot" /> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 10l4.553-2.069A1 1 0 0 1 21 8.82v6.36a1 1 0 0 1-1.447.892L15 14M3 8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z"/></svg> Start Recording</button>
            </div>
          </div>
          <div className="filter-bar">
            {["Source", "Department", "Assigned To", "Build Type"].map(f => (
              <div key={f} className="filter-group">
                <div className="filter-label">{f}</div>
                <select className="filter-select"><option value="">All</option></select>
              </div>
            ))}
          </div>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Use Case</th><th>Status</th><th>Owner</th><th>Organization</th><th>Source</th><th>Industry</th><th>Build Type</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {USE_CASES.map(uc => (
                  <tr key={uc.id} className="fade-in">
                    <td>
                      <div className="use-case-cell">
                        <div className="uc-icon" style={{ background: uc.iconBg }}>{uc.icon}</div>
                        <div>
                          <div className="uc-name">{uc.name}</div>
                          <div className="uc-desc">{uc.desc}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className={`badge ${statusBadge(uc.status)}`}>{uc.status}</span></td>
                    <td style={{ fontWeight: 500 }}>{uc.owner}</td>
                    <td>{uc.org}</td>
                    <td>{uc.source}</td>
                    <td>{uc.industry}</td>
                    <td>{uc.build}</td>
                    <td>
                      <button className="btn-view" onClick={() => { setSelectedCase(uc); setPage("detail"); setSidebarTab("source"); }}>View Detail</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </>
    );
  }

  if (page === "detail") {
    const isAdmin = sidebarTab === "users";
    return (
      <>
        <style>{styles}</style>
        <div className="app">
          <Topnav onLogoClick={() => setPage("catalogue")} />
          <div className="detail-page fade-in">
            {!isAdmin && (
              <DetailHeader
                onBack={() => setPage("catalogue")}
                title={CASE_TITLE}
                rightAction={
                  sidebarTab === "autobuild" ? (
                    <button className="btn-autobuild"><SparkleIcon /> Autobuild via Claude</button>
                  ) : null
                }
              />
            )}
            <div className="detail-body">
              <SidebarNav active={sidebarTab} onChange={setSidebarTab} />
              {isAdmin ? (
                <div style={{ flex: 1, overflowY: "auto" }}><AdminView /></div>
              ) : (
                <div className="content-panel" style={sidebarTab === "design" ? { padding: 0, display: "flex", flexDirection: "column" } : {}}>{renderDetailContent()}</div>
              )}
            </div>
          </div>
        </div>
      </>
    );
  }

  return null;
}
