// React and useState hooks are imported for local states variables management
import React, { useState } from 'react';
// Essential icons are loaded from lucide-react for the inventory designs
import {
  Package,
  Search,
  Plus,
  Layers,
  Archive,
  RefreshCcw,
} from 'lucide-react';

// InventoryView component definition
export default function InventoryView({
  role,             // Dynamic privilege clearance role code
  inventory = [],   // Cached physical stocks inventory list
  onRestockItem,    // Callback to replenish inventory stock level
  onAddNewItem      // Callback to add a new physical item entry
}) {
  // Search text lookups local state
  const [searchTerm, setSearchTerm] = useState('');
  // Dropdown classification category selector filter
  const [categoryFilter, setCategoryFilter] = useState('All');
  
  // Custom rapid restock quantities per-row local state
  const [customRestockAmounts, setCustomRestockAmounts] = useState({});

  // New Material name form input state
  const [itemName, setItemName] = useState('');
  // New Material barcode SKU identifier input state
  const [itemSku, setItemSku] = useState('');
  // New Material classification zone category state
  const [itemCategory, setItemCategory] = useState('Processors');
  // New Material starting quantity level input state
  const [itemQuantity, setItemQuantity] = useState('');
  // New Material unit cost pricing input state
  const [itemPrice, setItemPrice] = useState('');
  // New Material warning threshold count input state
  const [itemThreshold, setItemThreshold] = useState('10');

  // Submit form handler for catalog additions registration
  const handleAddNewItemSubmit = (e) => {
    // Prevents default page reloading behavior
    e.preventDefault();
    // Verification checks verify fields are filled
    if (!itemName.trim() || !itemSku.trim() || !itemQuantity || !itemPrice) return;

    // Dispatches new catalog item parameters to core App.jsx
    onAddNewItem({
      name: itemName,
      sku: itemSku,
      category: itemCategory,
      quantity: parseInt(itemQuantity, 10),
      unit: 'units',
      price: parseFloat(itemPrice),
      lowStockThreshold: parseInt(itemThreshold, 10),
    });

    // Flushes form fields back to default blank states
    setItemName('');
    setItemSku('');
    setItemQuantity('');
    setItemPrice('');
    setItemThreshold('10');
  };

  // Click handler for rapid stock level increments
  const handleCustomRestock = (id) => {
    // Unpacks custom row input multiplier
    const amtStr = customRestockAmounts[id];
    // Decodes amount or defaults to 50
    const amt = amtStr ? parseInt(amtStr, 10) : 50;
    // Verification checks check for valid numeric positive amount
    if (isNaN(amt) || amt <= 0) return;

    // Triggers replenishment callback on core App.jsx
    onRestockItem(id, amt);
    
    // Flushes row input state back to blank
    setCustomRestockAmounts((prev) => ({
      ...prev,
      [id]: '',
    }));
  };

  // Computes unique list of material category groupings
  const categories = ['All', ...Array.from(new Set(inventory.map((item) => item.category)))];

  // Computes filtered inventory list matching search lookup and classification category
  const filteredInventory = inventory.filter((item) => {
    // String matching matches item names or SKU identifiers
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchTerm.toLowerCase());
    // Dropdown matching matches category value
    const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
    // Returns evaluation matches
    return matchesSearch && matchesCategory;
  });

  return (
    // Grid layout splitting catalog table left (3 cols) and forms drawer right (1 col)
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      
      {/* LEFT COLUMN: ACTIVE STOCK CATALOG DATA TABLE GRID (Cols 3) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs lg:col-span-3">
        
        {/* Header controls wrapping search bar and category selector dropdown */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-150">
          <div>
            <h3 className="font-bold text-slate-800 text-sm">Industrial Materials Catalog</h3>
            <p className="text-xs text-slate-400">Physical stock audits across central warehousing zones</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            
            {/* Search lookup bar */}
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <Search className="h-3.5 w-3.5" />
              </span>
              <input
                type="text"
                placeholder="Search Item name or SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8.5 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-250 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-600 w-full sm:w-48"
              />
            </div>

            {/* Classification category selector dropdown */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-250 rounded-lg focus:outline-none cursor-pointer text-slate-700"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'All categories' : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Inventory catalog table wrapper */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs divide-y divide-slate-100">
            <thead>
              <tr className="text-slate-450 uppercase font-bold tracking-wider font-sans text-[10px] bg-slate-50/50">
                <th className="py-3 px-4 rounded-l-lg">Material / SKU</th>
                <th className="py-3 px-4">Warehouse Zone</th>
                <th className="py-3 px-4">Physical Stock Level</th>
                <th className="py-3 px-4">Unit Asset Valuation</th>
                <th className="py-3 px-4">Log Status</th>
                <th className="py-3 px-4 rounded-r-lg text-right">Rapid Restock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150">
              {/* Checks whether filtered catalog list contains records */}
              {filteredInventory.length === 0 ? (
                // Empty stock catalog fallback visual layout
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center space-y-2 py-4">
                      {/* Empty stock packet icon visual */}
                      <Package className="h-8 w-8 text-slate-300" />
                      <p className="font-semibold text-slate-500">No records found. Click 'Add New' to insert data</p>
                      <p className="text-[11px] text-slate-400">Register new physical components using the Storage Manifest Registration panel to start.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                // Loops through filtered catalog items list and renders row entries
                filteredInventory.map((item) => {
                  // Computes low stock indicator state matching thresholds
                  const isLow = item.quantity <= item.lowStockThreshold;
                  
                  return (
                    <tr
                      key={item.id}
                      className={`hover:bg-slate-50/50 transition-colors ${
                        isLow ? 'bg-red-50/10 hover:bg-red-50/20' : ''
                      }`}
                    >
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-805 font-sans">{item.name}</div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-[10px] text-slate-400 font-mono">{item.sku}</span>
                          <span className="text-[9.5px] text-slate-400">• ID: {item.id}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-sans text-slate-550 font-medium select-none">
                        {item.category}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-col">
                          {/* Stock level value and units with dynamic colored warning states */}
                          <span className={`font-mono font-bold text-sm ${isLow ? 'text-red-600' : 'text-slate-800'}`}>
                            {item.quantity}{' '}
                            <span className="text-[11px] font-sans font-normal text-slate-455">
                              {item.unit}
                            </span>
                          </span>
                          {/* Displays minimum warning threshold level */}
                          <span className="text-[9.5px] text-slate-400 mt-0.5">
                            Min Threshold: {item.lowStockThreshold}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-mono">
                        <div className="font-semibold text-slate-805">${item.price.toLocaleString()}</div>
                        {/* Computes total asset valuation for single catalog item */}
                        <div className="text-[9px] text-slate-400">
                          Total: ${(item.quantity * item.price).toLocaleString()}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        {/* Colored warning indicators for critical or satisfactory stocks */}
                        {isLow ? (
                          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-150 font-semibold text-[9.5px] animate-pulse select-none">
                            <span className="h-1.5 w-1.5 rounded-full bg-red-650"></span>
                            CRITICAL LOW
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-150 font-semibold text-[9.5px] select-none">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                            Satisfactory
                          </div>
                        )}
                        {/* Timestamp of last stock modification */}
                        <p className="text-[9.5px] text-slate-400 mt-1 font-mono">{item.lastUpdated}</p>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center gap-1 justify-end">
                          {/* Row numeric input for custom rapid restock amounts */}
                          <input
                            type="number"
                            placeholder="50"
                            value={customRestockAmounts[item.id] || ''}
                            onChange={(e) =>
                              setCustomRestockAmounts((prev) => ({
                                ...prev,
                                [item.id]: e.target.value,
                              }))
                            }
                            className="w-10 text-center py-1 text-[11px] bg-slate-50 border border-slate-205 rounded focus:outline-none focus:ring-1 focus:ring-indigo-600 font-mono"
                            title="Restock multiplier count"
                          />
                          {/* Instant inline increment replenish action button */}
                          <button
                            onClick={() => handleCustomRestock(item.id)}
                            className={`p-1 rounded cursor-pointer transition-colors border ${
                              isLow
                                ? 'bg-indigo-600 text-white border-indigo-650 hover:bg-indigo-700'
                                : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                            }`}
                            title={`Restock ${customRestockAmounts[item.id] || '50'} units`}
                          >
                            <RefreshCcw className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* RIGHT COLUMN: REHYDRATION WAREHOUSE STORAGE FORM DRAWER */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between">
        
        {role === 'Employee' ? (
          // View-Only blocked info alert card for restricted security clearances
          <div className="h-full flex flex-col justify-between">
            <div className="text-center p-6 bg-slate-50 rounded-xl border border-slate-200">
              <Archive className="h-10 w-10 text-slate-400 mx-auto mb-3" />
              <h4 className="font-bold text-slate-700 text-sm">Read-Only Catalog Mode</h4>
              <p className="text-xs text-slate-500 leading-relaxed mt-2 font-sans">
                Operator credentials restrict physical catalog additions. Stock replenishment is active via the instant inline trigger buttons.
              </p>
              
              <div className="mt-4 p-3.5 bg-slate-100 rounded-lg text-left border border-slate-150 font-mono text-[10px] text-slate-500">
                <p className="font-bold uppercase tracking-wider text-slate-655 font-sans">WORKSPACE PRIVILEGE DATA</p>
                <p className="mt-1">• Materials list addition: Manager, Admin</p>
                <p>• Inline replenish trigger: Active for all</p>
              </div>
            </div>

            {/* Explanation status panel footer */}
            <div className="mt-10 p-4 border-t border-slate-100 text-xs text-slate-400">
              <p className="text-center font-semibold text-[11px] text-slate-500">
                💡 Tip: Use the dynamic credential selector at Settings to adjust role permissions.
              </p>
            </div>
          </div>
        ) : (
          // Storage manifest registration form layout for authorized personnel
          <form onSubmit={handleAddNewItemSubmit} className="space-y-4 h-full flex flex-col justify-between">
            <div className="space-y-3.5">
              <div>
                <h3 className="font-bold text-slate-805 text-sm flex items-center gap-2">
                  <Layers className="h-4.5 w-4.5 text-indigo-655" />
                  Storage Manifest Registration
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Register new physical hardware catalog items</p>
              </div>

              {/* Material full item name text input */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1">
                  MATERIAL INTENT NAME
                </label>
                <input
                  type="text"
                  placeholder="e.g. Copper Superconductors"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-250 p-2.5 rounded-lg focus:outline-none"
                  required
                />
              </div>

              {/* Material barcode SKU identifier text input */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1">
                  STOCKING SKU IDENTIFIER
                </label>
                <input
                  type="text"
                  placeholder="e.g. CS-992-COP"
                  value={itemSku}
                  onChange={(e) => setItemSku(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-250 p-2.5 rounded-lg focus:outline-none font-mono"
                  required
                />
              </div>

              {/* Grid section splitting quantities inputs and threshold limits */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 mb-1">
                    STARTING STOCK
                  </label>
                  <input
                    type="number"
                    placeholder="25"
                    value={itemQuantity}
                    onChange={(e) => setItemQuantity(e.target.value)}
                    className="w-full text-xs bg-slate-50 border border-slate-250 p-2.5 rounded-lg focus:outline-none font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 mb-1">
                    MIN RANGE THRESHOLD
                  </label>
                  <input
                    type="number"
                    placeholder="10"
                    value={itemThreshold}
                    onChange={(e) => setItemThreshold(e.target.value)}
                    className="w-full text-xs bg-slate-50 border border-slate-250 p-2.5 rounded-lg focus:outline-none font-mono"
                    required
                  />
                </div>
              </div>

              {/* Material unit cost pricing input */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1">
                  UNIT COST PRICE (USD)
                </label>
                <input
                  type="number"
                  placeholder="250.00"
                  value={itemPrice}
                  onChange={(e) => setItemPrice(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-250 p-2.5 rounded-lg focus:outline-none font-mono"
                  required
                />
              </div>

              {/* Classification category dropdown selection options */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1">
                  WAREHOUSE CATEGORIZATION
                </label>
                <select
                  value={itemCategory}
                  onChange={(e) => setItemCategory(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-250 p-2.5 rounded-lg cursor-pointer text-slate-700"
                >
                  <option value="Processors">Processors</option>
                  <option value="Consumables">Consumables</option>
                  <option value="Networking">Networking</option>
                  <option value="Hardware Relays">Hardware Relays</option>
                  <option value="Actuators">Actuators</option>
                </select>
              </div>
            </div>

            {/* Submit manifest registration submit button */}
            <div className="border-t border-slate-100 pt-4 mt-8">
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Register Warehouse Load</span>
              </button>
            </div>
          </form>
        )}

      </div>

    </div>
  );
}
