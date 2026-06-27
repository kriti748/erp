# Softwallet ERP - Secure Enterprise Backend Node.js Express Service

Yeh Softwallet ERP System ka **Dedicated and Self-Contained Backend Service Layer** hai, jo Node.js, Express framework, aur Mongoose ODM (for MongoDB Atlas integration) ka use karke build kiya gaya hai. 

Is pure codebase ki har ek line par exhaustive comments hain taaki jab aap ise apne local environment/laptop par run karein, to aapko ek ek line ka implementation logic perfectly samajh aaye.

---

## 📂 Backend File Structure & Purpose (Files aur Subfolders)

1. **`server.ts`**:
   - **Kya Kaam Karta Hai**: Yeh backend server ka main entrance gate (entrypoint) hai. Isme server start karne ki startup configuration, middlewares load, MongoDB dynamic connection checkers, dynamic mongoose models defined, aur robust REST API endpoints fully operational state me setup hain.
2. **`package.json`**:
   - **Kya Kaam Karta Hai**: Isme backend ke saare dynamic packages and developer dependencies (Express, Mongoose, TSX, Cors, Dotenv, TypeScript, Esbuild, etc.) locked hain, aur isme standard commands (dev, build, start) are ready.
3. **`tsconfig.json`**:
   - **Kya Kaam Karta Hai**: Isme TypeScript compilation rules configured hain (ESNext standards, strict type checking, strict null checks) taaki reliable execution load ho sake.
4. **`.env.example`**:
   - **Kya Kaam Karta Hai**: Environment keys and connection secrets load-blueprint.

---

## ⚙️ Detailed Architectural Design & Connection Flows

### 1. Dual-Persistence & Dynamic Database Handshake
- Jab server launch hota hai, tab `process.env.MONGO_URI` variable check kiya jata hai.
- Agar `MONGO_URI` connected ho jata hai, tab dynamic connection checker state function `isMongoConnected()` automatic client-side updates (sync merges) receive karta hai.
- Agar connection string schema formats match nahi karte ya database target unreachable rehta hai, to backend server gracefully failover mode me runs hota hai, and standard transactions localized cache me safe transfer ho jate hain.

---

## 🛠️ Detailed REST API Reference (Endpoints & Functionality)

### 📊 Connection Status
- **`GET /api/db-status`**:
  - **Kaam**: Database connectivity check sensor.
  - **Upyog**: Frontend is endpoint ko periodic intervals par fetch karke Navbar ka status-lamp green (`DBMS: MongoDB Live`) ya amber (`DBMS: LocalStorage`) set karta hai.

### 🔄 Reconciliation Synchronization
- **`POST /api/sync`**:
  - **Kaam**: Initial offline sync engine merge.
  - **Upyog**: Jab browser LocalStorage me stored offline changes ko cloud par push karna chahta hai, to user arrays, invoice details, stock materials metrics, and workflows bulk-payload database schemas me upsert ho jate hain.

### 👥 User Operators Management Node
- **`GET /api/users`**: Retrieves all workspace user personnel lists in descending creation date.
- **`POST /api/users`**: Upsert single operator security account.
- **`POST /api/users/toggle-lock/:id`**: Suspends or activates user clearances.

### 💰 Accounting Receivables Ledger
- **`GET /api/invoices`**: Retrieves sub-ledgers accounts transaction lists.
- **`POST /api/invoices`**: Register raw invoice client receivables.
- **`POST /api/invoices/pay/:id`**: Settles target receivables into Paid.

### 📦 Physical Materials Catalog
- **`GET /api/inventory`**: Stock units lookup catalog list.
- **`POST /api/inventory`**: Creates new catalog record parameters.
- **`POST /api/inventory/restock/:id`**: Increments stock items count.

### 🤖 Automation Trigger Engines
- **`GET /api/workflows`**: System process triggers checklist.
- **`POST /api/workflows`**: Register new daemon listener configuration.
- **`POST /api/workflows/toggle/:id`**: Enable/disable trigger listener.
- **`POST /api/workflows/trigger/:id`**: Fires rule-checking logic in real-time.

### 📝 Audit Logging Tracker
- **`GET /api/logs`**: Fetch activity tracing logs list.
- **`POST /api/logs`**: Create activity message.
- **`DELETE /api/logs`**: Clears audit trace database logs completely.

---

## 💻 Local Execution Instructions (Apne Laptop Par Chalaney Ka Tareeqa)

1. Apne terminal par `/backend` directory ke andar navigate karein:
   ```bash
   cd backend
   ```
2. Saare necessary dependencies install karein:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and fill the connection keys:
   ```bash
   cp .env.example .env
   ```
4. Run server in development mode using dynamic watch compilers:
   ```bash
   npm run dev
   ```
5. Production bundle build and running steps:
   ```bash
   npm run build
   npm start
   ```
