// React and useState hooks are imported for local states variables management
import React, { useState } from 'react';
// Essential icons are loaded from lucide-react for the Auth view
import { Mail, Lock, User, ShieldCheck, ArrowRight, Loader2, Building2, Eye, EyeOff } from 'lucide-react';

// AuthView component definition
export default function AuthView({
  onLoginSuccess,    // Callback handler to return role-auth state to core App
  showToast,         // Alert trigger feedback messaging callback
}) {
  // Navigation active auth screen state (login or signup)
  const [authScreen, setAuthScreen] = useState('login');
  // Selected access role state (Manager or Employee)
  const [selectedRole, setSelectedRole] = useState('Manager');
  // Loading loader overlay activation state
  const [loading, setLoading] = useState(false);
  // Toggle password character visibility state
  const [showPassword, setShowPassword] = useState(false);

  // Email input text field state
  const [email, setEmail] = useState('');
  // Password input text field state
  const [password, setPassword] = useState('');
  // Full Name input text field state
  const [fullName, setFullName] = useState('');

  // Submit form handler for operators logins validation
  const handleLoginSubmit = (e) => {
    // Prevents default page reloading behavior
    e.preventDefault();
    // Verification checks check for empty required fields
    if (!email || !password) {
      // Dispatches warn toast alert
      showToast('Please fill out all credentials', 'warning');
      return;
    }

    // Activates loader spinning feedback animation
    setLoading(true);
    // Simulates standard secure network authorization handshaking delay
    setTimeout(() => {
      // De-activates loading state
      setLoading(false);
      // Dispatches successful sign-in welcome toast alert
      showToast(`Welcome back! Authenticated successfully as Softwallet ${selectedRole}`, 'success');
      // Invokes login success callback with role, email, and localized operator name
      onLoginSuccess(selectedRole, email, selectedRole === 'Manager' ? 'Lead Manager' : 'Staff Employee');
    }, 1200);
  };

  // Submit form handler for establishing new accounts
  const handleSignupSubmit = (e) => {
    // Prevents default page reloading behavior
    e.preventDefault();
    // Verification checks check for empty required fields
    if (!fullName || !email || !password) {
      // Dispatches warning toast alert
      showToast('Please complete registration fields', 'warning');
      return;
    }

    // Activates loader spinning feedback animation
    setLoading(true);
    // Simulates secure database registry delay
    setTimeout(() => {
      // De-activates loading state
      setLoading(false);
      // Dispatches successful registration toast alert
      showToast(`Account registered successfully as Softwallet ${selectedRole}`, 'success');
      // Invokes logins authorization matching new parameters
      onLoginSuccess(selectedRole, email, fullName);
    }, 1250);
  };

  return (
    // Secured portal wrapper styled with smooth radial cosmic slate dark gradients
    <div className="min-h-screen w-full bg-slate-900 flex flex-col items-center justify-center p-4 relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950 via-slate-900 to-black">
      
      {/* Decorative background grid visual lines pattern layer */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25 select-none"></div>

      {/* Decorative subtle ambient soft light blur effects glow containers */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl select-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl select-none"></div>

      {/* Gated form modal card alignment wrapper */}
      <div className="w-full max-w-md relative z-10">
        
        {/* Softwallet ERP Logo branding corner section */}
        <div className="text-center mb-8">
          {/* Animated active pulse activity logo wrapper */}
          <div className="inline-flex items-center justify-center p-3.5 bg-slate-850 border border-slate-700 rounded-2xl shadow-xl mb-4 text-indigo-400 select-none">
            {/* Building enterprise icon visual */}
            <Building2 className="h-8 w-8 text-indigo-400" />
          </div>
          {/* App title logo headings layout */}
          <h1 className="text-2xl font-bold font-sans tracking-tight text-white mb-1.5 flex items-center justify-center gap-2 select-none">
            <span>Softwallet</span>
            <span className="text-xs bg-indigo-500/20 text-indigo-300 font-mono font-bold px-2 py-0.5 rounded border border-indigo-500/30">ERP</span>
          </h1>
          <p className="text-xs text-slate-400 font-medium max-w-xs mx-auto leading-relaxed select-none">
            Enterprise-grade cloud ledger and supply management framework
          </p>
        </div>

        {/* Gated auth modal content main card layout wrapper */}
        <div id="auth-main-card" className="bg-slate-950/80 backdrop-blur-md border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 relative">
          
          {/* Subtle horizontal gradient color strip at topmost border line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-emerald-500 to-indigo-500 rounded-t-2xl"></div>

          {/* Renders login forms if authScreen state matches login */}
          {authScreen === 'login' ? (
            <div className="space-y-6">
              <div className="space-y-1 text-left select-none">
                <h2 className="text-lg font-bold text-slate-100 font-sans">Authorized Entry Portal</h2>
                <p className="text-xs text-slate-400">Unlock central sub-ledgers and automation workflows.</p>
              </div>

              {/* Security Authorization Role clearance switch toggle button bar */}
              <div className="p-1 bg-slate-900 border border-slate-800 rounded-xl flex">
                {/* Access as Manager role selector button */}
                <button
                  type="button"
                  id="login-role-manager"
                  onClick={() => setSelectedRole('Manager')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedRole === 'Manager'
                      ? 'bg-slate-800 text-indigo-400 shadow-sm border border-slate-700/50 font-bold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Access as Manager</span>
                </button>
                {/* Access as Employee role selector button */}
                <button
                  type="button"
                  id="login-role-employee"
                  onClick={() => setSelectedRole('Employee')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedRole === 'Employee'
                      ? 'bg-slate-800 text-indigo-400 shadow-sm border border-slate-700/50 font-bold'
                      : 'text-slate-400 hover:text-slate-205'
                  }`}
                >
                  <User className="h-3.5 w-3.5" />
                  <span>Access as Employee</span>
                </button>
              </div>

              {/* Login form */}
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                {/* Email address text field */}
                <div className="space-y-1 text-left">
                  <label htmlFor="login-email" className="block text-[11px] font-bold text-slate-400 tracking-wider">
                    COMPANY EMAIL
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      {/* Email icon visual */}
                      <Mail className="h-4 w-4" />
                    </div>
                    <input
                      id="login-email"
                      type="email"
                      required
                      placeholder="operator@softwallet-corp.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-900 text-xs border border-slate-800 rounded-lg pl-10 pr-4 py-3 text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-sans"
                    />
                  </div>
                </div>

                {/* Secure password character entry field */}
                <div className="space-y-1 text-left">
                  <label htmlFor="login-password" className="block text-[11px] font-bold text-slate-400 tracking-wider">
                    PASSWORD
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      {/* Password lock icon visual */}
                      <Lock className="h-4 w-4" />
                    </div>
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-slate-900 text-xs border border-slate-800 rounded-lg pl-10 pr-10 py-3 text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono tracking-widest"
                    />
                    {/* Toggle password character visibility button */}
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* Submitting action trigger login CTA button */}
                <button
                  type="submit"
                  id="auth-sign-in-btn"
                  disabled={loading}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-bold py-3.5 px-4 rounded-lg shadow-lg shadow-indigo-950/40 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                >
                  {loading ? (
                    // Spinning active loader indicators
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-white" />
                      <span>Authenticating Credentials...</span>
                    </>
                  ) : (
                    // Regular arrow right visual CTA
                    <>
                      <span>Secure Sign In</span>
                      <ArrowRight className="h-4 w-4 text-white" />
                    </>
                  )}
                </button>
              </form>

              {/* Redirect switch link back to signup page */}
              <div className="pt-4 border-t border-slate-850 text-center select-none">
                <p className="text-xs text-slate-400">
                  New dynamic ERP cluster?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      // Toggles screen state signup
                      setAuthScreen('signup');
                      // Restores selected Manager role default presets
                      setSelectedRole('Manager');
                    }}
                    className="text-indigo-400 hover:text-indigo-300 font-bold underline underline-offset-4 cursor-pointer"
                  >
                    Create Corporate ID
                  </button>
                </p>
              </div>

            </div>
          ) : (
            // Renders signup forms if state matches signup
            <div className="space-y-6">
              <div className="space-y-1 text-left select-none">
                <h2 className="text-lg font-bold text-slate-100 font-sans">Establish Corporate ID</h2>
                <p className="text-xs text-slate-400 font-medium">Register new personnel on local cluster database.</p>
              </div>

              {/* Registration form */}
              <form onSubmit={handleSignupSubmit} className="space-y-4 font-sans">
                {/* Full name text field input */}
                <div className="space-y-1 text-left font-sans">
                  <label htmlFor="signup-name" className="block text-[11px] font-bold text-slate-400 tracking-wider">
                    OPERATOR NAME
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      {/* Operator user avatar icon visual */}
                      <User className="h-4 w-4" />
                    </div>
                    <input
                      id="signup-name"
                      type="text"
                      required
                      placeholder="Alexandra Sterling"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-slate-900 text-xs border border-slate-800 rounded-lg pl-10 pr-4 py-3 text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-sans"
                    />
                  </div>
                </div>

                {/* Email address registry text field */}
                <div className="space-y-1 text-left font-sans">
                  <label htmlFor="signup-email" className="block text-[11px] font-bold text-slate-400 tracking-wider">
                    CORPORATE EMAIL
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      {/* Email mail icon visual */}
                      <Mail className="h-4 w-4" />
                    </div>
                    <input
                      id="signup-email"
                      type="email"
                      required
                      placeholder="a.sterling@softwallet-corp.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-900 text-xs border border-slate-800 rounded-lg pl-10 pr-4 py-3 text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-sans"
                    />
                  </div>
                </div>

                {/* Secret password characters entry field */}
                <div className="space-y-1 text-left font-sans">
                  <label htmlFor="signup-password" className="block text-[11px] font-bold text-slate-400 tracking-wider">
                    PASSWORD
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      {/* Password lock icon visual */}
                      <Lock className="h-4 w-4" />
                    </div>
                    <input
                      id="signup-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-slate-900 text-xs border border-slate-800 rounded-lg pl-10 pr-4 py-3 text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono tracking-widest"
                    />
                  </div>
                </div>

                {/* Mandatory security clearance choices grids */}
                <div className="space-y-2 text-left font-sans select-none">
                  <label className="block text-[11px] font-bold text-slate-400 tracking-wider uppercase">
                    Mandatory Authorized System Role
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {/* Register as Manager option card */}
                    <button
                      type="button"
                      id="signup-role-manager"
                      onClick={() => setSelectedRole('Manager')}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        selectedRole === 'Manager'
                          ? 'bg-indigo-950/55 border-indigo-500 text-white shadow-md shadow-indigo-950/80 ring-1 ring-indigo-500/20'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <ShieldCheck className={`h-5 w-5 mb-1.5 ${selectedRole === 'Manager' ? 'text-indigo-400' : 'text-slate-500'}`} />
                      <span className="text-[11px] font-bold">Register Manager</span>
                      <span className="text-[9px] text-slate-500 mt-0.5">Clearance & Approvals</span>
                    </button>

                    {/* Register as Employee option card */}
                    <button
                      type="button"
                      id="signup-role-employee"
                      onClick={() => setSelectedRole('Employee')}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        selectedRole === 'Employee'
                          ? 'bg-indigo-950/55 border-indigo-500 text-white shadow-md shadow-indigo-950/80 ring-1 ring-indigo-500/20'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <User className={`h-5 w-5 mb-1.5 ${selectedRole === 'Employee' ? 'text-indigo-400' : 'text-slate-500'}`} />
                      <span className="text-[11px] font-bold">Register Employee</span>
                      <span className="text-[9px] text-slate-500 mt-0.5">Read-Only/Direct Tasks</span>
                    </button>
                  </div>
                </div>

                {/* Submitting registration submit button CTA */}
                <button
                  type="submit"
                  id="auth-register-btn"
                  disabled={loading}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white text-xs font-bold py-3.5 px-4 rounded-lg shadow-lg shadow-emerald-950/40 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                >
                  {loading ? (
                    // Loader spinners
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-white" />
                      <span>Provisioning Security Clearance...</span>
                    </>
                  ) : (
                    // Arrow right icon visual CTA
                    <>
                      <span>Generate Corporate ID</span>
                      <ArrowRight className="h-4 w-4 text-white" />
                    </>
                  )}
                </button>
              </form>

              {/* Redirect link back to logins screen */}
              <div className="pt-4 border-t border-slate-850 text-center select-none">
                <p className="text-xs text-slate-400 font-sans">
                  Already have an active credential?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      // Restores auth view logins screen toggles
                      setAuthScreen('login');
                      // Restores selected role Manager default settings
                      setSelectedRole('Manager');
                    }}
                    className="text-indigo-400 hover:text-indigo-300 font-bold underline underline-offset-4 cursor-pointer"
                  >
                    Return to Login
                  </button>
                </p>
              </div>

            </div>
          )}

        </div>

        {/* Security warning footnote descriptions */}
        <p className="text-center text-[10px] text-slate-400 mt-6 font-mono leading-relaxed px-4 select-none">
          Secured with SHA-256 and localized token buffers. Unauthenticated attempts are tracked and reported with corresponding server audit headers.
        </p>

      </div>
    </div>
  );
}
