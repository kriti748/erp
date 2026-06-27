// React and useState hooks are imported for local states variables management
import React, { useState } from 'react';
// Essential icons are loaded from lucide-react for the Dashboard designs
import {
  TrendingUp,
  DollarSign,
  Package,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Zap,
  Database,
} from 'lucide-react';

// DashboardView component definition
export default function DashboardView({
  role,                    // Dynamic operator privilege role string code
  invoices = [],          // Billed invoice ledger registers
  inventory = [],         // Physical stocked safety warehouse inventory catalog items
  onNavigateToTab,        // Callback to change active navigation tabs
  onRestockItem,          // Callback to replenish safety warehouse stock quantities
  onMarkPaid,             // Callback to settle ledger dues
  isMongoConnected,       // Real-time MongoDB connection flag
}) {
  // Quick cash inflow amount input state
  const [quickRevenue, setQuickRevenue] = useState('');
  // Quick cash inflow description input state
  const [revenueDesc, setRevenueDesc] = useState('');
  // Inflow additions adjustment tally multiplier state
  const [customRevenueAdjustment, setCustomRevenueAdjustment] = useState(0);
  // Logs of manual injected custom inflows
  const [recentCustomInflows, setRecentCustomInflows] = useState([]);

  // Computes aggregate totals from invoices catalog list
  const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  // Computes aggregate paid totals from invoices catalog plus custom adjustment inflows
  const totalPaidRevenue = invoices
    .filter((inv) => inv.status === 'Paid')
    .reduce((sum, inv) => sum + inv.amount, 0) + customRevenueAdjustment;

  // Computes safety warehouse total physical asset valuations
  const totalInventoryValue = inventory.reduce((sum, item) => sum + item.quantity * item.price, 0);
  // Computes count of catalog items dropping below min ranges
  const lowStockItems = inventory.filter((item) => item.quantity <= item.lowStockThreshold);

  // Computes net operating profits from paid inflows
  const netOperatingProfit = totalPaidRevenue;

  // Handles fast custom revenue inflows submit injections
  const handleAddInflow = (e) => {
    // Prevents default page reloading behavior
    e.preventDefault();
    // Decodes values
    const val = parseFloat(quickRevenue);
    // Verification checks check for valid positive number values
    if (isNaN(val) || val <= 0) return;
    // Decodes or sets generic descriptions
    const desc = revenueDesc.trim() || 'Custom Quick Inflow';
    
    // Updates aggregate adjustment tallies
    setCustomRevenueAdjustment((prev) => prev + val);
    // Prepends dynamic transaction logs
    setRecentCustomInflows((prev) => [
      { id: `custom-${Date.now()}`, desc, val },
      ...prev,
    ]);
    // Flushes input fields back to empty
    setQuickRevenue('');
    setRevenueDesc('');
  };

  return (
    // Grid columns wrapping components with text aligned left
    <div className="space-y-6 text-left">
      
      {/* SECTION 1: TOP EXECUTIVE STATS INDICATORS BLOCK */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Operating Profit margins */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-slate-500 font-sans tracking-wide uppercase">
                Consolidated Profit
              </p>
              {/* Formatted cash monetary values */}
              <h3 className="text-2xl font-bold text-slate-900 mt-1 font-mono tracking-tight">
                ${netOperatingProfit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h3>
            </div>
            {/* Trending green trending up icon visual */}
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 select-none">
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3.5 flex items-center gap-1 text-[11px] font-sans">
            <span className="text-emerald-600 font-bold flex items-center select-none">
              {netOperatingProfit > 0 ? '+100.0%' : '0.0%'}
            </span>
            <span className="text-slate-400 select-none">vs initial state threshold</span>
          </div>
        </div>

        {/* Metric 2: Billed Receipts Cashflow */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="flex justify-between items-start text-left">
            <div>
              <p className="text-xs font-semibold text-slate-500 font-sans tracking-wide uppercase">
                Revenue Received (Paid)
              </p>
              {/* Green formatted paid receipts */}
              <h3 className="text-2xl font-bold text-emerald-700 mt-1 font-mono tracking-tight">
                ${totalPaidRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h3>
            </div>
            {/* Dollar sign icon representation */}
            <div className="p-2 bg-slate-50 border border-slate-100 rounded-lg text-slate-650 select-none">
              <DollarSign className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3.5 flex items-center gap-1.5 text-[11px] font-sans text-slate-500 select-none">
            <span className="font-semibold text-slate-800">
              ${totalInvoiced.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </span>
            <span>Total Issued Pipeline</span>
          </div>
        </div>

        {/* Metric 3: Safety Stock Warehouse Valuations */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="flex justify-between items-start text-left">
            <div>
              <p className="text-xs font-semibold text-slate-500 font-sans tracking-wide uppercase">
                Inventory Assets Valuation
              </p>
              {/* Asset valuations display */}
              <h3 className="text-2xl font-bold text-indigo-900 mt-1 font-mono tracking-tight">
                ${totalInventoryValue.toLocaleString('en-US', { maximumFractionDigits: 2 })}
              </h3>
            </div>
            {/* Package material storage icon visual */}
            <div className="p-2 bg-slate-50 border border-slate-100 rounded-lg text-indigo-600 select-none">
              <Package className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3.5 flex items-center gap-1 text-[11px] font-sans text-indigo-700 select-none">
            <span className={`font-extrabold ${lowStockItems.length > 0 ? 'text-amber-600 font-bold' : 'text-emerald-600 font-semibold'}`}>
              {lowStockItems.length} categories low
            </span>
            <span className="text-slate-400">at risk limits</span>
          </div>
        </div>

        {/* Metric 4: Dynamic Active Database Persistence Engine */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="flex justify-between items-start text-left">
            <div>
              <p className="text-xs font-semibold text-slate-500 font-sans tracking-wide uppercase">
                DBMS PERSISTENCE
              </p>
              {/* Conditional text showing whether MongoDB active link holds */}
              <h3 className={`text-xl font-bold mt-1.5 font-sans tracking-tight ${isMongoConnected ? 'text-emerald-700' : 'text-amber-700'}`}>
                {isMongoConnected ? 'MongoDB Connected' : 'LocalStorage Cache'}
              </h3>
            </div>
            {/* Database server stacking icon visual */}
            <div className={`p-2 rounded-lg ${isMongoConnected ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
              <Database className="h-5 w-5" />
            </div>
          </div>
          {/* Detailed persistence subtext description blocks */}
          {isMongoConnected ? (
            <div className="mt-3.5 text-[11px] text-emerald-600 font-semibold flex items-center gap-1 select-none">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Synced with cloud Atlas database cluster</span>
            </div>
          ) : (
            <div className="mt-3.5 text-[11px] text-amber-600 font-semibold flex items-center gap-1 select-none">
              <span className="h-1.5 w-1.5 bg-amber-500 rounded-full animate-ping"></span>
              <span>Holding all data in local browser storage</span>
            </div>
          )}
        </div>

      </div>

      {/* SECTION 2: GRAPHING FLOW CHARTING ENGINE PLOTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Dynamic Vector Line Plot Area (Cols 2) */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs lg:col-span-2 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 select-none">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Revenue Ledger Reconciliations</h3>
              <p className="text-xs text-slate-400">Consolidated real-time flow visualizer (Vanguard Index)</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <span className="h-2 w-2 rounded-full bg-indigo-500"></span>
                Invoiced Value
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                Paid & Cleared
              </span>
            </div>
          </div>

          {/* SVG canvas layouts */}
          <div className="h-64 flex flex-col justify-between">
            <div className="relative w-full h-48 select-none">
              {/* Checks whether financial registers are empty to render baseline guides */}
              {invoices.length === 0 && customRevenueAdjustment === 0 ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50/60 rounded-xl border border-dashed border-slate-200 p-4 text-center z-10">
                  <TrendingUp className="h-7 w-7 text-slate-400 mb-1.5 animate-pulse" />
                  <p className="text-xs font-bold text-slate-705">Empty Revenue Reconciliation Stream</p>
                  <p className="text-[10px] text-slate-400 mt-1 max-w-xs leading-relaxed">
                    No billing ledger inputs detected. Issue invoices or inject instant cash inflows to chart financial streams.
                  </p>
                </div>
              ) : null}
              
              {/* Plot paths SVG elements */}
              <svg className={`w-full h-full ${invoices.length === 0 && customRevenueAdjustment === 0 ? 'opacity-20' : ''}`} viewBox="0 0 500 180" preserveAspectRatio="none">
                {/* Horizontal guide grids */}
                <line x1="0" y1="30" x2="500" y2="30" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3,3" />
                <line x1="0" y1="80" x2="500" y2="80" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3,3" />
                <line x1="0" y1="130" x2="500" y2="130" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3,3" />
                <line x1="0" y1="180" x2="500" y2="180" stroke="#e2e8f0" strokeWidth="1.5" />

                {/* Y-axis numeric metrics guides */}
                <text x="5" y="25" fill="#94a3b8" fontSize="10" fontFamily="monospace">$600k</text>
                <text x="5" y="75" fill="#94a3b8" fontSize="10" fontFamily="monospace">$300k</text>
                <text x="5" y="125" fill="#94a3b8" fontSize="10" fontFamily="monospace">$100k</text>

                {/* Invoiced ledger curve representation line */}
                <path
                  d={invoices.length === 0 && customRevenueAdjustment === 0 
                    ? "M 20 180 L 480 180" 
                    : "M 20 180 L 100 175 L 180 160 L 260 150 L 340 140 L 420 110 L 480 32"
                  }
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                
                {/* Paid & Cleared received revenue curve representation line */}
                <path
                  d={invoices.length === 0 && customRevenueAdjustment === 0
                    ? "M 20 180 L 480 180"
                    : `M 20 180 L 100 180 L 180 180 L 260 180 L 340 185 L 420 140 L 480 ${Math.max(30, 180 - Math.min(150, (totalPaidRevenue / 2000)))}`
                  }
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Indicator vector vertices coordinates */}
                {totalPaidRevenue > 0 && (
                  <>
                    <circle cx="480" cy={Math.max(30, 180 - Math.min(150, (totalPaidRevenue / 2000)))} r="5" fill="#059669" stroke="#ffffff" strokeWidth="2" />
                    <circle cx="420" cy="140" r="5" fill="#4f46e5" stroke="#ffffff" strokeWidth="2" />
                  </>
                )}

                {/* Gradient color bleed fill effect below curves */}
                {totalPaidRevenue > 0 && (
                  <path
                    d={`M 20 180 L 100 180 L 180 180 L 260 180 L 340 185 L 420 140 L 480 ${Math.max(30, 180 - Math.min(150, (totalPaidRevenue / 2000)))} L 480 180 L 20 180 Z`}
                    fill="url(#receivedGradient)"
                    opacity="0.07"
                  />
                )}

                {/* Gradient declarations layout wrapper */}
                <defs>
                  <linearGradient id="receivedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Floating numeric real-time balance metrics legends */}
              {totalPaidRevenue > 0 && (
                <div className="absolute right-[4%] top-[10%] bg-slate-900 text-slate-100 text-[10px] font-mono px-2 py-1 rounded shadow-md pointer-events-none hidden sm:block">
                  <span className="font-bold text-center block border-b border-slate-700/60 pb-0.5 text-indigo-400">REALTIME</span>
                  <span className="text-indigo-300 font-semibold">Inv: ${totalInvoiced.toLocaleString('en-US')}</span><br />
                  <span className="text-emerald-400 font-semibold font-sans">Rec: ${totalPaidRevenue.toLocaleString('en-US')}</span>
                </div>
              )}
            </div>

            {/* X-axis chronos timeline months labels indicators footer */}
            <div className="flex justify-between text-[11px] font-mono text-slate-400 px-3 border-t border-slate-100 pt-2 font-semibold select-none">
              <span>JAN</span>
              <span>FEB</span>
              <span>MAR</span>
              <span>APR</span>
              <span>MAY</span>
              <span className="text-indigo-600 font-bold bg-indigo-50 px-2.5 py-0.5 rounded border border-indigo-150 font-sans">JUN CURRENT</span>
            </div>
          </div>
        </div>

        {/* Dynamic Sandbox Cash Inflows panel (Cols 1) */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between text-left">
          <div>
            <div className="flex items-center gap-2 mb-2 select-none">
              {/* Zap active power lightning icon visual */}
              <Zap className="h-4.5 w-4.5 text-indigo-600" />
              <h3 className="font-bold text-slate-800 text-sm">Instant Cash Inflow Engine</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Dynamically increment company profit without formal sub-panels. Test real-time visual system rendering & immediate ledger update.
            </p>

            {/* Cash injection form inputs */}
            <form onSubmit={handleAddInflow} className="mt-4 space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1 font-sans">
                  INFLOW CLASSIFICATION
                </label>
                <input
                  type="text"
                  placeholder="e.g. Consulting, Hardware Overplus"
                  value={revenueDesc}
                  onChange={(e) => setRevenueDesc(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-250 p-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-600 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1 font-sans">
                  INFLOW AMOUNT (USD)
                </label>
                <div className="relative font-mono">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-semibold">$</span>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={quickRevenue}
                    onChange={(e) => setQuickRevenue(e.target.value)}
                    className="w-full text-xs bg-slate-50 border border-slate-250 pl-7 pr-3 py-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-600"
                    required
                  />
                </div>
              </div>

              {/* Inflow submit trigger button */}
              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                Inject Cleared Revenue
              </button>
            </form>
          </div>

          {/* List layout representing manual inflows additions history logs */}
          <div className="border-t border-slate-100 pt-3 mt-4">
            <h4 className="text-[10px] font-bold text-slate-400 tracking-wider uppercase mb-2 select-none">
              Recent Simulated Logs
            </h4>
            {/* Checks whether custom inflows have been registered */}
            {recentCustomInflows.length === 0 ? (
              <p className="text-slate-400 text-[10px] italic">No manual transaction injections recorded.</p>
            ) : (
              // Loops recent transactions and maps entries
              <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                {recentCustomInflows.slice(0, 3).map((item) => (
                  <div key={item.id} className="flex justify-between items-center bg-slate-50 px-2 py-1.5 rounded text-[10px] font-mono border border-slate-100">
                    <span className="text-slate-650 truncate max-w-[120px] font-sans font-medium">{item.desc}</span>
                    <span className="text-emerald-600 font-bold">+${item.val.toLocaleString('en-US')}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* SECTION 3: BOTTOM ALERTS AND OUTSTANDING RECEPTIONS TILES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* LEFT COLUMN: Critical warehouse alerts block */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
          <div className="flex justify-between items-center mb-4 border-b border-slate-50 pb-3">
            <div className="text-left">
              <h3 className="font-bold text-slate-805 text-sm flex items-center gap-2">
                {/* Alert warning icon visual */}
                <AlertTriangle className="h-4.5 w-4.5 text-amber-500" />
                Critical Warehouse Alerts
              </h3>
              <p className="text-xs text-slate-400">Inventory levels under safety margins</p>
            </div>
            {/* Link button navigates back to full inventory screen */}
            <button
              onClick={() => onNavigateToTab('inventory')}
              className="text-xs text-indigo-600 hover:text-indigo-805 font-bold flex items-center gap-0.5 cursor-pointer"
            >
              <span>Manage stock</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Checks whether low stock alert array contains records */}
          {lowStockItems.length === 0 ? (
            // Satisfactory stock status placeholder
            <div className="p-8 text-center bg-indigo-50/20 rounded-xl border border-dashed border-indigo-150 select-none">
              <CheckCircle2 className="h-8 w-8 text-emerald-505 mx-auto mb-2" />
              <p className="text-xs font-bold text-slate-700">Satisfactory Stock Status</p>
              <p className="text-[11px] text-slate-500 mt-1">All storage terminals are loaded within specified thresholds.</p>
            </div>
          ) : (
            // Map list of warning low material items
            <div className="space-y-3">
              {lowStockItems.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-50 hover:bg-slate-100 p-3.5 rounded-xl border border-slate-150 transition-colors">
                  <div className="text-xs text-left">
                    <p className="font-bold text-slate-900">{item.name}</p>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-1 text-[11px] text-slate-500">
                      <span className="font-mono bg-slate-200/80 px-1 py-0.1 rounded text-slate-650 font-semibold">{item.sku}</span>
                      <span>Level: <span className="text-red-600 font-bold">{item.quantity} {item.unit}</span></span>
                      <span>Threshold: <span className="font-semibold">{item.lowStockThreshold} {item.unit}</span></span>
                    </div>
                  </div>

                  {/* Restocks count (+50) rapid action trigger button */}
                  <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                    <button
                      onClick={() => onRestockItem(item.id, 50)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] px-3.5 py-1.5 rounded-lg font-bold shadow-2xs cursor-pointer transition-colors"
                    >
                      Restock (+50)
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Ledger outstanding collections panels */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
          <div className="flex justify-between items-center mb-4 border-b border-slate-50 pb-3">
            <div className="text-left">
              <h3 className="font-bold text-slate-805 text-sm flex items-center gap-2">
                {/* Calendar dues icon representation */}
                <Calendar className="h-4.5 w-4.5 text-indigo-505" />
                Awaiting Receivables Actions
              </h3>
              <p className="text-xs text-slate-400">Sub-ledger actions for outstanding balances</p>
            </div>
            {/* Link button navigates operator back to accounting ledger panel */}
            <button
              onClick={() => onNavigateToTab('accounting')}
              className="text-xs text-indigo-600 hover:text-indigo-805 font-bold flex items-center gap-0.5 cursor-pointer"
            >
              <span>Ledger panel</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Checks whether overdue invoice list has elements */}
          {invoices.filter((inv) => inv.status !== 'Paid').length === 0 ? (
            // Outstanding receivables cleared placeholder
            <div className="p-8 text-center bg-indigo-50/20 rounded-xl border border-dashed border-indigo-150 select-none">
              <CheckCircle2 className="h-8 w-8 text-emerald-505 mx-auto mb-2" />
              <p className="text-xs font-bold text-slate-705">Financial Ledger Synchronous</p>
              <p className="text-[11px] text-slate-500 mt-1">Outstanding receivables are cleared completely.</p>
            </div>
          ) : (
            // Map unpaid overdue bills and render rows
            <div className="space-y-3">
              {invoices
                .filter((inv) => inv.status !== 'Paid')
                .slice(0, 3)
                .map((inv) => (
                  <div key={inv.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-50 hover:bg-slate-100 p-3.5 rounded-xl border border-slate-150 transition-colors">
                    <div className="text-xs text-left">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{inv.clientName}</span>
                        {/* Dynamic colored badge reflecting status */}
                        <span className={`text-[10px] uppercase font-bold font-mono px-1.5 py-0.2 rounded-full border select-none ${
                          inv.status === 'Overdue'
                            ? 'bg-red-50 text-red-700 border-red-150'
                            : 'bg-amber-50 text-amber-700 border-amber-150'
                        }`}>
                          {inv.status}
                        </span>
                      </div>
                      <p className="text-[11px] mt-1 text-slate-550">
                        Invoice ID: <span className="font-mono text-slate-650 font-semibold">{inv.id}</span>
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5 font-sans">
                        Due: <span className="font-medium text-slate-700">{inv.dueDate}</span> | Amount: <span className="font-bold text-slate-805">${inv.amount.toLocaleString()}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto shrink-0 select-none">
                      {/* Operator security clearance role verification check */}
                      {role !== 'Employee' ? (
                        // Authorize clear bill action button
                        <button
                          onClick={() => onMarkPaid(inv.id)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] px-3.5 py-1.5 rounded-lg font-bold shadow-2xs transition-colors cursor-pointer"
                        >
                          Mark Paid
                        </button>
                      ) : (
                        // Block read-only users with indicators
                        <span className="text-[10px] text-slate-400 bg-slate-150 px-2 py-1 rounded font-mono font-medium border border-slate-200">
                          Write Restrict
                        </span>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
