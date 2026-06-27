// React package and standard hooks are imported here for UI state management
import React, { useState, useEffect, useCallback } from 'react';
// Empty starting lists are imported from mockData.js for fallback local states
import {
  initialUsers,
  initialInvoices,
  initialInventory,
  initialWorkflows,
  initialNotifications,
} from './mockData';

// Left Sidebar panel component import
import Sidebar from './components/Sidebar';
// Top Navbar bar component import
import Navbar from './components/Navbar';
// Main Dashboard and metrics display component import
import DashboardView from './components/DashboardView';
// User and Operators registration management module component import
import UserManagementView from './components/UserManagementView';
// Ledger transactions and invoices component import
import AccountingView from './components/AccountingView';
// Physical products tracking catalog component import
import InventoryView from './components/InventoryView';
// Background workers automations component import
import AutomationView from './components/AutomationView';
// License renewals and settings configurations component import
import SettingsView from './components/SettingsView';
// Pre-login gated access screen portal component import
import AuthView from './components/AuthView';

// Verification icons are imported from lucide-react
import { Check, AlertCircle, Info } from 'lucide-react';

// Main App functional component declaration
export default function App() {
  // Authentication validation hook based on LocalStorage state check
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    // Reads token from browser local storage key
    return localStorage.getItem('sof_erp_auth') === 'true';
  });

  // Logged-in operators detailed profile storage state
  const [currentUser, setCurrentUser] = useState(() => {
    // Reads JSON string details from local storage key
    const data = localStorage.getItem('sof_erp_user_details');
    // Unpacks details safely into state or falls back to null
    return data ? JSON.parse(data) : null;
  });

  // Current selected active navigation view state tab routing indicator
  const [currentTab, setCurrentTab] = useState(() => {
    // Returns active tab string or falls back to default dashboard page
    return localStorage.getItem('sof_erp_tab') || 'dashboard';
  });

  // Privilege access level selector role: Admin, Manager, Employee
  const [role, setRole] = useState(() => {
    // Returns current assigned privilege role or falls back to Admin
    return localStorage.getItem('sof_erp_role') || 'Admin';
  });

  // Left side panel expansion state toggle tracker state
  const [sidebarExpanded, setSidebarExpanded] = useState(() => {
    // Returns last saved boolean state parameter from browser storage
    const saved = localStorage.getItem('sof_erp_sidebar');
    // Evaluates flag default to true
    return saved !== 'false';
  });

  // Application corporate branding name label configuration parameter state
  const [appName, setAppName] = useState(() => {
    // Returns customized name from storage or defaults to Softwallet ERP
    return localStorage.getItem('sof_erp_name') || 'Softwallet ERP';
  });

  // Licensing validity countdown trial threshold counter state tracker
  const [licenseDays, setLicenseDays] = useState(() => {
    // Returns numeric days left from local cache values
    const saved = localStorage.getItem('sof_erp_days');
    // Parsed base 10 value defaulting to 245
    return saved ? parseInt(saved, 10) : 245;
  });

  // Cloud database dynamic status connection indicator lights state
  const [isMongoConnected, setIsMongoConnected] = useState(false);

  // System users and operators directory listings cache lists array
  const [users, setUsers] = useState(() => {
    // Returns user profile list from storage cache check
    const saved = localStorage.getItem('sof_erp_users_list');
    // Evaluates data validity or returns empty initial arrays
    return saved && saved !== '[]' ? JSON.parse(saved) : [...initialUsers];
  });

  // Financial invoices receivables transactions ledger cache lists array
  const [invoices, setInvoices] = useState(() => {
    // Returns invoice history list from storage cache check
    const saved = localStorage.getItem('sof_erp_invoices_list');
    // Evaluates data validity or returns empty initial arrays
    return saved && saved !== '[]' ? JSON.parse(saved) : [...initialInvoices];
  });

  // Physical material SKUs warehouse catalog items listings array
  const [inventory, setInventory] = useState(() => {
    // Returns inventory history list from storage cache check
    const saved = localStorage.getItem('sof_erp_inventory_list');
    // Evaluates data validity or returns empty initial arrays
    return saved && saved !== '[]' ? JSON.parse(saved) : [...initialInventory];
  });

  // Background automation worker trigger rules configuration arrays
  const [workflows, setWorkflows] = useState(() => {
    // Returns workflows listings from storage cache check
    const saved = localStorage.getItem('sof_erp_workflows_list');
    // Evaluates data validity or returns empty initial arrays
    return saved && saved !== '[]' ? JSON.parse(saved) : [...initialWorkflows];
  });

  // Unread news alerts and system warnings templates arrays
  const [notifications, setNotifications] = useState(() => {
    // Returns alert logs from storage cache check
    const saved = localStorage.getItem('sof_erp_notifications_list');
    // Evaluates data validity or returns empty initial arrays
    return saved && saved !== '[]' ? JSON.parse(saved) : [...initialNotifications];
  });

  // Live system logs tracing kernel process activities lists
  const [executionLogs, setExecutionLogs] = useState([
    'ERP core system kernel initialized successfully.',
    'Establishing secure database connection checking protocol...',
    'Initial fallback: LocalStorage caching system loaded at client terminal.',
  ]);

  // Floating toast message stack alerts listings array
  const [toasts, setToasts] = useState([]);

  // Toast dynamic notification creator callback helper function
  const showToast = useCallback((message, type = 'success') => {
    // Unique ID assignment for custom alert identification
    const id = `toast-${Date.now()}`;
    // Appends newly dispatched alert item safely to current stack
    setToasts((prev) => [...prev, { id, message, type }]);
    // Triggers auto-clear schedule to dismiss toast message
    setTimeout(() => {
      // Filters out target alert after duration completes
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  // System event log dispatcher wrapper callback function
  const addLog = useCallback((pattern) => {
    // Generates human-readable current time formatted string
    const timestamp = new Date().toLocaleTimeString();
    // Appends timestamp to the raw description log string
    const logLine = `[${timestamp}] ${pattern}`;
    // Prepends newly created log line into core execution stack state
    setExecutionLogs((prev) => [logLine, ...prev]);
  }, []);

  // Real-time Database connection handshaking status verification routine
  const checkDatabaseEngineStatus = async () => {
    try {
      // Connects to check-state server route
      const res = await fetch('/api/db-status');
      // Decodes status metadata response
      const data = await res.json();
      
      // Evaluates whether MongoDB cloud connection is successfully active
      if (data && data.mongoConnected) {
        // Sets state connection indicator true
        setIsMongoConnected(true);
        // Dispatch alert log to trace logs screen
        addLog('DATABASE: MongoDB Cloud Engine is Online & Connected.');

        // Extract localized edits waiting for cloud consolidation sync
        const localUsers = JSON.parse(localStorage.getItem('sof_erp_users_list') || '[]');
        // Receivables invoices offline list
        const localInvoices = JSON.parse(localStorage.getItem('sof_erp_invoices_list') || '[]');
        // Warehouse material tracking list
        const localInventory = JSON.parse(localStorage.getItem('sof_erp_inventory_list') || '[]');
        // Background automation rules offline list
        const localWorkflows = JSON.parse(localStorage.getItem('sof_erp_workflows_list') || '[]');

        // Evaluates whether any unsynced offline transactions require merging
        if (
          localUsers.length > 0 ||
          localInvoices.length > 0 ||
          localInventory.length > 0 ||
          localWorkflows.length > 0
        ) {
          // Traces reconciliation start event on log console
          addLog('SYNC: Initiating bulk-import validation. Merging cached edits to cloud...');
          // Posts entire offline datasets to merge sync backend api route
          const syncRes = await fetch('/api/sync', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              users: localUsers,
              invoices: localInvoices,
              inventory: localInventory,
              workflows: localWorkflows,
            }),
          });
          // Unpacks backend sync response
          const syncData = await syncRes.json();
          // Validates sync success execution
          if (syncData.success) {
            // Dispatches confirm log line on audit board
            addLog('SYNC_SUCCESS: Cache successfully merged. Flushing local storage cache trackers.');
            // Flushes localized tracking variables back to blank states
            localStorage.setItem('sof_erp_users_list', '[]');
            // Resets invoice caches
            localStorage.setItem('sof_erp_invoices_list', '[]');
            // Resets inventory material caches
            localStorage.setItem('sof_erp_inventory_list', '[]');
            // Resets automation rules caches
            localStorage.setItem('sof_erp_workflows_list', '[]');
          }
        }

        // Fetches active collections directly from central MongoDB online schemas
        const [uResponse, iResponse, invResponse, wfResponse, logResponse] = await Promise.all([
          fetch('/api/users').then((r) => r.json()),
          fetch('/api/invoices').then((r) => r.json()),
          fetch('/api/inventory').then((r) => r.json()),
          fetch('/api/workflows').then((r) => r.json()),
          fetch('/api/logs').then((r) => r.json()),
        ]);

        // Safely updates online user list to local react state
        if (uResponse.success) setUsers(uResponse.data);
        // Safely updates online invoice details to local react state
        if (iResponse.success) setInvoices(iResponse.data);
        // Safely updates online inventory details to local react state
        if (invResponse.success) setInventory(invResponse.data);
        // Safely updates online background daemon workers to react state
        if (wfResponse.success) setWorkflows(wfResponse.data);
        // Safely updates central database activity trace logs
        if (logResponse.success && logResponse.data.length > 0) {
          // Loads existing database logs to trace console
          setExecutionLogs(logResponse.data);
        } else {
          // Handshake indicator log
          addLog('DATABASE_READ: Empty cloud logs. Handshaking operator sessions.');
        }
      } else {
        // Sets state indicator off for offline database state
        setIsMongoConnected(false);
        // Traces backup state warning message on log terminal
        addLog('DATABASE: Fallback Active. MONGODB is offline. Running in single client LocalStorage cache Mode.');
      }
    } catch (err) {
      // Disconnection fallback indicator configuration
      setIsMongoConnected(false);
      // Logs network unresponsiveness warning on trace screen
      addLog('DATABASE_WARN: API server unreachable. Running local in-memory sandbox session.');
    }
  };

  // Triggers active database handshakes upon successful login state validations
  useEffect(() => {
    // Checks if operator is logged in
    if (isAuthenticated) {
      // Executes connections verification check sequence
      checkDatabaseEngineStatus();
    }
  }, [isAuthenticated]);

  // Synchronizes system parameters state back to LocalStorage variables
  useEffect(() => {
    // Sets session validation token
    localStorage.setItem('sof_erp_auth', String(isAuthenticated));
    // Sets active operators JSON card details
    localStorage.setItem('sof_erp_user_details', currentUser ? JSON.stringify(currentUser) : '');
    // Caches active view selector tab location
    localStorage.setItem('sof_erp_tab', currentTab);
    // Caches operator clearance tier
    localStorage.setItem('sof_erp_role', role);
    // Caches sidebar expansion state
    localStorage.setItem('sof_erp_sidebar', String(sidebarExpanded));
    // Caches customized brand name
    localStorage.setItem('sof_erp_name', appName);
    // Caches validation license remaining days
    localStorage.setItem('sof_erp_days', String(licenseDays));

    // Save lists locally only if mongodb database connection is inactive
    if (!isMongoConnected) {
      // Syncs current users records array to LocalStorage keys
      localStorage.setItem('sof_erp_users_list', JSON.stringify(users));
      // Syncs current invoice billing records to LocalStorage keys
      localStorage.setItem('sof_erp_invoices_list', JSON.stringify(invoices));
      // Syncs current stocking material records to LocalStorage keys
      localStorage.setItem('sof_erp_inventory_list', JSON.stringify(inventory));
      // Syncs current automation rules configurations to LocalStorage keys
      localStorage.setItem('sof_erp_workflows_list', JSON.stringify(workflows));
    }
    // Caches current unread system notifications templates lists
    localStorage.setItem('sof_erp_notifications_list', JSON.stringify(notifications));
  }, [
    isAuthenticated,
    currentUser,
    currentTab,
    role,
    sidebarExpanded,
    appName,
    licenseDays,
    users,
    invoices,
    inventory,
    workflows,
    notifications,
    isMongoConnected,
  ]);

  // === STAGE 5: DATA WRITE TRANSACTION WRAPPERS ===

  // 1. ADD NEW STAFF OPERATOR
  const handleAddUser = useCallback(
    async (newUser) => {
      // Generates secure user profile registry parameters
      const userRecord = {
        ...newUser,
        id: `USR-${Math.floor(100 + Math.random() * 900)}`,
        lastActive: 'Registry Created',
      };

      // Validates database connection state is active
      if (isMongoConnected) {
        try {
          // Posts operator registration record to database API
          const res = await fetch('/api/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userRecord),
          });
          // Decodes save response
          const result = await res.json();
          // Success validations check
          if (result.success) {
            // Prepends newly registered profile globally in online state lists
            setUsers((prev) => [result.data, ...prev]);
            // Dispatches successful toast notification
            showToast(`User Added to MongoDB Atlas Cluster: ${newUser.name}`, 'success');
            // Writes audit log line
            addLog(`ADMIN_SERVICE: Added operator register "${newUser.name}" globally.`);
            return;
          }
        } catch (err) {
          // Local fallback backup notification
          addLog('SYS_ERR: Mongoose insert failed. Saving backup to LocalStorage cache ledger...');
        }
      }

      // Offline LocalStorage state backup push sequence
      setUsers((prev) => [userRecord, ...prev]);
      // Shows local registered confirm toast message
      showToast(`User registered: ${newUser.name} (Local Storage Only)`, 'success');
      // Logs local state transaction trace
      addLog(`LOCAL_PERSIST: Operator registry entry cached: ${newUser.name}`);
    },
    [isMongoConnected, showToast, addLog]
  );

  // 2. TOGGLE OPERATOR ACCESS CLEARANCE
  const handleToggleUserStatus = useCallback(
    async (id) => {
      // Validates database connection state is active
      if (isMongoConnected) {
        try {
          // Triggers status toggle request on backend route
          const res = await fetch(`/api/users/toggle-lock/${id}`, {
            method: 'POST',
          });
          // Decodes save response
          const result = await res.json();
          // Success validation checks
          if (result.success) {
            // Modifies status value inside active state arrays
            setUsers((prev) =>
              prev.map((u) => (u.id === id ? result.data : u))
            );
            // Swings updated status confirmation toast alert
            showToast(`Clearance switched: ${result.data.name}`, 'info');
            // Writes audit logs details
            addLog(`ADMIN_SERVICE: Switched lock active clearance of ${result.data.name} on DBMS node.`);
            return;
          }
        } catch (err) {
          // Logs fallback timed out alerts
          addLog('SYS_ERR: Connection timed out. Swapping status values locally...');
        }
      }

      // LocalState localized fallback processing toggle
      setUsers((prev) =>
        prev.map((u) => {
          if (u.id === id) {
            // Toggles between active or suspended statuses
            const nextStatus = u.status === 'Active' ? 'Suspended' : 'Active';
            // Swings local update warning toast
            showToast(`Clearance status updated locally: ${u.name}`, 'info');
            // Registers log audits
            addLog(`LOCAL_PERSIST: Clearance adjusted for operator "${u.name}" to ${nextStatus}.`);
            return { ...u, status: nextStatus };
          }
          return u;
        })
      );
    },
    [isMongoConnected, showToast, addLog]
  );

  // 3. GENERATE FINANCIAL INVOICES
  const handleAddInvoice = useCallback(
    async (newInv) => {
      // Configures bill reference identification format values
      const invoiceRecord = {
        ...newInv,
        id: `INV-2026-${Math.floor(100 + Math.random() * 900)}`,
        status: newInv.status || 'Pending',
      };

      // Validates database connection state is active
      if (isMongoConnected) {
        try {
          // Posts bill registration record to backend accounting API
          const res = await fetch('/api/invoices', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(invoiceRecord),
          });
          // Decodes transaction save response
          const result = await res.json();
          // Success validations check
          if (result.success) {
            // Prepends newly registered invoice in active state arrays
            setInvoices((prev) => [result.data, ...prev]);
            // Dispatches dynamic toast alerts
            showToast(`Revenue generated and logged in MongoDB: ${invoiceRecord.id}`, 'success');
            // Writes audit logs line
            addLog(`LEDGER_OP: Sub-ledger invoice generated for Client "${invoiceRecord.clientName}" value $${invoiceRecord.amount}.`);
            return;
          }
        } catch (err) {
          // Local fallback trace warnings
          addLog('SYS_ERR: Cloud database push failed. Generating local cache receipts...');
        }
      }

      // LocalStorage fallback update push sequence
      setInvoices((prev) => [invoiceRecord, ...prev]);
      // Shows local generated confirm toast message
      showToast(`Invoice generated locally: ${invoiceRecord.id}`, 'success');
      // Logs local state transaction trace
      addLog(`LOCAL_PERSIST: Cash balance invoice generated locally: "${invoiceRecord.clientName}" - $${invoiceRecord.amount}.`);
    },
    [isMongoConnected, showToast, addLog]
  );

  // 4. SETTLE INVOICES TO PAID
  const handleMarkInvoicePaid = useCallback(
    async (id) => {
      // Validates database connection state is active
      if (isMongoConnected) {
        try {
          // Triggers payment clearance request on backend accounting API
          const res = await fetch(`/api/invoices/pay/${id}`, {
            method: 'POST',
          });
          // Decodes save response
          const result = await res.json();
          // Success validation checks
          if (result.success) {
            // Updates billing collection logs matching target bill ID
            setInvoices((prev) =>
              prev.map((i) => (i.id === id ? result.data : i))
            );
            // Shows successful cleared payment toast alert
            showToast(`Cloud payment cleared: ${id}`, 'success');
            // Writes logs audits
            addLog(`LEDGER_OP: Cleared receivables and marked invoice ${id} as PAID in MongoDB.`);
            return;
          }
        } catch (err) {
          // Storing checkout balance clearance on localized caching sub-ledger
          addLog('SYS_ERR: DB write failed. Storing checkout balance clearance on localized caching sub-ledger.');
        }
      }

      // Modifies payment state directly inside local state arrays
      setInvoices((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: 'Paid' } : i))
      );
      // Shows local settled confirm toast alert
      showToast(`Local Invoice settled: ${id}`, 'success');
      // Writes trace log audits
      addLog(`LOCAL_PERSIST: Marked invoice ${id} as PAID in localized local storage file.`);
    },
    [isMongoConnected, showToast, addLog]
  );

  // 5. RESTOCK PHYSICAL SKUS IN CATALOG
  const handleRestockItem = useCallback(
    async (id, restockAmount) => {
      // Decodes numeric quantity to restrict float errors
      const amount = parseInt(restockAmount, 10) || 0;
      // Validates database connection state is active
      if (isMongoConnected) {
        try {
          // Posts restock quantity variables to database inventory API
          const res = await fetch(`/api/inventory/restock/${id}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount }),
          });
          // Decodes restock response
          const result = await res.json();
          // Success validations check
          if (result.success) {
            // Updates material lists matching restock target SKU
            setInventory((prev) =>
              prev.map((item) => (item.id === id ? result.data : item))
            );
            // Shows complete restocking confirm toast
            showToast(`Cloud restocking inventory material successfully completed`, 'success');
            // Logs inventory database increment events
            addLog(`INVENTORY: Database stock item increment updated on MongoDB node.`);
            return;
          }
        } catch (err) {
          // Cloud inventory restock query failed backup
          addLog('SYS_ERR: Cloud inventory restock query failed. Logging local catalog...');
        }
      }

      // Modifies stocking quantity values inside local state arrays
      setInventory((prev) =>
        prev.map((item) => {
          if (item.id === id) {
            // Increments quantity locally
            const nextQty = (item.quantity || 0) + amount;
            // Shows local update warning toast
            showToast(`Local stock item updated inside LocalStorage: ${item.name}`, 'success');
            // Registers log audits
            addLog(`LOCAL_PERSIST: Stock restocked locally. SKU: ${item.sku} +${amount}units.`);
            return {
              ...item,
              quantity: nextQty,
              lastUpdated: new Date().toISOString().replace('T', ' ').slice(0, 19),
            };
          }
          return item;
        })
      );
    },
    [isMongoConnected, showToast, addLog]
  );

  // 6. PROVISION NEW CATALOG MATERIAL
  const handleAddNewItem = useCallback(
    async (newItem) => {
      // Generates catalog unit identification barcode and initial timestamps
      const freshItem = {
        ...newItem,
        id: `INV-ITM-${Math.floor(100 + Math.random() * 900)}`,
        lastUpdated: new Date().toISOString().replace('T', ' ').slice(0, 19),
      };

      // Validates database connection state is active
      if (isMongoConnected) {
        try {
          // Posts catalog registration records to database API
          const res = await fetch('/api/inventory', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(freshItem),
          });
          // Decodes save response
          const result = await res.json();
          // Success validations check
          if (result.success) {
            // Appends newly configured catalog items inside active state lists
            setInventory((prev) => [...prev, result.data]);
            // Dispatches confirm toast notifications
            showToast(`Material catalog listed in cloud: ${freshItem.name}`, 'success');
            // Registers log audits
            addLog(`INVENTORY: Provisioned catalog material "${freshItem.name}" on MongoDB node.`);
            return;
          }
        } catch (err) {
          // Database indexing failed backup
          addLog('SYS_ERR: Database indexing failed. Storing catalog changes locally...');
        }
      }

      // LocalState localized fallback pushes catalog items
      setInventory((prev) => [...prev, freshItem]);
      // Shows local registered confirm toast message
      showToast(`Registered catalog local entry: ${newItem.name}`, 'success');
      // Logs local state transaction trace
      addLog(`LOCAL_PERSIST: Catalog registered local details SKU: ${newItem.sku}.`);
    },
    [isMongoConnected, showToast, addLog]
  );

  // 7. REGISTER BACKGROUND AUTOMATION DAEMONS
  const handleAddNewWorkflow = useCallback(
    async (newWf) => {
      // Generates automation rule functional settings properties
      const freshWf = {
        ...newWf,
        id: `WF-${String(workflows.length + 1).padStart(3, '0')}`,
        enabled: true,
        lastTriggered: 'Never Triggered',
      };

      // Validates database connection state is active
      if (isMongoConnected) {
        try {
          // Posts background workflow configuration to backend API
          const res = await fetch('/api/workflows', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(freshWf),
          });
          // Decodes save response
          const result = await res.json();
          // Success validations check
          if (result.success) {
            // Appends workflow configuration to active lists
            setWorkflows((prev) => [...prev, result.data]);
            // Shows successful worker loaded confirm toast
            showToast(`Workflow worker loaded in MongoDB cloud cluster: ${freshWf.name}`, 'success');
            // Logs automation engine actions
            addLog(`AUTOMATION: Registered workflow background worker thread: ${freshWf.name}`);
            return;
          }
        } catch (err) {
          // Database workflow indexing failed backup
          addLog('SYS_ERR: Database workflow indexing failed. Indexing workflow locally...');
        }
      }

      // LocalState localized fallback pushes workflow configurations
      setWorkflows((prev) => [...prev, freshWf]);
      // Shows local registered confirm toast message
      showToast(`Registered local workflow: ${newWf.name}`, 'success');
      // Logs local state transaction trace
      addLog(`LOCAL_PERSIST: Registered workflow background worker locally: ${newWf.name}`);
    },
    [workflows.length, isMongoConnected, showToast, addLog]
  );

  // 8. TOGGLE WORKFLOW ENGINE ACCESS STATUS
  const handleToggleWorkflow = useCallback(
    async (id) => {
      // Validates database connection state is active
      if (isMongoConnected) {
        try {
          // Triggers workflow status change on backend API
          const res = await fetch(`/api/workflows/toggle/${id}`, {
            method: 'POST',
          });
          // Decodes save response
          const result = await res.json();
          // Success validation checks
          if (result.success) {
            // Modifies status switches inside active state configurations
            setWorkflows((prev) =>
              prev.map((wf) => (wf.id === id ? result.data : wf))
            );
            // Configures string status display
            const nextState = result.data.enabled ? 'ENABLED' : 'DISABLED';
            // Shows worker switched confirm toast message
            showToast(`Worker ${result.data.id} status is now: ${nextState}`, 'info');
            // Logs thread status changes
            addLog(`AUTOMATION: Thread listener status switched to ${nextState} in Cloud Database.`);
            return;
          }
        } catch (err) {
          // Workflow status write failed backup
          addLog('SYS_ERR: Workflow status write failed. Modifying local properties...');
        }
      }

      // LocalState localized fallback workflow status adjustments
      setWorkflows((prev) =>
        prev.map((wf) => {
          if (wf.id === id) {
            // Performs boolean toggle negation on enabled property
            const nextEnabled = !wf.enabled;
            // Configures string status display
            const nextState = nextEnabled ? 'ENABLED' : 'DISABLED';
            // Shows local worker switched confirm toast alert
            showToast(`Local Worker switched: ${nextState}`, 'info');
            // Logs localized storage updates
            addLog(`LOCAL_PERSIST: Thread listener "${wf.name}" switched to ${nextState} in Local Storage.`);
            return { ...wf, enabled: nextEnabled };
          }
          return wf;
        })
      );
    },
    [isMongoConnected, showToast, addLog]
  );

  // 9. AUTOMATED INSTRUCTIONS DRY-RUN TRIGGER SEQUENCE
  const handleForceTriggerWorkflow = useCallback(
    async (id) => {
      // Locate target workflow daemon rule in listings
      const targetWf = workflows.find((w) => w.id === id);
      // Exit safety checks
      if (!targetWf) return;

      // Dispatches processing start message to log terminal
      addLog(`DAEMON_EXEC: Initiating worker sequence "${targetWf.name}" [${targetWf.id}]...`);

      // Validates database connection is active
      if (isMongoConnected) {
        try {
          // Posts dry-run trigger sequence to backend API
          await fetch(`/api/workflows/trigger/${id}`, {
            method: 'POST',
          });
        } catch (err) {
          // Logs error alerts
          console.error(err);
        }
      }

      // Simulates asynchronous executing daemon rules
      setTimeout(() => {
        // Conditionals matching target actions configurations
        if (id === 'WF-001') {
          // Computes overdue invoices count
          const overdueCount = invoices.filter((i) => i.status === 'Overdue').length;
          // Writes audit log confirmations
          addLog(`DAEMON_EXEC_SUCCESS: Audit completed. Found ${overdueCount} overdue deficit invoices. Sent automated communications.`);
        } else if (id === 'WF-002') {
          // Computes low stock materials counts
          const lowItemsCount = inventory.filter((i) => i.quantity <= i.lowStockThreshold).length;
          // Writes audit log confirmations
          addLog(`DAEMON_EXEC_SUCCESS: Scanned 5 stocking zones. Found ${lowItemsCount} critical threshold levels. Generated Purchase requisition.`);
        } else if (id === 'WF-003') {
          // Writes audit log confirmations remaining license days
          addLog(`DAEMON_EXEC_SUCCESS: Validated subscription certificates. Sandbox server has ${licenseDays} days remaining.`);
        } else if (id === 'WF-004') {
          // Writes audit log confirmations telemetry packets transmission
          addLog(`DAEMON_EXEC_SUCCESS: Transmitting telemetry packet arrays to central server logs database.`);
        }

        // Updates workflows lists matching last execution updates
        setWorkflows((prev) =>
          prev.map((wf) => (wf.id === id ? { ...wf, lastTriggered: new Date().toLocaleTimeString() } : wf))
        );
        // Shows successful worker executed confirm toast message
        showToast(`Workflow execution complete: ${targetWf.id}`, 'success');
      }, 1000);
    },
    [workflows, invoices, inventory, licenseDays, isMongoConnected, addLog, showToast]
  );

  // === AUXILIARY SYSTEM CONTROLS ===

  // Extends active subscription sandbox license days
  const handleExtendLicense = () => {
    // Increments remaining license days by 30
    setLicenseDays((prev) => prev + 30);
    // Shows successful extended confirm toast alert
    showToast('Sandbox license key extended by 30 days!', 'success');
    // Logs dynamic trial license updates
    addLog('SYS: Trial plan authorization index renewed. +30 Days extended.');
  };

  // Updates corporate UI display brand name
  const handleUpdateAppName = (name) => {
    // Configures app name state
    setAppName(name);
    // Shows successful app name updated confirm toast
    showToast(`ERP Platform Name set to: ${name}`, 'success');
    // Logs brand name configurations
    addLog(`SYS: Platform display template parameter updated: "${name}".`);
  };

  // Triggers entire storage collections reset back to defaults
  const handleTriggerReinstall = async () => {
    // Validates database connection is active
    if (isMongoConnected) {
      // Dispatches reset message to log terminal
      addLog('FACTORY_RESET: Flushing MongoDB collection listings...');
      try {
        // Clears central database audit trace logs
        await fetch('/api/logs', { method: 'DELETE' });
      } catch (err) {
        // Logs error warnings
        console.error(err);
      }
    }

    // Resets users list state to blank configurations
    setUsers([...initialUsers]);
    // Resets invoice ledger to blank configurations
    setInvoices([...initialInvoices]);
    // Resets material stocking catalog to blank configurations
    setInventory([...initialInventory]);
    // Resets workflows daemon configurations to blank
    setWorkflows([...initialWorkflows]);
    // Resets alert alerts notifications
    setNotifications([...initialNotifications]);
    // Restores default remaining license countdown
    setLicenseDays(245);
    // Restores default application branding
    setAppName('Softwallet ERP');
    // Restores default initial trace logs descriptions
    setExecutionLogs([
      'FACTORY_RESET: Reassigned storage tables back to trial sandbox settings.',
      'SYS: Initialized cache checking buffers. 0 deadlocked processes.',
    ]);
    // Shows successful reinstalled confirm toast alert
    showToast('ERP localized sandbox re-initialized to raw default states.', 'warning');
  };

  // Role validation clearances effects triggers
  useEffect(() => {
    // Safety exit checks
    if (!isAuthenticated) return;
    // Logs dynamic mapped security privileges matching current session role
    addLog(`SESSION: Privileges mapped to active system role: ${role.toUpperCase()}`);
    // Swings caution toast alerts for restricted roles
    if (role === 'Employee') {
      // Shows view-only warning toast alert
      showToast('View-Only Restrictions Active. User creation and settings locked.', 'warning');
    } else {
      // Shows access privileges successfully mapped confirm toast
      showToast(`Switched active operator clearance to: ${role}`, 'success');
    }
  }, [role, isAuthenticated, addLog, showToast]);

  // Clears unread counts on notification cards
  const handleMarkNotificationsRead = () => {
    // Maps read property values true
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    // Shows read confirm toast message
    showToast('Notifications marked as read', 'info');
  };

  // Erase single target alert notifications item from listings
  const handleDismissNotification = (id) => {
    // Filters out target alert item matching ID
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Successful pre-login verification authorizations callback
  const handleLoginSuccess = useCallback((userRole, email, name) => {
    // Authorizes session
    setIsAuthenticated(true);
    // Sets privilege role clearance levels
    setRole(userRole);
    // Saves profile card details
    setCurrentUser({ name: name || 'Operator', email, role: userRole });
  }, []);

  // System session logout routines execution
  const handleLogout = useCallback(() => {
    // Invalidates session
    setIsAuthenticated(false);
    // Flushes profile details
    setCurrentUser(null);
    // Restores active tab location back to Dashboard page
    setCurrentTab('dashboard');
  }, []);

  // === RENDERING PRE-LOGIN VERIFICATION GATES ===
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 font-sans antialiased">
        {/* Pre-login screen portal component with logins handling */}
        <AuthView onLoginSuccess={handleLoginSuccess} showToast={showToast} />

        {/* Dynamic floating toast message alerts container */}
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none select-none">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              id={toast.id}
              className={`pointer-events-auto p-4 rounded-xl shadow-lg border flex items-start gap-3 transition-all duration-300 transform translate-y-0 opacity-100 ${
                toast.type === 'success'
                  ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                  : toast.type === 'warning'
                  ? 'bg-amber-50 text-amber-900 border-amber-200'
                  : toast.type === 'error'
                  ? 'bg-red-50 text-red-900 border-red-200'
                  : 'bg-blue-50 text-blue-900 border-blue-200'
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {toast.type === 'success' && <Check className="h-4.5 w-4.5 text-emerald-600" />}
                {toast.type === 'warning' && <AlertCircle className="h-4.5 w-4.5 text-amber-600" />}
                {toast.type === 'error' && <AlertCircle className="h-4.5 w-4.5 text-red-650" />}
                {toast.type === 'info' && <Info className="h-4.5 w-4.5 text-blue-600" />}
              </div>
              <div className="flex-1 text-xs text-left">
                <p className="font-bold font-sans">
                  {toast.type === 'success'
                    ? 'Security Clearance'
                    : toast.type === 'warning'
                    ? 'System Warn'
                    : toast.type === 'error'
                    ? 'Access Unresolved'
                    : 'Cluster Update'}
                </p>
                <p className="text-slate-600 font-medium leading-relaxed mt-0.5">{toast.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // === RENDERING AUTHORIZED PLATFORM PANELS ===
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 antialiased selection:bg-indigo-100 selection:text-indigo-900">
      <div className="flex flex-1 relative">
        {/* Left Sidebar navigation panel */}
        <Sidebar
          currentTab={currentTab}
          onTabChange={setCurrentTab}
          role={role}
          expanded={sidebarExpanded}
          onToggleExpanded={() => setSidebarExpanded(!sidebarExpanded)}
        />

        {/* Dynamic core view screen container right panel */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top corporate header bar */}
          <Navbar
            role={role}
            isMongoConnected={isMongoConnected}
            notifications={notifications}
            onMarkNotificationsRead={handleMarkNotificationsRead}
            onDismissNotification={handleDismissNotification}
            currentTabName={currentTab}
            onLogout={handleLogout}
            currentUser={currentUser}
          />

          {/* Core view active layouts routing switchboard */}
          <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto overflow-y-auto">
            {currentTab === 'dashboard' && (
              <DashboardView
                role={role}
                invoices={invoices}
                inventory={inventory}
                onNavigateToTab={setCurrentTab}
                onRestockItem={handleRestockItem}
                onMarkPaid={handleMarkInvoicePaid}
                isMongoConnected={isMongoConnected}
              />
            )}

            {currentTab === 'users' && (
              <UserManagementView
                role={role}
                users={users}
                onAddUser={handleAddUser}
                onToggleUserStatus={handleToggleUserStatus}
              />
            )}

            {currentTab === 'accounting' && (
              <AccountingView
                role={role}
                invoices={invoices}
                onAddInvoice={handleAddInvoice}
                onMarkInvoicePaid={handleMarkInvoicePaid}
              />
            )}

            {currentTab === 'inventory' && (
              <InventoryView
                role={role}
                inventory={inventory}
                onRestockItem={handleRestockItem}
                onAddNewItem={handleAddNewItem}
              />
            )}

            {currentTab === 'automation' && (
              <AutomationView
                role={role}
                workflows={workflows}
                onToggleWorkflow={handleToggleWorkflow}
                onForceTriggerWorkflow={handleForceTriggerWorkflow}
                executionLogs={executionLogs}
                onClearLogs={() => setExecutionLogs([])}
                onAddWorkflow={handleAddNewWorkflow}
              />
            )}

            {currentTab === 'settings' && (
              <SettingsView
                role={role}
                licenseDays={licenseDays}
                onExtendLicense={handleExtendLicense}
                appName={appName}
                onUpdateAppName={handleUpdateAppName}
                onTriggerReinstall={handleTriggerReinstall}
              />
            )}
          </main>
        </div>
      </div>

      {/* Floating Bottom-Right Toast stack alert list */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none select-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            id={toast.id}
            className={`pointer-events-auto p-4 rounded-xl shadow-lg border flex items-start gap-3 transition-all duration-300 transform translate-y-0 opacity-100 ${
              toast.type === 'success'
                ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                : toast.type === 'warning'
                ? 'bg-amber-50 text-amber-900 border-amber-200'
                : toast.type === 'error'
                ? 'bg-red-50 text-red-900 border-red-200'
                : 'bg-blue-50 text-blue-900 border-blue-200'
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {toast.type === 'success' && <Check className="h-4.5 w-4.5 text-emerald-600" />}
              {toast.type === 'warning' && <AlertCircle className="h-4.5 w-4.5 text-amber-600" />}
              {toast.type === 'error' && <AlertCircle className="h-4.5 w-4.5 text-red-650" />}
              {toast.type === 'info' && <Info className="h-4.5 w-4.5 text-blue-600" />}
            </div>
            <div className="flex-1 text-xs text-left">
              <p className="font-bold font-sans">
                {toast.type === 'success'
                  ? 'System success action'
                  : toast.type === 'warning'
                  ? 'System caution indicator'
                  : toast.type === 'error'
                  ? 'Cluster access failed'
                  : 'Workspace notification'}
              </p>
              <p className="text-slate-600 font-medium leading-relaxed mt-0.5">{toast.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
