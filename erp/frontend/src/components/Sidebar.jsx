// React package import statement
import React from 'react';
// Lucide icons pack is loaded for sidebar tab options representation
import {
  LayoutDashboard,
  Users,
  DollarSign,
  Package,
  Cpu,
  Settings,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from 'lucide-react';

// Sidebar navigation component definition
export default function Sidebar({
  currentTab,        // Active tab view ID state
  onTabChange,       // Callback to switch active screen
  role,              // Privilege level role code string
  expanded,          // Expanded size state boolean status
  onToggleExpanded,  // Click trigger helper callback to expand/collapse sidebar
}) {
  // Array list of items on sidebar menus
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'accounting', label: 'Accounting & Finance', icon: DollarSign },
    { id: 'inventory', label: 'Inventory Management', icon: Package },
    { id: 'automation', label: 'Automation Engine', icon: Cpu },
    { id: 'settings', label: 'Settings & License', icon: Settings },
  ];

  return (
    // Aside container tag styled with background slate-900 and smooth transition animations
    <aside
      className={`bg-slate-900 border-r border-slate-800 text-slate-300 flex flex-col justify-between transition-all duration-300 ${
        expanded ? 'w-64' : 'w-20'
      }`}
    >
      <div className="flex flex-col flex-1">
        
        {/* Logo and branding corner section */}
        <div className="h-16 flex items-center px-4 border-b border-slate-800 justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            {/* Zap dynamic glowing badge icon background container */}
            <div className="bg-gradient-to-tr from-indigo-700 to-indigo-500 text-white rounded-lg p-2 shadow-md shrink-0 flex items-center justify-center">
              <Zap className="h-5 w-5 fill-indigo-100/30" />
            </div>
            {/* Shows brand label titles if sidebar is expanded */}
            {expanded && (
              <div className="flex flex-col truncate">
                <span className="font-bold text-sm tracking-tight text-white font-sans">
                  SOFTWALLET
                </span>
                <span className="text-[10px] text-indigo-400 font-mono tracking-wider uppercase font-semibold">
                  Enterprise Cloud
                </span>
              </div>
            )}
          </div>
          
          {/* Collapse trigger chevron left button if sidebar is expanded */}
          {expanded && (
            <button
              onClick={onToggleExpanded}
              className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-slate-300 transition-colors cursor-pointer"
              title="Collapse Sidebar"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Security profile status container card */}
        <div className="p-3 border-b border-slate-800/60 bg-slate-950/30">
          <div
            className={`flex items-center rounded-lg transition-all select-none ${
              expanded ? 'px-3 py-2 bg-slate-800/40' : 'justify-center py-2'
            }`}
          >
            {/* Custom shield icons matching clearance privileges */}
            {role === 'Admin' ? (
              <ShieldCheck className="h-5 w-5 text-indigo-400 shrink-0" />
            ) : role === 'Manager' ? (
              <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0" />
            ) : (
              <ShieldAlert className="h-5 w-5 text-amber-500 shrink-0" />
            )}
            
            {/* Shows clearance text descriptions if expanded */}
            {expanded && (
              <div className="ml-3 truncate text-left">
                <p className="text-[11px] text-slate-400 font-medium font-sans">Secured Node</p>
                <p className="text-xs font-bold text-slate-200 capitalize tracking-wide font-sans">
                  {role} Role
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation list menus routing grid */}
        <nav className="flex-1 px-3 py-4 space-y-1.5" aria-label="Main Navigation">
          {navItems.map((item) => {
            // Unpacks icon variables matching listings
            const Icon = item.icon;
            // Evaluates active selection state
            const isActive = currentTab === item.id;
            
            return (
              // Sidebar tab click trigger option button
              <button
                key={item.id}
                id={`sidebar-link-${item.id}`}
                onClick={() => onTabChange(item.id)}
                className={`w-full group flex items-center rounded-lg text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                } ${expanded ? 'px-3 py-2.5' : 'justify-center p-2.5'}`}
                title={expanded ? undefined : item.label}
              >
                {/* Visual icon for target tab option */}
                <Icon
                  className={`h-5 w-5 shrink-0 transition-transform group-hover:scale-105 ${
                    isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'
                  }`}
                />
                {/* Shows text labels of options if expanded */}
                {expanded && <span className="ml-3 truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Expand trigger chevron right button if sidebar is collapsed */}
      {!expanded && (
        <div className="p-4 border-t border-slate-800 flex justify-center">
          <button
            onClick={onToggleExpanded}
            className="p-1.5 bg-slate-800 hover:bg-indigo-600 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer"
            title="Expand Sidebar"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </aside>
  );
}
