// React and useState hooks are imported for local state variables management
import React, { useState } from 'react';
// Essential icons are loaded from lucide-react for the automation design
import {
  Cpu,
  Play,
  ToggleLeft,
  ToggleRight,
  Terminal,
  Plus,
  Lock,
  Sparkles,
} from 'lucide-react';

// AutomationView component definition
export default function AutomationView({
  role,                     // Dynamic security clearance role string
  workflows = [],           // Stored automations list
  onToggleWorkflow,         // Enable/disable active loop callback
  onForceTriggerWorkflow,   // Manual force job execution trigger callback
  executionLogs = [],       // Kernel execution raw text logs streams
  onClearLogs,              // Callback to clear console logs
  onAddWorkflow,             // Callback to register a new automated worker thread
}) {
  // New Worker name form input state
  const [name, setName] = useState('');
  // New Worker event trigger condition input state
  const [trigger, setTrigger] = useState('');
  // New Worker action script input state
  const [action, setAction] = useState('');

  // Computes whether active role is restricted Employee
  const isEmployee = role === 'Employee';

  // Submit form handler for custom worker registration
  const handleSubmit = (e) => {
    // Prevents default webpage reload behavior
    e.preventDefault();
    // Verification checks verify fields are filled
    if (!name.trim() || !trigger.trim() || !action.trim()) return;

    // Dispatches new workflow parameters back to core App.jsx
    onAddWorkflow({
      name: name.trim(),
      trigger: trigger.trim(),
      action: action.trim(),
    });

    // Flushes form fields back to default blank states
    setName('');
    setTrigger('');
    setAction('');
  };

  // Seeding default worker rules callback handler
  const loadDefaults = () => {
    // Sets up initial baseline rules to explore
    const defaults = [
      { name: 'Overdue Ledger Webhook Dispatcher', trigger: 'Subledger balance overdue > 30 Days', action: 'Trigger client email reminders and queue collection checklist' },
      { name: 'Low Stock SKU Warehouse Auditor', trigger: 'SKU count drops below custom threshold limit', action: 'Draft purchase order requisition requirements and send alerts' },
      { name: 'ERP Sync Queue Daemon', trigger: 'Internet connectivity re-established successfully', action: 'Process localized client-side transaction cache queue automatically' }
    ];

    // Loops and dispatches baseline rules sequentially to App.jsx
    defaults.forEach((def) => {
      onAddWorkflow(def);
    });
  };

  return (
    // Space-y spacing wrapper container
    <div className="space-y-6">
      
      {/* BRAND NEW INTERACTIVE HERO CARD */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-xl p-6 shadow-sm overflow-hidden relative">
        <div className="relative z-10 max-w-2xl text-left">
          {/* Active core node badge */}
          <span className="bg-indigo-900 px-2.5 py-0.5 rounded text-[10.5px] font-mono tracking-wide font-bold border border-indigo-700 uppercase inline-block select-none">
            Active Core Node: AUTOMATION_ENGINE_V3
          </span>
          <h2 className="text-xl font-bold font-sans mt-3">Softwallet Intelligent Workflow Automation</h2>
          <p className="text-xs text-indigo-200 mt-1 leading-relaxed">
            Eliminate operational delays by mapping active event listeners (Webhooks, sub-ledger threshold overrides) directly to background scripts. Toggle processes below or execute manually to audit terminal integrations.
          </p>
        </div>
        
        {/* Decorative background rotating spinning CPU wheel */}
        <div className="absolute right-0 top-0 opacity-10 h-full w-1/3 flex items-center justify-center select-none overflow-hidden text-white">
          <Cpu className="h-44 w-44 animate-spin duration-[11000ms]" />
        </div>
      </div>

      {/* Main grid wrapper splitting layout into left side panels and form right side */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* LEFT TWO COLUMNS: WORKERS FEED & CONSOLE (Cols 2) */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Workers feed container */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div className="text-left">
                <h3 className="font-bold text-slate-800 text-sm">ERP Background Workers</h3>
                <p className="text-xs text-slate-400">Tollway listeners monitoring localized inventory and balances</p>
              </div>
              
              {/* Workers active counts badges */}
              <span className="text-[10px] font-mono text-indigo-650 bg-indigo-50 font-bold px-2 py-0.5 rounded border border-indigo-100 select-none">
                Active Workers: {workflows.filter(w => w.enabled).length} / {workflows.length}
              </span>
            </div>

            {/* Dynamic workers mapping container */}
            <div className="space-y-3.5">
              {/* Checks whether workflow array is empty */}
              {workflows.length === 0 ? (
                // Seed helper warning placeholder
                <div className="text-center py-12 p-6 bg-slate-50 rounded-xl border border-dashed border-slate-200 flex flex-col items-center justify-center">
                  <Cpu className="h-8 w-8 text-slate-300 mb-2 animate-pulse" />
                  <p className="font-semibold text-slate-600 text-xs font-sans">No records found. Please add a new entry</p>
                  <p className="text-[11px] text-slate-400 mt-1 max-w-sm">
                    No active background worker daemon registered. Set up a custom worker on the right sidebar or seed a few default workers to explore.
                  </p>
                  
                  {/* Restricts default seeds to authorized managers or administrators */}
                  {!isEmployee && (
                    <button
                      onClick={loadDefaults}
                      className="mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer tracking-tight"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Provision Default Workers</span>
                    </button>
                  )}
                </div>
              ) : (
                // Loops through workflows configuration array and renders cards
                workflows.map((wf) => (
                  <div
                    key={wf.id}
                    className={`border rounded-xl p-4 transition-all text-left ${
                      wf.enabled
                        ? 'bg-slate-50/55 border-slate-250 shadow-2xs'
                        : 'bg-slate-50/20 border-slate-200 opacity-65'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          {/* Alphanumeric ID badge */}
                          <span className="font-mono bg-indigo-50 text-indigo-700 text-[10px] font-bold px-1.5 py-0.1 rounded border border-indigo-100">
                            {wf.id}
                          </span>
                          <h4 className="font-bold text-slate-805 text-xs font-sans">
                            {wf.name}
                          </h4>
                        </div>
                        
                        {/* Event trigger string descriptor */}
                        <p className="text-[11px] text-slate-550 font-sans mt-0.5">
                          <strong className="text-slate-700">Trigger:</strong> {wf.trigger}
                        </p>
                        {/* Action script string descriptor */}
                        <p className="text-[11px] text-slate-550 font-sans">
                          <strong className="text-slate-700">Action Script:</strong> {wf.action}
                        </p>
                      </div>

                      {/* Manual forced trigger play and automatic status toggles */}
                      <div className="flex items-center gap-2.5 self-end sm:self-auto shrink-0 select-none">
                        
                        {/* Automatic active status toggles */}
                        <button
                          onClick={() => onToggleWorkflow(wf.id)}
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border transition-colors ${
                            wf.enabled
                              ? 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100/60'
                              : 'bg-slate-100 text-slate-450 border-slate-200 hover:bg-slate-150'
                          }`}
                        >
                          {wf.enabled ? (
                            <>
                              <ToggleRight className="h-4 w-4 text-indigo-650" />
                              <span>Enabled</span>
                            </>
                          ) : (
                            <>
                              <ToggleLeft className="h-4 w-4 text-slate-400" />
                              <span>Disabled</span>
                            </>
                          )}
                        </button>

                        {/* Manual dry-run forced trigger play button */}
                        <button
                          onClick={() => onForceTriggerWorkflow(wf.id)}
                          disabled={!wf.enabled}
                          className={`p-1.5 rounded-lg border cursor-pointer transition-colors ${
                            wf.enabled
                              ? 'bg-slate-900 border-slate-900 text-white hover:bg-slate-850 shadow-2xs'
                              : 'bg-slate-50 text-slate-300 border-slate-200 cursor-not-allowed'
                          }`}
                        >
                          <Play className="h-3.5 w-3.5 fill-current" />
                        </button>
                        
                      </div>
                    </div>

                    {/* Footer tracking log indicators */}
                    <div className="flex justify-between items-center text-[10.5px] font-mono border-t border-slate-150/40 pt-2.5 mt-2.5 text-slate-400 select-none">
                      <span>Reconciled Thread status: OK</span>
                      <span>Last runtime execution: {wf.lastTriggered}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Diagnostic Console logs panel */}
          <div className="bg-slate-950 border border-slate-900 rounded-xl p-5 shadow-lg flex flex-col justify-between h-full min-h-[400px]">
            <div>
              <div className="flex items-center justify-between mb-3 border-b border-slate-900 pb-3 select-none">
                <div className="flex items-center gap-2 text-slate-200">
                  {/* Terminal icon visual */}
                  <Terminal className="h-4.5 w-4.5 text-indigo-400" />
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider">Audit Console logs</h4>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
                  <span className="text-[10px] text-emerald-400 font-mono">LIVE_FEED</span>
                </div>
              </div>

              <p className="text-[10.5px] text-slate-400 font-mono leading-relaxed mb-4 text-left select-none">
                Real-time webhook and automation logs compiled under system kernel. Use manually trigger plays left to generate visual tracing entries.
              </p>

              {/* Console log outputs stack container */}
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-900/80 max-h-76 overflow-y-auto space-y-1.5 font-mono text-[10.5px] text-left">
                {executionLogs.length === 0 ? (
                  <p className="text-slate-600 italic">Console initialized. Awaiting pipeline triggers...</p>
                ) : (
                  // Map log description strings
                  executionLogs.map((log, index) => (
                    <div key={index} className="text-indigo-200 leading-relaxed break-all">
                      <span className="text-slate-500 font-bold">[{new Date().toISOString().slice(11, 19)}]</span>{' '}
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Clear diagnostic log controls bar */}
            <div className="border-t border-slate-900 pt-3 mt-6 flex justify-between items-center select-none">
              <span className="text-[10px] text-slate-500 font-mono">
                Trace buffer: {executionLogs.length} entries
              </span>
              {executionLogs.length > 0 && (
                <button
                  onClick={onClearLogs}
                  className="text-[10.5px] text-red-500 hover:text-red-400 font-mono font-bold hover:bg-slate-900/55 px-2 py-1 rounded cursor-pointer"
                >
                  Clear buffer
                </button>
              )}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: CUSTOM WORKERS REGISTRATION FORM DRAWER (Cols 1) */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-indigo-600"></div>
            
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2 mb-1 text-left">
              <Plus className="h-4 w-4 text-indigo-655" />
              <span>Register Custom Worker</span>
            </h3>
            <p className="text-xs text-slate-400 mb-5 text-left">
              Bind a dynamic action pipeline to an automated event listener thread.
            </p>

            {/* Renders lock alerts if active logged-in role is restricted Employee */}
            {isEmployee ? (
              <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl text-center space-y-3 select-none">
                <div className="mx-auto h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                  <Lock className="h-4 w-4" />
                </div>
                <p className="text-xs font-semibold text-slate-705">Escalation Required</p>
                <p className="text-[10.5px] text-slate-500 leading-relaxed">
                  Your current simulation role <strong className="text-slate-700 uppercase">Employee</strong> is restricted to read-only status in this sector. Custom worker scheduling requires <strong className="text-slate-700">Admin</strong> or <strong className="text-slate-700">Manager</strong> clearance.
                </p>
                <p className="text-[10px] font-mono text-indigo-650 bg-indigo-50/70 p-1 rounded border border-indigo-100 italic font-semibold">
                  Change role at Settings screen to unlock registration form.
                </p>
              </div>
            ) : (
              // Renders automation worker registration form for authorized clearances
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="text-left">
                  <label htmlFor="wf-name" className="block text-[11px] font-bold text-slate-650 uppercase mb-1">
                    Worker Thread Name
                  </label>
                  <input
                    id="wf-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Accounts Payable Auto-Auditor"
                    className="w-full text-xs border border-slate-250 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 placeholder-slate-400"
                  />
                </div>

                <div className="text-left">
                  <label htmlFor="wf-trigger" className="block text-[11px] font-bold text-slate-655 uppercase mb-1">
                    Event Trigger Condition
                  </label>
                  <input
                    id="wf-trigger"
                    type="text"
                    required
                    value={trigger}
                    onChange={(e) => setTrigger(e.target.value)}
                    placeholder="e.g. Stock level drops below threshold"
                    className="w-full text-xs border border-slate-250 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 placeholder-slate-400"
                  />
                </div>

                <div className="text-left">
                  <label htmlFor="wf-action" className="block text-[11px] font-bold text-slate-655 uppercase mb-1">
                    Dispatched Script Action
                  </label>
                  <textarea
                    id="wf-action"
                    required
                    value={action}
                    onChange={(e) => setAction(e.target.value)}
                    placeholder="e.g. Generate purchase order and alert team"
                    rows={4}
                    className="w-full text-xs border border-slate-250 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 placeholder-slate-400 resize-none"
                  ></textarea>
                </div>

                {/* Provision background worker submit button */}
                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-850 text-white text-xs font-bold py-3 rounded-lg shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Provision Background Worker</span>
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
