// React and useState hooks are imported for local form inputs states
import React, { useState } from 'react';
// Import lucide-react icons pack for directory table designs
import {
  Users,
  Search,
  Plus,
  ShieldCheck,
  ShieldAlert,
  UserCheck,
  UserX,
  Mail,
  AlertOctagon,
} from 'lucide-react';

// UserManagementView component definition
export default function UserManagementView({
  role,             // Dynamic operator privilege level
  users = [],       // Cached operators listings array
  onAddUser,        // Callback to register a new operator profile
  onToggleUserStatus // Callback to lock or active operators accounts
}) {
  // Search input query local state
  const [searchTerm, setSearchTerm] = useState('');
  // Dropdown categorisation role filter local state
  const [roleFilter, setRoleFilter] = useState('All');

  // New Operator name input state
  const [newUserName, setNewUserName] = useState('');
  // New Operator email input state
  const [newUserEmail, setNewUserEmail] = useState('');
  // New Operator password input state
  const [newUserPassword, setNewUserPassword] = useState('');
  // New Operator clearance role input state
  const [newUserRole, setNewUserRole] = useState('Employee');

  // Submit trigger handler for operator registration form
  const handleRegisterUser = (e) => {
    // Prevents default webpage reload behavior
    e.preventDefault();
    
    // Safety check blocks registrations if active session role is restricted Employee
    if (role === 'Employee') return; 
    
    // Form validation verifies required inputs are not empty
    if (!newUserName.trim() || !newUserEmail.trim()) return;

    // Dispatches new user parameters back to core orchestrator App.jsx
    onAddUser({
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      status: 'Active',
    });

    // Flushes form input states back to default blank states
    setNewUserName('');
    setNewUserEmail('');
    setNewUserPassword('');
    setNewUserRole('Employee');
  };

  // Computes filtered operators list matching search text query and dropdown filters
  const filteredUsers = users.filter((u) => {
    // String matching filters name or email keys
    const matchesSearch =
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase());
    // Dropdown filters match role values
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    // Returns evaluation result
    return matchesSearch && matchesRole;
  });

  return (
    // Main grid container splitting layout into table left and form right
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* COLUMN 1 & 2: STAFF LISTING DATA TABLE (LEFT) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs lg:col-span-2">
        {/* Directory header controls wrapping search bar and dropdown filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-150">
          <div>
            <h3 className="font-bold text-slate-800 text-sm">Staff Directory Logs</h3>
            <p className="text-xs text-slate-400">Total verified operators in active session node</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-2">
            {/* Search bar lookup input */}
            <div className="relative">
              {/* Search magnifying glass visual */}
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <Search className="h-3.5 w-3.5" />
              </span>
              {/* Search text query field */}
              <input
                type="text"
                placeholder="Lookup name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8.5 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-600 w-full sm:w-48"
              />
            </div>

            {/* Privilege role category filters selector */}
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-250 rounded-lg focus:outline-none cursor-pointer text-slate-700"
            >
              <option value="All">All Roles</option>
              <option value="Admin">Admin Only</option>
              <option value="Manager">Manager Only</option>
              <option value="Employee">Employee Only</option>
            </select>
          </div>
        </div>

        {/* Directory details data table wrapper */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs divide-y divide-slate-100">
            <thead>
              {/* Row headers metadata listings */}
              <tr className="text-slate-450 uppercase font-bold tracking-wider font-sans text-[10px] bg-slate-50/50">
                <th className="py-3 px-4 rounded-l-lg">ID / Name</th>
                <th className="py-3 px-4">Contact Link</th>
                <th className="py-3 px-4">Workspace Security</th>
                <th className="py-3 px-4">Activity Status</th>
                <th className="py-3 px-4 rounded-r-lg text-right">Administrative</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150">
              {/* Evaluates whether filtered lists contain records */}
              {filteredUsers.length === 0 ? (
                // Falls back to blank records visual status indicator
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center space-y-2 py-4">
                      {/* Empty directory users icon visual */}
                      <Users className="h-8 w-8 text-slate-300" />
                      <p className="font-semibold text-slate-500">No records found. Please add a new entry</p>
                      <p className="text-[11px] text-slate-400">This directory is currently raw. Fill the registration form to start adding staff records.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                // Loops through filtered users list and renders table row entries
                filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3.5 px-4">
                      {/* User full name string display */}
                      <div className="font-bold text-slate-850 font-sans">{u.name}</div>
                      {/* Alphanumeric ID track value display */}
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">{u.id}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-550">
                      <div className="flex items-center gap-1">
                        {/* Email letter icon visual */}
                        <Mail className="h-3 w-3 text-slate-400 shrink-0" />
                        <span className="truncate">{u.email}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      {/* Dynamic badge styled with respect to role clearance */}
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                        u.role === 'Admin'
                          ? 'bg-indigo-50 text-indigo-700 border border-indigo-150'
                          : u.role === 'Manager'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-150'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}>
                        {u.role ? u.role.toUpperCase() : 'EMPLOYEE'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {/* Activity status indicators green (Active) or red (Suspended) */}
                      <div className="flex flex-col">
                        <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${u.status === 'Active' ? 'text-emerald-600' : 'text-red-540'}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${u.status === 'Active' ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                          {u.status}
                        </span>
                        {/* Last action track descriptions */}
                        <span className="text-[10.5px] text-slate-400 mt-0.5">{u.lastActive}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {/* Blocks administrative lock modifications for restricted roles */}
                      {role === 'Employee' ? (
                        <span className="text-[10px] text-slate-400 italic font-mono select-none">Protected</span>
                      ) : (
                        // Administrative lock switch trigger button
                        <button
                          onClick={() => onToggleUserStatus(u.id)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10.5px] font-bold cursor-pointer transition-colors border ${
                            u.status === 'Active'
                              ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                          }`}
                        >
                          {/* Modifies text and icons dynamically matching status */}
                          {u.status === 'Active' ? (
                            <>
                              <UserX className="h-3 w-3" />
                              <span>Suspend</span>
                            </>
                          ) : (
                            <>
                              <UserCheck className="h-3 w-3" />
                              <span>Activate</span>
                            </>
                          )}
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* COLUMN 3: OPERATOR REGISTRATION FORM (RIGHT) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-col justify-between">
        
        {/* Renders view restrictions warning card if logged-in role is restricted Employee */}
        {role === 'Employee' ? (
          <div className="h-full flex flex-col justify-between">
            <div className="text-center p-6 bg-amber-50 rounded-xl border border-amber-200/80">
              {/* Caution octagon icon visual */}
              <AlertOctagon className="h-10 w-10 text-amber-500 mx-auto mb-3" />
              <h4 className="font-bold text-amber-900 text-sm">Restricted Operator Node</h4>
              <p className="text-xs text-amber-700 leading-relaxed mt-2 font-sans">
                User creation is prohibited for <strong>Employee</strong> security profiles. Standard credential clearance required.
              </p>
              
              <div className="mt-4 p-3 bg-white/70 rounded-lg text-left border border-amber-150">
                <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-amber-800">
                  Required privilege
                </span>
                <p className="text-[11px] text-slate-700 mt-1 font-medium">
                  • System registration: Manager or Administrator clearance scope.
                </p>
              </div>
            </div>

            {/* Explanatory tips visual bar */}
            <div className="mt-4 p-4 border-t border-slate-100 text-xs text-slate-400">
              <p className="text-center font-semibold text-[11px] text-slate-500">
                💡 Tip: Use the dynamic credential selector at Settings screen to adjust privileges roles.
              </p>
            </div>
          </div>
        ) : (
          // Renders staff registration form for authorized personnel
          <form onSubmit={handleRegisterUser} className="space-y-4 h-full flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                  {/* Users visual icon */}
                  <Users className="h-4.5 w-4.5 text-indigo-650" />
                  Operator Provisioning Panel
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Register new staff user under custom roles</p>
              </div>

              {/* Operator full name text input */}
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  FULL NAME
                </label>
                <input
                  type="text"
                  placeholder="e.g. Douglas Quaid"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-250 p-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-600"
                  required
                />
              </div>

              {/* Operator workspace email input */}
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  WORKSPACE CORPNET EMAIL
                </label>
                <input
                  type="email"
                  placeholder="e.g. d.quaid@softwallet.corp"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-250 p-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-600 font-mono"
                  required
                />
              </div>

              {/* Operator password input */}
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  PASSWORD
                </label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={newUserPassword}
                  onChange={(e) => setNewUserPassword(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-250 p-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-600 font-mono"
                  required
                />
              </div>

              {/* Clearance role dropdown selection options */}
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  ERP MODULE CLEARANCE ROLE
                </label>
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-250 p-2.5 rounded-lg cursor-pointer text-slate-700"
                >
                  <option value="Employee">Employee (Restricted Mode)</option>
                  <option value="Manager">Manager (Billing/Restock)</option>
                  <option value="Admin">Admin (Full Permissions)</option>
                </select>
              </div>
            </div>

            {/* Registration submit action trigger CTA button */}
            <div className="border-t border-slate-100 pt-4 mt-8">
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {/* Plus add visual icon */}
                <Plus className="h-4 w-4" />
                <span>Register Operator</span>
              </button>
            </div>
          </form>
        )}

      </div>

    </div>
  );
}
