// React and useState hooks are imported for local state variables management
import React, { useState } from 'react';
// Essential icons are loaded from lucide-react for the accounting design
import {
  DollarSign,
  TrendingUp,
  Clock,
  AlertTriangle,
  Search,
  Plus,
  Lock,
  Wallet,
  CheckCircle2,
  Calendar,
} from 'lucide-react';

// AccountingView component definition
export default function AccountingView({
  role,              // Dynamic privilege level role code
  invoices = [],     // Cached invoices list array
  onAddInvoice,      // Callback to generate a new invoice item
  onMarkInvoicePaid  // Callback to settle an invoice to Paid status
}) {
  // Search text lookups local state
  const [searchTerm, setSearchTerm] = useState('');
  // Dropdown terms status filter local state
  const [statusFilter, setStatusFilter] = useState('All');

  // New Client name form input state
  const [client, setClient] = useState('');
  // New Valuation amount form input state
  const [amount, setAmount] = useState('');
  // New Financial ledger category state
  const [category, setCategory] = useState('Hardware Systems');
  // New Settlement limit due date form input state
  const [dueDate, setDueDate] = useState('2026-07-20');

  // Computes cumulative sum values for all invoices
  const totalInvoiced = invoices.reduce((sum, i) => sum + i.amount, 0);
  // Computes cumulative cleared revenue sum
  const totalPaid = invoices.filter((i) => i.status === 'Paid').reduce((sum, i) => sum + i.amount, 0);
  // Computes pending receivables balance sums
  const totalPending = invoices.filter((i) => i.status === 'Pending').reduce((sum, i) => sum + i.amount, 0);
  // Computes overdue deficits sum values
  const totalOverdue = invoices.filter((i) => i.status === 'Overdue').reduce((sum, i) => sum + i.amount, 0);

  // Submit form handler for bill origination panel
  const handleSubmitInvoice = (e) => {
    // Prevents default page reloading behavior
    e.preventDefault();
    // Safety clearance guards block registrations if user is restricted Employee
    if (role === 'Employee') return;
    // Form verification checks
    if (!client.trim() || !amount) return;

    // Dispatches invoice registration parameters back to core App.jsx
    onAddInvoice({
      clientName: client,
      amount: parseFloat(amount),
      category: category,
      status: 'Pending',
      // Current date assigned as invoice issuing timestamp
      invoiceDate: new Date().toISOString().split('T')[0],
      dueDate: dueDate,
    });

    // Resets client and amount form fields back to blank
    setClient('');
    setAmount('');
  };

  // Computes filtered invoices matching search query text and dropdown terms status
  const filteredInvoices = invoices.filter((i) => {
    // String lookup matches client name or invoice alphanumeric ID
    const matchesSearch =
      i.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.id.toLowerCase().includes(searchTerm.toLowerCase());
    // Filter matches terms statuses
    const matchesStatus = statusFilter === 'All' || i.status === statusFilter;
    // Returns evaluation matches
    return matchesSearch && matchesStatus;
  });

  return (
    // Space-y wrapper spacing container
    <div className="space-y-6">
      
      {/* 4 TOP SUMMARY KPI METRIC BOXES Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1 Card: Gross invoiced pipeline */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Gross Pipeline Invoiced</p>
          <p className="text-xl font-extrabold text-slate-800 mt-1 font-mono">${totalInvoiced.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
          <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-500 font-sans">
            {/* Trending green up arrow icon visual */}
            <TrendingUp className="h-3 w-3 text-emerald-500" />
            <span>Cumulative invoice pipeline issued</span>
          </div>
        </div>

        {/* Metric 2 Card: Revenue received cleared */}
        <div className="bg-gradient-to-br from-emerald-50/50 to-emerald-100/10 border border-emerald-250 rounded-xl p-4 shadow-xs">
          <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Revenue Received (Cleared)</p>
          <p className="text-xl font-extrabold text-emerald-800 mt-1 font-mono">${totalPaid.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
          <div className="mt-2 flex items-center gap-1 text-[10px] text-emerald-600 font-semibold font-sans">
            {/* Checkcircle icon visual */}
            <CheckCircle2 className="h-3 w-3" />
            <span>Liquid cleared ledger balances</span>
          </div>
        </div>

        {/* Metric 3 Card: Pending Receivables */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
          <p className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">Pending Receivables</p>
          <p className="text-xl font-extrabold text-slate-800 mt-1 font-mono">${totalPending.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
          <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-500 font-sans">
            {/* Clock icon visual */}
            <Clock className="h-3 w-3 text-amber-500" />
            <span>Waiting core settlement limits</span>
          </div>
        </div>

        {/* Metric 4 Card: Overdue Deficits */}
        <div className="bg-red-50/30 border border-red-200 rounded-xl p-4 shadow-xs">
          <p className="text-[10px] font-bold text-red-700 uppercase tracking-wider">Overdue Deficits</p>
          <p className="text-xl font-extrabold text-red-700 mt-1 font-mono">${totalOverdue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
          <div className="mt-2 flex items-center gap-1 text-[10px] text-red-600 font-bold font-sans">
            {/* Alert caution icon visual */}
            <AlertTriangle className="h-3 w-3 text-red-500" />
            <span>Exceeded standard Net-30 grace</span>
          </div>
        </div>

      </div>

      {/* Main content grid splitting table left and bill forms right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: ACTIVE INVOICES DATA TABLE GRID */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs lg:col-span-2">
          
          {/* Header controls wrapping search bar and dropdown terms filter */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-150">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Corporate Client Invoices</h3>
              <p className="text-xs text-slate-400">Primary sub-ledger bills catalog</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Search bar lookups */}
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <Search className="h-3.5 w-3.5" />
                </span>
                <input
                  type="text"
                  placeholder="Lookup client or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8.5 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-600 w-full sm:w-44"
                />
              </div>

              {/* Terms statuses selectors dropdown */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-250 rounded-lg focus:outline-none cursor-pointer text-slate-700"
              >
                <option value="All">All statuses</option>
                <option value="Paid">Paid only</option>
                <option value="Pending">Pending only</option>
                <option value="Overdue">Overdue only</option>
              </select>
            </div>
          </div>

          {/* Invoices listings data table layout */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs divide-y divide-slate-100">
              <thead>
                <tr className="text-slate-450 uppercase font-bold tracking-wider font-sans text-[10px] bg-slate-50/50">
                  <th className="py-3 px-4 rounded-l-lg">ID / Client</th>
                  <th className="py-3 px-4">Financial Type</th>
                  <th className="py-3 px-4">Valuation (USD)</th>
                  <th className="py-3 px-4">Terms Status</th>
                  <th className="py-3 px-4 rounded-r-lg text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150">
                {/* Checks whether filtered list matches any invoice records */}
                {filteredInvoices.length === 0 ? (
                  // Empty state visual layout message fallback
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-400">
                      <div className="flex flex-col items-center justify-center space-y-2 py-4">
                        {/* Dollar visual icon */}
                        <DollarSign className="h-8 w-8 text-slate-300" />
                        <p className="font-semibold text-slate-500">No records found. Click 'Add New' to insert data</p>
                        <p className="text-[11px] text-slate-400">Create client invoices using the Bill Origination Panel to start tracking bills.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  // Loops through filtered billing list and renders row entries
                  filteredInvoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-805 font-sans">{inv.clientName}</div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">{inv.id}</div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-550">
                        {inv.category}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                        ${inv.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-col">
                          {/* Colored state pill badges matching statuses */}
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold w-max ${
                            inv.status === 'Paid'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-150'
                              : inv.status === 'Pending'
                              ? 'bg-amber-50 text-amber-700 border border-amber-100'
                              : 'bg-red-50 text-red-700 border border-red-150'
                          }`}>
                            {inv.status}
                          </span>
                          {/* Dynamic calendar remaining due limits info */}
                          <span className="text-[10px] text-slate-400 mt-0.8 flex items-center gap-0.5">
                            <Calendar className="h-2.5 w-2.5" />
                            Due: {inv.dueDate}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        {inv.status !== 'Paid' ? (
                          <>
                            {/* Blocks settlement action clearings for restricted roles */}
                            {role !== 'Employee' ? (
                              <button
                                onClick={() => onMarkInvoicePaid(inv.id)}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg shadow-2xs cursor-pointer transition-colors"
                              >
                                Clear Paid
                              </button>
                            ) : (
                              // Locked indicator badges
                              <span className="text-[10px] text-slate-400 bg-slate-100 px-2 py-1 rounded font-mono font-medium">
                                Locked
                              </span>
                            )}
                          </>
                        ) : (
                          // Checked settled visual confirm indicator
                          <span className="text-emerald-600 font-bold text-xs flex items-center justify-end gap-1 select-none">
                            <CheckCircle2 className="h-4.5 w-4.5" />
                            Settled
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT COLUMN: DIRECT BILL GENERATOR COMPONENT */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-col justify-between">
          
          {role === 'Employee' ? (
            // Locked screen alert card for restricted security clearances
            <div className="h-full flex flex-col justify-between">
              <div className="text-center p-6 bg-slate-50 rounded-xl border border-slate-200">
                {/* Lock icon visual */}
                <Lock className="h-10 w-10 text-slate-400 mx-auto mb-3 animate-pulse" />
                <h4 className="font-bold text-slate-700 text-sm">Privilege Lock Active</h4>
                <p className="text-xs text-slate-500 leading-relaxed mt-2 font-sans">
                  Invoice origination, debt modification, and receivable releases are locked under current employee operator profile level.
                </p>
                <div className="mt-4 p-3.5 bg-slate-100 rounded-lg text-left border border-slate-150 font-mono text-[10px] text-slate-500">
                  <p className="font-bold uppercase tracking-wider text-slate-655">SECURITY SCOPE LIMITS</p>
                  <p className="mt-1 pb-0.5">• Active Employee role: READ ONLY</p>
                  <p>• Required billing level: Manager, Admin</p>
                </div>
              </div>

              {/* Explanatory tips visual bar footer */}
              <div className="mt-6 p-4 border-t border-slate-100 text-xs text-slate-400">
                <p className="text-center font-semibold text-[11px] text-slate-500">
                  💡 Toggle active session role selector at Settings to adjust privileges.
                </p>
              </div>
            </div>
          ) : (
            // Form to generation of bills for authorized clearances
            <form onSubmit={handleSubmitInvoice} className="space-y-4 h-full flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-slate-805 text-sm flex items-center gap-2">
                    {/* Wallet icon visual */}
                    <Wallet className="h-4.5 w-4.5 text-indigo-650" />
                    Bill Origination Panel
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">Issue legal sub-ledger pending invoices</p>
                </div>

                {/* Client corporate name text input */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    CLIENT CORPORATE CLIENT
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Wayne Enterprises"
                    value={client}
                    onChange={(e) => setClient(e.target.value)}
                    className="w-full text-xs bg-slate-50 border border-slate-250 p-2.5 rounded-lg focus:outline-none"
                    required
                  />
                </div>

                {/* Bill valuation pricing USD input */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    PENDING VALUE (USD)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-semibold">$</span>
                    <input
                      type="number"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full text-xs bg-slate-50 border border-slate-250 pl-7 pr-3 py-2.5 rounded-lg focus:outline-none font-mono"
                      required
                    />
                  </div>
                </div>

                {/* Financial ledger catalog categories dropdown selection options */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    FINANCIAL CATEGORIZATION
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full text-xs bg-slate-50 border border-slate-250 p-2.5 rounded-lg cursor-pointer text-slate-700"
                  >
                    <option value="Hardware Systems">Hardware Systems</option>
                    <option value="Logistics Software">Logistics Software</option>
                    <option value="Biotech Automation">Biotech Automation</option>
                    <option value="Support Contract">Support Contract</option>
                    <option value="Defence Grid License">Defence Grid License</option>
                  </select>
                </div>

                {/* Term limit due date selector input */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    NET TERMS SETTLEMENT DUE DATE
                  </label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full text-xs bg-slate-50 border border-slate-250 p-2.5 rounded-lg focus:outline-none font-mono text-slate-700"
                    required
                  />
                </div>
              </div>

              {/* Submit ledger commit action button */}
              <div className="border-t border-slate-100 pt-4 mt-8">
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {/* Plus icon visual */}
                  <Plus className="h-4 w-4" />
                  <span>Commit Bill Ledger</span>
                </button>
              </div>
            </form>
          )}

        </div>

      </div>

    </div>
  );
}
