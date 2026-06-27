// express package import kiya hai taaki web server create kiya jaa sake
import express from 'express';
// path package import kiya hai taaki directory paths handle kiye jaa sakein
import path from 'path';
// cors package import kiya hai taaki Cross-Origin Resource Sharing enable kiya jaa sake
import cors from 'cors';
// mongoose package import kiya hai MongoDB database se interact karne ke liye
import mongoose from 'mongoose';
// dotenv package import kiya hai environment variables load karne ke liye
import dotenv from 'dotenv';

// environment variables load karne ka process run kiya gaya hai
dotenv.config();

// express application instance create kiya gaya hai
const app = express();
// Server chalane ke liye default PORT variable define kiya gaya hai
const PORT = 3000;

// cross-origin requests allow karne ke liye CORS middleware use kiya hai
app.use(cors());
// incoming requests ke raw JSON payloads parse karne ke liye json middleware active kiya hai
app.use(express.json());

// database connection state store karne ke liye environmental MONGO_URI capture kiya gaya hai
const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI || '';
// connection success confirmation store karne ke liye flag initial state false rakha hai
let mongoConnected = false;

// check karne ke liye helper function ki MongoDB connection string valid format me hai ya nahi
const isValidMongoUri = (uri: string) => {
  // connection string ka string hona and mongodb:// ya mongodb+srv:// se start hona compulsory hai
  return typeof uri === 'string' && (uri.startsWith('mongodb://') || uri.startsWith('mongodb+srv://'));
};

// Agar valid MongoDB connection string present hai, to connect connect execute kiya jata hai
if (mongoUri && isValidMongoUri(mongoUri)) {
  // validation complete message server terminal par print kiya hai
  console.log('MongoDB URI found with valid scheme. Attempting connection...');
  // mongoose module connection function run kiya hai cloud server ke liye
  mongoose
    .connect(mongoUri)
    .then(() => {
      // successful connection update flag active state true kiya
      mongoConnected = true;
      // success status message terminal console par print kiya hai
      console.log('Successfully connected to MongoDB!');
    })
    .catch((err) => {
      // error response catch karke console screen par error print kiya
      console.error('Error connecting to MongoDB, falling back gracefully:', err.message);
      // fallback state backup false configure kar diya gaya
      mongoConnected = false;
    });
} else {
  // Invalid schema ya connection string missing hone par terminal info messages handle kiye gaye
  if (mongoUri) {
    // console warning print update kiya gaya h
    console.log('MongoDB URI defined but invalid schema format. Database set to Offline (LocalStorage mode).');
  } else {
    // empty environment variable notification handle call
    console.log('No MONGO_URI or MONGODB_URI environment variable defined. Database set to Offline.');
  }
}

// Watch connection status dynamically function create kiya gaya hai real-time database state monitoring ke liye
const isMongoConnected = () => {
  // true tabhi return hoga jab active valid uri ho aur mongoose readystate active (1) state show kare
  return mongoUri && isValidMongoUri(mongoUri) && mongoose.connection.readyState === 1;
};

// === MONGOOSE SCHEMAS & MODELS ===

// User collection schema properties set kiye gaye hain
const userSchema = new mongoose.Schema({
  // user security numeric/alphanumeric identification code
  id: { type: String, unique: true, required: true },
  // user ka detailed complete name
  name: { type: String, required: true },
  // system communication and access authentication email ID
  email: { type: String, required: true },
  // privilege level security roles e.g. Admin, Manager, Employee
  role: { type: String, default: 'Employee' },
  // account configuration state level Active or Suspended
  status: { type: String, default: 'Active' },
  // user activity status timeline track record indicator
  lastActive: { type: String, default: 'Registry Created' },
}, { 
  // timestamps are added to auto log create and update events
  timestamps: true 
});

// Financial transactions accounting invoices record schema setup kiye gaye hain
const invoiceSchema = new mongoose.Schema({
  // bill reference identification format number
  id: { type: String, unique: true, required: true },
  // client detailed personal or company name
  clientName: { type: String, required: true },
  // bill pricing currency valuation amount
  amount: { type: Number, required: true },
  // accounting ledger balance sheet classifications
  category: { type: String, required: true },
  // transaction flow status e.g. Pending, Paid, Overdue
  status: { type: String, default: 'Pending' },
  // invoice issuing timestamp values
  invoiceDate: { type: String, required: true },
  // dynamic threshold expiration days timeline
  dueDate: { type: String, required: true },
}, { 
  // schema auto database audit values
  timestamps: true 
});

// Store listings inventory resources schema metrics setup kiye gaye hain
const inventorySchema = new mongoose.Schema({
  // stock catalog unit identification barcode
  id: { type: String, unique: true, required: true },
  // product description catalog brand titles
  name: { type: String, required: true },
  // unique alphanumeric Stock Keeping Unit item string
  sku: { type: String, required: true },
  // available pieces quantity stored in storage nodes
  quantity: { type: Number, default: 0 },
  // minimum stock benchmark limit
  minStockLevel: { type: Number, default: 10 },
  // warning notifications alert trigger capacity
  lowStockThreshold: { type: Number, default: 10 },
  // standard updates date and time stamp
  lastUpdated: { type: String },
}, { 
  // default dynamic audit trackers
  timestamps: true 
});

// Automation engine action rules schemas model definition specifications
const workflowSchema = new mongoose.Schema({
  // system daemon worker index code
  id: { type: String, unique: true, required: true },
  // automation rule functional operation name
  name: { type: String, required: true },
  // background trigger sensor classifications e.g. StockLevel, DateDueDate
  triggerType: { type: String, required: true },
  // target server execution process action details
  action: { type: String, required: true },
  // switch status state toggle boolean
  enabled: { type: Boolean, default: true },
  // timeline track recording for monitoring triggers
  lastTriggered: { type: String, default: 'Never Triggered' },
}, { 
  // mongoose timestamps metadata values
  timestamps: true 
});

// Core audit logs event tracking schema setups
const logSchema = new mongoose.Schema({
  // description report textual message of server activity
  text: { type: String, required: true },
  // timestamp track strings
  timestamp: { type: String, required: true },
}, { 
  // auto logs creation tracking times
  timestamps: true 
});

// Schemas are converted into active MongoDB connection interface model modules
const User = mongoose.model('User', userSchema);
// Invoice model is exported
const Invoice = mongoose.model('Invoice', invoiceSchema);
// Inventory item management model modules
const Inventory = mongoose.model('Inventory', inventorySchema);
// Automations background worker thread model module
const Workflow = mongoose.model('Workflow', workflowSchema);
// Audit tracing security system logging model module
const AuditLog = mongoose.model('AuditLog', logSchema);

// === BACKEND SERVICE API ROUTING ===

// Health Check state API response endpoint declaration
app.get('/api/db-status', (req, res) => {
  // connection check status flags are sent back as dynamic json response
  res.json({
    // evaluates check and outputs current db connectivity status
    mongoConnected: isMongoConnected(),
    // checks whether URI connection string is initialized
    mongoUriPresent: !!mongoUri,
  });
});

// Client system local edits migration reconciliation upload sync route
app.post('/api/sync', async (req, res) => {
  try {
    // database offline check bypass prevents unhandled errors
    if (!isMongoConnected()) {
      // 503 connection unavailable error response is sent
      return res.status(503).json({ success: false, message: 'Database disconnected' });
    }

    // destructured data tables array from bulk upload request body
    const { users, invoices, inventory: inventories, workflows } = req.body;

    // checks user list updates payload block
    if (Array.isArray(users)) {
      // loops users to synchronize database
      for (const item of users) {
        // upserts single user node record seamlessly
        await User.findOneAndUpdate({ id: item.id }, item, { upsert: true, new: true });
      }
    }

    // checks financial billing records array payload block
    if (Array.isArray(invoices)) {
      // loops invoices to register billing logs
      for (const item of invoices) {
        // performs safe invoice database entries
        await Invoice.findOneAndUpdate({ id: item.id }, item, { upsert: true, new: true });
      }
    }

    // checks material assets records arrays payload block
    if (Array.isArray(inventories)) {
      // loops inventories to update stock counts
      for (const item of inventories) {
        // upserts single material entity seamlessly
        await Inventory.findOneAndUpdate({ id: item.id }, item, { upsert: true, new: true });
      }
    }

    // checks background process workers records arrays payload block
    if (Array.isArray(workflows)) {
      // loops workflow items to configure background engines
      for (const item of workflows) {
        // upserts single trigger system configuration rules
        await Workflow.findOneAndUpdate({ id: item.id }, item, { upsert: true, new: true });
      }
    }

    // success synchronization indicator is returned
    res.json({ success: true, message: 'Offline state synced successfully with MongoDB cluster.' });
  } catch (err: any) {
    // server exception error codes are reported back
    res.status(500).json({ success: false, error: err.message });
  }
});

// --- OPERATORS & USERS ROUTING ---

// Fetch users directory list from online database collections
app.get('/api/users', async (req, res) => {
  try {
    // connection verification check
    if (!isMongoConnected()) {
      // returns service error code
      return res.status(503).json({ success: false, message: 'Database offline' });
    }
    // queries collections sorted by creation timestamp descending order
    const data = await User.find().sort({ createdAt: -1 });
    // returns success results data response
    res.json({ success: true, data });
  } catch (err: any) {
    // exception catch handle
    res.status(500).json({ success: false, error: err.message });
  }
});

// Create or update single operator user details
app.post('/api/users', async (req, res) => {
  try {
    // connection verification check
    if (!isMongoConnected()) {
      // service unavailable error
      return res.status(503).json({ success: false, message: 'Database offline' });
    }
    // extract schema parameters from registration body
    const { id, name, email, role, status, lastActive } = req.body;
    // performs safe upsert write transaction on MongoDB database
    const item = await User.findOneAndUpdate(
      { id },
      { id, name, email, role, status, lastActive },
      { upsert: true, new: true }
    );
    // returns success model data logs
    res.json({ success: true, data: item });
  } catch (err: any) {
    // exception catch handle
    res.status(500).json({ success: false, error: err.message });
  }
});

// Toggle operator lock or active activation clearance level state
app.post('/api/users/toggle-lock/:id', async (req, res) => {
  try {
    // connection verification check
    if (!isMongoConnected()) {
      // service unavailable error
      return res.status(503).json({ success: false, message: 'Database offline' });
    }
    // find target operator profile record matching path parameters
    const item = await User.findOne({ id: req.params.id });
    // safety empty check validation
    if (!item) {
      // profile resource not found status return
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    // toggles current status to opposite state
    item.status = item.status === 'Active' ? 'Suspended' : 'Active';
    // saves update values to online node
    await item.save();
    // returns updated profile data
    res.json({ success: true, data: item });
  } catch (err: any) {
    // exception catch handle
    res.status(500).json({ success: false, error: err.message });
  }
});

// --- INVOICES ROUTING ---

// Fetch receivables ledger transactions list
app.get('/api/invoices', async (req, res) => {
  try {
    // connection verification check
    if (!isMongoConnected()) {
      // database offline message return
      return res.status(503).json({ success: false, message: 'Database offline' });
    }
    // find matching invoices descending creation order
    const data = await Invoice.find().sort({ createdAt: -1 });
    // returns list response
    res.json({ success: true, data });
  } catch (err: any) {
    // exception catch handle
    res.status(500).json({ success: false, error: err.message });
  }
});

// Register new billing sub-ledger invoice parameters
app.post('/api/invoices', async (req, res) => {
  try {
    // connection verification check
    if (!isMongoConnected()) {
      // database offline error return
      return res.status(503).json({ success: false, message: 'Database offline' });
    }
    // unpack parameters properties from bill payload request body
    const { id, clientName, amount, category, status, invoiceDate, dueDate } = req.body;
    // inserts or overwrites invoice state records
    const item = await Invoice.findOneAndUpdate(
      { id },
      { id, clientName, amount, category, status, invoiceDate, dueDate },
      { upsert: true, new: true }
    );
    // returns updated invoice log
    res.json({ success: true, data: item });
  } catch (err: any) {
    // exception catch handle
    res.status(500).json({ success: false, error: err.message });
  }
});

// Clear receivables ledger to paid settlement state
app.post('/api/invoices/pay/:id', async (req, res) => {
  try {
    // connection verification check
    if (!isMongoConnected()) {
      // database offline error return
      return res.status(503).json({ success: false, message: 'Database offline' });
    }
    // find transaction details matching target bill ID
    const item = await Invoice.findOne({ id: req.params.id });
    // empty resource handling check
    if (!item) {
      // billing record not found error response
      return res.status(404).json({ success: false, message: 'Invoice not found' });
    }
    // modifies invoice state properties to Paid
    item.status = 'Paid';
    // commits write values to database
    await item.save();
    // returns transaction results log
    res.json({ success: true, data: item });
  } catch (err: any) {
    // exception catch handle
    res.status(500).json({ success: false, error: err.message });
  }
});

// --- INVENTORY ROUTING ---

// Fetch inventory material items catalog list
app.get('/api/inventory', async (req, res) => {
  try {
    // connection verification check
    if (!isMongoConnected()) {
      // database offline error response
      return res.status(503).json({ success: false, message: 'Database offline' });
    }
    // queries inventory schemas matching descending creations
    const data = await Inventory.find().sort({ createdAt: -1 });
    // returns warehouse asset catalog details
    res.json({ success: true, data });
  } catch (err: any) {
    // exception catch handle
    res.status(500).json({ success: false, error: err.message });
  }
});

// Update or write single inventory SKU configuration metrics
app.post('/api/inventory', async (req, res) => {
  try {
    // connection verification check
    if (!isMongoConnected()) {
      // database offline error response
      return res.status(503).json({ success: false, message: 'Database offline' });
    }
    // extracts dynamic SKU items variables from payload request body
    const { id, name, sku, quantity, minStockLevel, lowStockThreshold, lastUpdated } = req.body;
    // upserts configuration state settings to database node
    const item = await Inventory.findOneAndUpdate(
      { id },
      { id, name, sku, quantity, minStockLevel, lowStockThreshold, lastUpdated },
      { upsert: true, new: true }
    );
    // returns updated SKU model structures
    res.json({ success: true, data: item });
  } catch (err: any) {
    // exception catch handle
    res.status(500).json({ success: false, error: err.message });
  }
});

// Restock physical items counts for custom SKU identifiers
app.post('/api/inventory/restock/:id', async (req, res) => {
  try {
    // connection verification check
    if (!isMongoConnected()) {
      // database offline error response
      return res.status(503).json({ success: false, message: 'Database offline' });
    }
    // extract restock package count amount value from body
    const { amount } = req.body;
    // lookup item inside database matching ID parameters
    const item = await Inventory.findOne({ id: req.params.id });
    // safety empty check validation
    if (!item) {
      // inventory item catalog missing error response
      return res.status(404).json({ success: false, message: 'Inventory item not found' });
    }
    // performs basic additive operations on warehouse stock values
    item.quantity = (item.quantity || 0) + (parseInt(amount, 10) || 0);
    // assigns latest update datetime string
    item.lastUpdated = new Date().toISOString().replace('T', ' ').slice(0, 19);
    // commits changes on database
    await item.save();
    // returns refreshed inventory log
    res.json({ success: true, data: item });
  } catch (err: any) {
    // exception catch handle
    res.status(500).json({ success: false, error: err.message });
  }
});

// --- AUTOMATION WORKFLOW RULES ---

// Fetch background system triggers configurations list
app.get('/api/workflows', async (req, res) => {
  try {
    // connection verification check
    if (!isMongoConnected()) {
      // database offline error response
      return res.status(503).json({ success: false, message: 'Database offline' });
    }
    // finds workflows descending order of creations
    const data = await Workflow.find().sort({ createdAt: -1 });
    // returns triggers lists response
    res.json({ success: true, data });
  } catch (err: any) {
    // exception catch handle
    res.status(500).json({ success: false, error: err.message });
  }
});

// Configure or register new trigger worker configuration
app.post('/api/workflows', async (req, res) => {
  try {
    // connection verification check
    if (!isMongoConnected()) {
      // database offline error response
      return res.status(503).json({ success: false, message: 'Database offline' });
    }
    // extracts parameters values from request body
    const { id, name, triggerType, action, enabled, lastTriggered } = req.body;
    // upserts details on workflow collections node
    const item = await Workflow.findOneAndUpdate(
      { id },
      { id, name, triggerType, action, enabled, lastTriggered },
      { upsert: true, new: true }
    );
    // returns registered daemon rules data
    res.json({ success: true, data: item });
  } catch (err: any) {
    // exception catch handle
    res.status(500).json({ success: false, error: err.message });
  }
});

// Toggle workflow state listener status switch
app.post('/api/workflows/toggle/:id', async (req, res) => {
  try {
    // connection verification check
    if (!isMongoConnected()) {
      // database offline error response
      return res.status(503).json({ success: false, message: 'Database offline' });
    }
    // lookup system trigger rule matching target ID
    const item = await Workflow.findOne({ id: req.params.id });
    // safety empty check validation
    if (!item) {
      // trigger rule missing error response
      return res.status(404).json({ success: false, message: 'Workflow not found' });
    }
    // performs negation on rule enable status state
    item.enabled = !item.enabled;
    // commits changes to database
    await item.save();
    // returns updated workflow rules config
    res.json({ success: true, data: item });
  } catch (err: any) {
    // exception catch handle
    res.status(500).json({ success: false, error: err.message });
  }
});

// Dry-run execute target automation rules flow sequence
app.post('/api/workflows/trigger/:id', async (req, res) => {
  try {
    // connection verification check
    if (!isMongoConnected()) {
      // database offline error response
      return res.status(503).json({ success: false, message: 'Database offline' });
    }
    // find automation details matching ID parameter
    const item = await Workflow.findOne({ id: req.params.id });
    // empty resource checking
    if (!item) {
      // workflow profile not found error
      return res.status(404).json({ success: false, message: 'Workflow not found' });
    }
    // assigns latest trigger time timestamp values
    item.lastTriggered = new Date().toLocaleTimeString();
    // commits save transaction
    await item.save();
    // returns trigger data results
    res.json({ success: true, data: item });
  } catch (err: any) {
    // exception catch handle
    res.status(500).json({ success: false, error: err.message });
  }
});

// --- AUDIT SYSTEM LOGS ---

// Fetch central audit log events list
app.get('/api/logs', async (req, res) => {
  try {
    // connection verification check
    if (!isMongoConnected()) {
      // database offline error response
      return res.status(503).json({ success: false, message: 'Database offline' });
    }
    // finds logs in descending creation order up to 100 entries maximum
    const data = await AuditLog.find().sort({ createdAt: -1 }).limit(100);
    // returns array maps containing only text parameters for front dashboard
    res.json({ success: true, data: data.map((d) => d.text) });
  } catch (err: any) {
    // exception catch handle
    res.status(500).json({ success: false, error: err.message });
  }
});

// Append new activities trace event to database logs
app.post('/api/logs', async (req, res) => {
  try {
    // connection verification check
    if (!isMongoConnected()) {
      // database offline error response
      return res.status(503).json({ success: false, message: 'Database offline' });
    }
    // extract trace narrative message string from body
    const { text } = req.body;
    // create new database instance of log schema model
    const item = new AuditLog({
      text,
      timestamp: new Date().toLocaleTimeString(),
    });
    // commits log document to MongoDB node
    await item.save();
    // returns registered trace logs details
    res.json({ success: true, data: item });
  } catch (err: any) {
    // exception catch handle
    res.status(500).json({ success: false, error: err.message });
  }
});

// Factory reset delete entire logged audits events from collection
app.delete('/api/logs', async (req, res) => {
  try {
    // connection verification check
    if (!isMongoConnected()) {
      // database offline error response
      return res.status(503).json({ success: false, message: 'Database offline' });
    }
    // deletes entire log documents inside collection
    await AuditLog.deleteMany({});
    // returns simple confirm success flag
    res.json({ success: true });
  } catch (err: any) {
    // exception catch handle
    res.status(500).json({ success: false, error: err.message });
  }
});

// PORT binding listening configuration trigger
app.listen(PORT, '0.0.0.0', () => {
  // console startup successful confirmation print
  console.log(`Softwallet ERP independent backend successfully running on port ${PORT}`);
});
