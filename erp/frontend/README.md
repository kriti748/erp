# Softwallet ERP - Modern React Vite Frontend Client Application

Yeh Softwallet ERP System ka **Dedicated and Self-Contained Frontend Client Layer** hai, jo React (v19), Vite (v6), and Tailwind CSS (v4) ka use karke build kiya gaya hai.

Is pure codebase ki har ek React component file and line par exhaustive inline comments hain taaki jab aap ise apne local environment/laptop par run karein, to aapko ek ek line ka UI rendering and state management logic perfectly samajh aaye.

---

## 📂 Frontend File Structure & Purpose (Files aur Subfolders)

### 📁 Root Files:
1. **`index.html`**:
   - **Kya Kaam Karta Hai**: Yeh application ka static entry point web-page hai jo single-page application (SPA) ko browser memory me load karta hai.
2. **`vite.config.ts`**:
   - **Kya Kaam Karta Hai**: Vite build tool ka configuration parameters file hai. Isme React plugins configured hain and fast bundling optimization enabled hai.
3. **`tsconfig.json`**:
   - **Kya Kaam Karta Hai**: TypeScript compiler parameters and settings configured hain.
4. **`package.json`**:
   - **Kya Kaam Karta Hai**: Isme frontend client ke dependencies (React, Lucide icons, Motion animations, Tailwind, etc.) and developer commands defined hain.

### 📁 Source Directory (`/src`):
1. **`main.jsx`**:
   - **Kya Kaam Karta Hai**: Client application ka runtime React bootstrapper entry point hai jo virtual DOM tree ko real HTML element root par render karta hai.
2. **`index.css`**:
   - **Kya Kaam Karta Hai**: Global css template and Tailwind utility class imports directive file.
3. **`types.js`**:
   - **Kya Kaam Karta Hai**: Shared properties static constant identifiers key mappings definitions.
4. **`mockData.js`**:
   - **Kya Kaam Karta Hai**: App restart/reset sandbox initial defaults variables definitions.
5. **`App.jsx`**:
   - **Kya Kaam Karta Hai**: Central Application controller component. Isme main state engines (Authentication validation, active tabs routing, localized caches to MongoDB merges, database handshaking) and data mutation functions (Adding users, setting transactions, restocking SKUs) fully centralized implementation state me ready hain.

---

## 🧩 Detailed UI Component Breakdowns (`/src/components`)

1. **`Navbar.jsx`**:
   - **Kya Kaam Karta Hai**: Top layout header dashboard navigation bar. Isme connected user session profiles cards, live connection status indicators lamps (DBMS Green-lamp for online MongoDB and Amber-lamp for local cache fallback mode), notification notifications alerts toggles dropdown list, and system logouts handlers implemented hain.
2. **`Sidebar.jsx`**:
   - **Kya Kaam Karta Hai**: Left side drawer layouts switcher panel. Isme collapse parameters controls, navigation icons lists mappings (Dashboard, Users, Accounting, Inventory, Automation, Settings), and brand-logo labels configured hain.
3. **`AuthView.jsx`**:
   - **Kya Kaam Karta Hai**: Secure gatekeepers authentication panel. Pre-login logins screens with Manager and Employee clearance levels selection, password visibility togglers, validation warnings feedback toasts, and custom signup credentials registration wizards defined hain.
4. **`DashboardView.jsx`**:
   - **Kya Kaam Karta Hai**: Executive P&L analytical center. Isme total net profit indicators, receivables pipelines counts, total inventory evaluations indicators cards, active SVG graphing curves reconciliations tracing line plots, and instant cash flow injections quick forms are present.
5. **`UserManagementView.jsx`**:
   - **Kya Kaam Karta Hai**: Personnel profiles records directory page. Manager and employee users status directory listing, locked lock toggle permissions click handles, and profile addition forms available.
6. **`AccountingView.jsx`**:
   - **Kya Kaam Karta Hai**: Accounting ledger invoice management sub-ledger. Custom invoicing registers additions forms, overdue status markers calculations, dynamic search lookup bars, and clear billing dues payments mark-paid callbacks integrated.
7. **`InventoryView.jsx`**:
   - **Kya Kaam Karta Hai**: Warehousing stocking catalog page. Standard materials list table, low-stock warning threshold alerts flags, instant row stock level increments restock click indicators, category selection filters dropdowns, and newly received catalog registration forms implemented.
8. **`AutomationView.jsx`**:
   - **Kya Kaam Karta Hai**: Event listeners and workflow worker triggers center. Toggling active switches, manual forced task trigger dry-run play buttons, real-time diagnostic audit logs command console, and new background triggers definitions templates builder form present.
9. **`SettingsView.jsx`**:
   - **Kya Kaam Karta Hai**: Corporate licensing configurations and resets control dashboard. Remaining standard corporate plan trial days counter, extend trial +30 days action buttons, custom platform title re-brand fields, and absolute data cache wipe factory reinstall buttons are fully functional.

---

## 🛠️ Dual-Persistence & Cache Merging Operations Flow

1. **Local Offline Isolation Mode**:
   - Jab backend API reachable nahi hota, ya custom MongoDB URI configuration missing hoti hai, tab React states data direct update karke automatically user browsers ke standard local `localStorage` keys cache me serialize dynamically store karti rehti hai.
2. **Real-time Synchronization handshake**:
   - Jaise hi browser active server link establish kar leta hai and dynamic check api `db-status` database ko online return karti hai, tab React automatically offline modifications logs check karti hai, arrays list fetch karti hai, and backend route `/api/sync` par bulk JSON payloads update posts run kar deti hai, then offline storage references clear ho jate hain.

---

## 💻 Local Execution Instructions (Apne Laptop Par Chalaney Ka Tareeqa)

1. Apne terminal par `/frontend` directory ke andar navigate karein:
   ```bash
   cd frontend
   ```
2. Saare necessary dependencies install karein:
   ```bash
   npm install
   ```
3. Run development client locally (default port is `5173` or specified runtime port):
   ```bash
   npm run dev
   ```
4. Production bundle builds:
   ```bash
   npm run build
   ```
