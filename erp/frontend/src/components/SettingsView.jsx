// React and useState hooks are imported for local states variables management
import React, { useState } from 'react';
// Essential icons are loaded from lucide-react for settings layouts
import {
  Key,
  Calendar,
  Lock,
  CheckCircle2,
  RefreshCcw,
  Sliders,
  Database,
  History,
} from 'lucide-react';

// SettingsView component definition
export default function SettingsView({
  role,               // Dynamic security clearance role code string
  licenseDays,        // Remaining days left on Plan subscription
  onExtendLicense,    // Callback to extend plan days countdown
  appName,            // Custom display title string parameter
  onUpdateAppName,    // Callback to edit title string
  onTriggerReinstall, // Callback to reset stored lists back to preset mock data
}) {
  // Local app name text input state
  const [localAppName, setLocalAppName] = useState(appName);
  // Toast confirmation feedback trigger state
  const [showSaveConfirm, setShowSaveConfirm] = useState(false);

  // Submit form handler for updating platform display name
  const handleUpdateApp = (e) => {
    // Prevents default page reloading behavior
    e.preventDefault();
    // Clearance security check blocks edits for restricted Employees
    if (role === 'Employee') return;
    // Commits custom text value back to App.jsx state
    onUpdateAppName(localAppName);
    // Toggles dynamic feedback confirmation text
    setShowSaveConfirm(true);
    // Schedules dismiss feedback text
    setTimeout(() => {
      setShowSaveConfirm(false);
    }, 3000);
  };

  return (
    // Space-y spacing wrapper container
    <div className="space-y-6">
      
      {/* SUBSCRIPTION KEY CONTROLS PANEL */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-100 mb-6">
          <div>
            {/* Subscription metadata header badges */}
            <span className="bg-indigo-50 text-indigo-700 text-[10px] font-mono tracking-wide font-bold px-2 py-0.6 rounded border border-indigo-150 uppercase select-none">
              Subscription Management
            </span>
            <h3 className="font-bold text-slate-800 text-sm mt-1.5 flex items-center gap-2">
              {/* Key icon visual */}
              <Key className="h-4.5 w-4.5 text-indigo-505" />
              Standard Corporate License Configured
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Primary registration encryption node for Softwallet ERP cluster</p>
          </div>

          <div className="flex items-center gap-2 select-none">
            {/* Plan serial ID display */}
            <span className="text-xs text-slate-500">License ID:</span>
            <span className="font-mono text-xs bg-slate-100 text-slate-700 font-bold px-2 py-0.8 rounded border border-slate-200">
              ERP-LCN-991206-SOFT
            </span>
          </div>
        </div>

        {/* METRICS CARD DISPLAYING COUNTDOWN DAYS LEFT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-50/50 p-5 rounded-xl border border-slate-200/70">
          <div className="md:col-span-2 flex items-center gap-4.5">
            {/* Blue calendar icon visual container */}
            <div className="h-16 w-16 bg-indigo-600 rounded-xl text-white flex flex-col items-center justify-center font-bold shadow-md select-none shrink-0">
              <Calendar className="h-6 w-6" />
            </div>
            
            <div className="space-y-1 text-left">
              <p className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">
                Validity countdown Counter
              </p>
              <div className="flex items-baseline gap-2.5">
                {/* Numeric days value display */}
                <span className="text-3xl font-extrabold text-slate-900 font-mono tracking-tight">
                  {licenseDays} Days
                </span>
                <span className="text-emerald-700 font-bold text-xs bg-emerald-50 px-2 py-0.5 rounded border border-emerald-150 font-sans select-none">
                  Active
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                Registered Plan: <strong>Unlimited Seat Enterprise Multitenant Sandbox</strong> (includes active localized databases).
              </p>
            </div>
          </div>

          {/* EXTEND LICENSE BUTTON COMPONENT */}
          <div className="flex flex-col justify-center items-stretch sm:items-end md:border-l md:border-slate-200 md:pl-6">
            <p className="text-[10px] text-slate-400 text-left sm:text-right font-mono mb-2">
              Audit Trial Validity Limits
            </p>
            <button
              onClick={onExtendLicense}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 px-4 rounded-lg shadow-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              {/* Spinning reload icon representation */}
              <RefreshCw className="h-3.5 w-3.5 animate-spin animate-duration-3000" />
              <span>Extend License (+30 Days)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid wrapper splitting parameters editing left and overrides wipes right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* LEFT COLUMN: BRAND PROPERTIES EDITING FORM */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-50 pb-3">
            {/* Sliders icons visual */}
            <Sliders className="h-4.5 w-4.5 text-indigo-655" />
            <h3 className="font-bold text-slate-805 text-sm">System Properties Editing</h3>
          </div>

          {/* Checks whether active profile role is restricted Employee */}
          {role === 'Employee' ? (
            // Restricted block warning card info
            <div className="p-6 bg-slate-50 rounded-xl border border-slate-150 text-center select-none">
              <Lock className="h-8 w-8 text-slate-400 mx-auto mb-2 animate-bounce" />
              <p className="text-xs font-bold text-slate-700">Operator Panel Restricted</p>
              <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                Standard client-side display parameters (Corporate Tenant Display Name, network syncing parameters) are locked for <strong>Employee</strong> security profiles.
              </p>
            </div>
          ) : (
            // Authorized name editor forms
            <form onSubmit={handleUpdateApp} className="space-y-4">
              {/* Tenant platform display name text input */}
              <div className="text-left">
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  TENANT PLATFORM DISPLAY NAME
                </label>
                <input
                  type="text"
                  value={localAppName}
                  onChange={(e) => setLocalAppName(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-250 p-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-600 font-semibold"
                  placeholder="Softwallet ERP"
                  required
                />
              </div>

              {/* Mock refresh frequency dropdown options */}
              <div className="text-left">
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  METRICS REFRESH FREQUENCY (SECONDS)
                </label>
                <select
                  className="w-full text-xs bg-slate-50 border border-slate-250 p-2.5 rounded-lg text-slate-700 cursor-pointer focus:outline-none"
                  defaultValue="30"
                >
                  <option value="15">High Density (15 seconds)</option>
                  <option value="30">Standard Rate (30 seconds)</option>
                  <option value="60">Eco Core mode (60 seconds)</option>
                </select>
              </div>

              {/* Submit branding commit button */}
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 px-5 rounded-lg transition-colors cursor-pointer"
                >
                  Commit System Parameters
                </button>

                {/* Save confirm feedback text */}
                {showSaveConfirm && (
                  <span className="text-xs text-emerald-600 font-bold flex items-center gap-1 animate-pulse select-none">
                    <CheckCircle2 className="h-4 w-4" />
                    Parameters saved!
                  </span>
                )}
              </div>
            </form>
          )}
        </div>

        {/* RIGHT COLUMN: RE-INITIALIZATION OVERRIDES CONTROL */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-50 pb-3">
            {/* Database visual icon */}
            <Database className="h-4.5 w-4.5 text-indigo-650" />
            <h3 className="font-bold text-slate-805 text-sm">Cluster Cache Re-Initialization</h3>
          </div>
          
          <p className="text-xs text-slate-500 leading-relaxed mb-4 text-left">
            If the sub-ledger experiences index discrepancies, perform a localized cache check. This will restore mock SQL nodes back to initial states without altering trial plan limits.
          </p>

          <div className="space-y-3.5">
            {/* Storage node status card summary */}
            <div className="p-3.5 bg-indigo-50/20 border border-indigo-150/60 rounded-xl font-mono text-[10.5px] text-indigo-900 text-left select-none">
              <span className="font-bold block text-[10px] uppercase text-indigo-805 tracking-wider">Storage Node status</span>
              <p className="mt-1">• DB Cache Engine: fully synchronized</p>
              <p className="pb-0.5">• Buffer state: 0 deadlocked processes</p>
            </div>

            {/* Restricts clean data resets to admin clearances */}
            {role === 'Employee' ? (
              <span className="text-xs text-slate-400 bg-slate-100 px-3 py-2 rounded font-semibold text-center block select-none border border-slate-200">
                🔒 Cache overrides restricted
              </span>
            ) : (
              // Factory data reset click action button
              <button
                onClick={onTriggerReinstall}
                className="w-full bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-700 border border-slate-205 hover:border-red-200 text-xs font-semibold py-2.5 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1"
              >
                <History className="h-3.5 w-3.5" />
                <span>Re-Initialize Sandbox Cache (Factory Data Reset)</span>
              </button>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
