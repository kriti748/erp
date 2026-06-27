// React package and hooks are imported here for local component states
import React, { useState } from 'react';
// Essential icons are imported from lucide-react library
import {
  Bell,
  User,
  Trash2,
  Shield,
  Activity,
  ChevronDown,
  Info,
  AlertTriangle,
  LogOut,
  Database,
} from 'lucide-react';

// Navbar component is defined as a functional component export
export default function Navbar({
  role,                   // Dynamic privilege role string
  isMongoConnected,       // Database connection indicator boolean flag
  notifications = [],     // Alert notification objects list
  onMarkNotificationsRead, // Callback to mark notifications as read
  onDismissNotification,   // Callback to delete a single notification item
  currentTabName,         // String name of the active view tab
  onLogout,               // Event callback to sign out and clear session
  currentUser,            // Logged-in staff metadata object
}) {
  // Local state to toggle notifications drawer dropdown open or closed
  const [showNotifications, setShowNotifications] = useState(false);
  // Local state to toggle operator profile details card dropdown
  const [showProfile, setShowProfile] = useState(false);

  // Computes unread alerts sum count from state list
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    // Header wrapper container with strict height, off-white bg, and sticky settings
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shadow-xs sticky top-0 z-40">
      
      {/* Left section: Shows tab title and system encryption labels */}
      <div className="flex items-center gap-2 select-none">
        {/* Animated pulse activity icon representation */}
        <Activity className="h-4 w-4 text-indigo-600 animate-pulse" />
        {/* Active tab string capitalised heading label */}
        <h1 className="text-lg font-bold text-slate-800 tracking-tight font-sans capitalize">
          {currentTabName}
        </h1>
        {/* Secure protocol indicator label tag */}
        <span className="hidden md:inline-flex bg-slate-100 text-slate-600 text-[11px] font-mono px-2 py-0.5 rounded-full border border-slate-200">
          SECURE_TLS_1.3
        </span>
      </div>

      {/* Right section: Shows database status indicator, notifications bell, and profile */}
      <div className="flex items-center gap-4">
        
        {/* Database connectivity dynamic indicator badge */}
        <div className="flex items-center select-none">
          {isMongoConnected ? (
            // Green badge showing active cloud database connection is live
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200 shadow-2xs">
              {/* Pulsing indicator light */}
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              {/* Database cylinder icon visual */}
              <Database className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">DBMS: MongoDB Live</span>
            </div>
          ) : (
            // Orange badge showing offline database fallback is active
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold border border-amber-200 shadow-2xs" title="LocalStorage Backup Mode">
              {/* Double layers pulsing animation for focus */}
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping absolute"></span>
              <span className="h-2 w-2 rounded-full bg-amber-500"></span>
              {/* Database cylinder icon visual */}
              <Database className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">DBMS: LocalStorage</span>
            </div>
          )}
        </div>

        {/* Notifications dropdown trigger center container */}
        <div className="relative">
          {/* Notifications bell click trigger button */}
          <button
            id="navbar-notifications-btn"
            onClick={() => {
              // Toggles notification dropdown open or closed state
              setShowNotifications(!showNotifications);
              // Closes profile details cards to avoid clutter
              setShowProfile(false);
            }}
            className={`p-2.5 rounded-full hover:bg-slate-100 transition-colors relative cursor-pointer text-slate-500 ${
              unreadCount > 0 ? 'bg-indigo-50 border border-indigo-100 hover:bg-indigo-100/70' : ''
            }`}
          >
            {/* Bell icon dynamic color adjustments */}
            <Bell className={`h-5 w-5 ${unreadCount > 0 ? 'text-indigo-600' : 'text-slate-400'}`} />
            {/* Badges container showing unread alerts sum */}
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9.5px] font-bold h-4 w-4 rounded-full flex items-center justify-center border border-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Alert notifications drop-down list drawer */}
          {showNotifications && (
            <div className="absolute right-0 mt-3.5 w-80 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden divide-y divide-slate-100 ring-4 ring-black/4 z-50">
              {/* Drawer header showing clear controls */}
              <div className="p-4 flex items-center justify-between bg-slate-50">
                <span className="font-bold text-sm text-slate-800">Alert Notification Center</span>
                {unreadCount > 0 && (
                  <button
                    onClick={() => {
                      // Performs notification read dispatching
                      onMarkNotificationsRead();
                      // Closes dropdown panel
                      setShowNotifications(false);
                    }}
                    className="text-xs text-indigo-650 hover:text-indigo-800 font-semibold transition-colors cursor-pointer"
                  >
                    Mark read ({unreadCount})
                  </button>
                )}
              </div>

              {/* Checks whether notification dataset is empty */}
              {notifications.length === 0 ? (
                // Blank fallback layout message
                <div className="p-8 text-center text-slate-400 italic text-xs bg-white">
                  Nothing in notifications system.
                </div>
              ) : (
                <>
                  {/* Alert scroll list wrapper */}
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-4 transition-colors flex items-start gap-3 ${
                          notif.read ? 'bg-white opacity-70' : 'bg-slate-50/70 hover:bg-slate-50'
                        }`}
                      >
                        {/* Notification dynamic categorization icons */}
                        <div className="mt-0.5 shrink-0">
                          {notif.type === 'warning' ? (
                            <AlertTriangle className="h-4 w-4 text-amber-500" />
                          ) : notif.type === 'success' ? (
                            <Activity className="h-4 w-4 text-emerald-500" />
                          ) : (
                            <Info className="h-4 w-4 text-blue-500" />
                          )}
                        </div>
                        {/* Alert body content and timestamp logs details */}
                        <div className="flex-1 text-xs">
                          <p className={`font-bold ${!notif.read ? 'text-slate-900' : 'text-slate-600'}`}>
                            {notif.title}
                          </p>
                          <p className="text-slate-500 leading-relaxed mt-0.5">{notif.message}</p>
                          <span className="text-[10px] text-slate-400 font-mono mt-1 block">
                            {notif.timestamp}
                          </span>
                        </div>
                        {/* Single notification delete trigger trash button */}
                        <button
                          onClick={() => onDismissNotification(notif.id)}
                          className="text-slate-400 hover:text-slate-600 p-1 rounded transition-colors align-top cursor-pointer"
                          title="Dismiss notification"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Operating Staff Credentials Profile Card Dropdown Container */}
        <div className="relative">
          {/* Operator profile click trigger button */}
          <button
            id="navbar-profile-btn"
            onClick={() => {
              // Toggles profile menu open or closed states
              setShowProfile(!showProfile);
              // Closes notifications dropdown drawer
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 pl-2 border-l border-slate-200 cursor-pointer group"
          >
            {/* Operator avatar profile visual */}
            <div className="h-8 w-8 rounded-full bg-slate-100 border border-slate-300 text-slate-600 flex items-center justify-center font-bold text-xs shadow-2xs group-hover:bg-indigo-50 group-hover:border-indigo-200 group-hover:text-indigo-600 transition-all shrink-0">
              <User className="h-4 w-4" />
            </div>
            {/* Operator metadata name and role indicators */}
            <div className="hidden lg:flex flex-col text-left">
              <span className="text-xs font-bold text-slate-800 leading-none group-hover:text-indigo-600 font-sans">
                {currentUser?.name || (role === 'Admin' ? 'Sarah Connor' : role === 'Manager' ? 'John Doe' : 'Marcus Wright')}
              </span>
              <span className="text-[10px] text-slate-500 mt-0.5 leading-none bg-slate-100 px-1 py-0.2 rounded font-semibold capitalize font-mono shrink-0">
                {role}
              </span>
            </div>
            {/* Expand arrow down icon */}
            <ChevronDown className="h-3.5 w-3.5 text-slate-400 group-hover:text-slate-600 transition-transform" />
          </button>

          {/* Active profile card options menu dropdown pane */}
          {showProfile && (
            <div className="absolute right-0 mt-3.5 w-60 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden divide-y divide-slate-100 ring-4 ring-black/4 z-50">
              {/* Account summary display header */}
              <div className="p-4 bg-slate-50">
                <p className="text-xs text-slate-400">Connected Sandbox Session</p>
                <p className="font-bold text-slate-800 font-sans text-xs mt-0.5 truncate">
                  {currentUser?.email || (role === 'Admin' ? 'sarah.connor@softwallet.corp' : role === 'Manager' ? 'john.doe@softwallet.corp' : 'marcus.w@softwallet.corp')}
                </p>
              </div>
              {/* Privilege authorizations description panel */}
              <div className="p-2 space-y-0.5">
                <div className="flex items-center gap-2 p-2 rounded-lg text-xs font-medium text-slate-700 bg-slate-50 border border-slate-100 mb-1">
                  <Shield className="h-4 w-4 text-indigo-500" />
                  <div className="flex flex-col text-left">
                    <span className="font-bold capitalize">{role} Authorizations</span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {role === 'Admin'
                        ? 'Write/Delete/User Access/License'
                        : role === 'Manager'
                        ? 'Write/Approval Privilege Level'
                        : 'Restricted / View Only Node'}
                    </span>
                  </div>
                </div>

                {/* Log out system action trigger button */}
                {onLogout && (
                  <button
                    onClick={() => {
                      // Closes dropdown
                      setShowProfile(false);
                      // Fires logout routine callback
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold text-red-650 hover:bg-red-50 hover:text-red-755 transition-all text-left cursor-pointer"
                  >
                    <LogOut className="h-4.5 w-4.5 text-red-650" />
                    <span>Sign Out of Cluster</span>
                  </button>
                )}
              </div>
              {/* App version footer info bar */}
              <div className="p-2 text-center">
                <p className="text-[10px] text-slate-400 font-mono">Softwallet ERP Cloud Build v5.4.1</p>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
