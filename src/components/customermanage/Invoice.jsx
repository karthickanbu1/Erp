import React, { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Edit, Trash2, X, ArrowLeft, Search, Filter, Download, ChevronDown, ChevronUp, User, FileText } from "lucide-react";
import TopNav from "../TopNav";

const BASE_URL = "http://127.0.0.1:8000/account";

const defaultInvoice = {
  customer: "",
  invoice_Date: new Date().toISOString().split("T")[0],
  Due_Date: "",
  payments_terms: "Immediate payment",
  journals: "",
  Status: "draft",
  lines: [
    { Product: "", Accounts: "", quantity: 1, price: 0, description: "", notes: "" },
  ],
};

export default function InvoicePage() {
  const [invoices, setInvoices] = useState([]);
  const [formData, setFormData] = useState(defaultInvoice);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [journals, setJournals] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [isLoading, setIsLoading] = useState(true);

  // Fetch invoices
  const fetchInvoices = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get(`${BASE_URL}/invoice_list/`);
      setInvoices(res.data);
    } catch (err) {
      console.error("Error fetching invoices:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch customers, products, accounts, journals
  const fetchExtras = async () => {
    try {
      const [custRes, prodRes, accRes, jourRes] = await Promise.all([
        axios.get(`${BASE_URL}/customer_details/`),
        axios.get(`${BASE_URL}/product_view/`),
        axios.get(`${BASE_URL}/account_details/`),
        axios.get(`${BASE_URL}/journal_details/`),
      ]);
      setCustomers(custRes.data);
      setProducts(prodRes.data);
      setAccounts(accRes.data);
      setJournals(jourRes.data);
    } catch (err) {
      console.error("Error fetching dropdown data:", err);
    }
  };

  useEffect(() => {
    fetchInvoices();
    fetchExtras();
  }, []);

  // Handle invoice form fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle line change
  const handleLineChange = (index, field, value) => {
    const updatedLines = [...formData.lines];
    updatedLines[index][field] = value;
    setFormData((prev) => ({ ...prev, lines: updatedLines }));
  };

  // Add / remove line
  const addLine = () => {
    setFormData((prev) => ({
      ...prev,
      lines: [...prev.lines, { Product: "", Accounts: "", quantity: 1, price: 0, description: "", notes: "" }],
    }));
  };
  const removeLine = (index) => {
    setFormData((prev) => ({
      ...prev,
      lines: prev.lines.filter((_, i) => i !== index),
    }));
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        lines: formData.lines.map((line) => ({
          Product: line.Product ? parseInt(line.Product) : null,
          Accounts: line.Accounts ? parseInt(line.Accounts) : null,
          quantity: parseFloat(line.quantity),
          price: parseFloat(line.price),
          description: line.description,
          notes: line.notes,
        })),
      };

      if (isEdit) {
        await axios.put(`${BASE_URL}/invoice_update/${formData.id}/`, payload);
        alert("Invoice updated successfully");
      } else {
        await axios.post(`${BASE_URL}/invoice_create/`, payload);
        alert("Invoice created successfully");
      }

      fetchInvoices();
      setFormData(defaultInvoice);
      setShowForm(false);
      setIsEdit(false);
    } catch (err) {
      console.error("Error saving invoice:", err.response?.data || err);
    }
  };

  const handleEdit = (invoice) => {
    setFormData(invoice);
    setShowForm(true);
    setIsEdit(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this invoice?")) return;
    try {
      await axios.delete(`${BASE_URL}/invoice_delete/${id}/`);
      alert("Invoice deleted successfully");
      fetchInvoices();
    } catch (err) {
      console.error("Error deleting invoice:", err);
    }
  };

  const resetForm = () => {
    setFormData(defaultInvoice);
    setShowForm(false);
    setIsEdit(false);
  };

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const sortedInvoices = React.useMemo(() => {
    let sortableItems = [...invoices];
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [invoices, sortConfig]);

  const filteredInvoices = sortedInvoices.filter(invoice => {
    const customer = customers.find(c => c.id === invoice.customer);
    const customerName = customer ? customer.name.toLowerCase() : "";
    const journal = journals.find(j => j.id === invoice.journals);
    const journalName = journal ? journal.name.toLowerCase() : "";
    
    return (
      customerName.includes(searchTerm.toLowerCase()) ||
      journalName.includes(searchTerm.toLowerCase()) ||
      invoice.Status.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.id.toString().includes(searchTerm)
    );
  });

  // Show the list view
  if (!showForm) {
    return (
      <div className="">
        <TopNav />
        
       

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="relative flex-1 max-w-lg">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search invoices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>
            
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-5 py-3 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-100 transition-colors">
                <Filter size={18} />
                Filter
              </button>
              <button className="flex items-center gap-2 px-5 py-3 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-100 transition-colors">
                <Download size={18} />
                Export
              </button>
              <button
                onClick={() => {
                  setFormData(defaultInvoice);
                  setShowForm(true);
                  setIsEdit(false);
                }}
                className="flex items-center gap-2 bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white px-5 py-3 rounded-xl shadow-lg transition-all font-medium"
              >
                <Plus size={18} /> Add Invoice
              </button>
            </div>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500"></div>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
              <table className="w-full">
                <thead className="bg-purple-50">
                  <tr>
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Invoice #</th>
                    <th 
                      className="p-4 text-left text-sm font-semibold text-gray-800 cursor-pointer"
                      onClick={() => handleSort('customer')}
                    >
                      <div className="flex items-center gap-1">
                        <span>Customer</span>
                        {sortConfig.key === 'customer' && (
                          sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                        )}
                      </div>
                    </th>
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Journal</th>
                    <th 
                      className="p-4 text-left text-sm font-semibold text-gray-800 cursor-pointer"
                      onClick={() => handleSort('invoice_Date')}
                    >
                      <div className="flex items-center gap-1">
                        <span>Date</span>
                        {sortConfig.key === 'invoice_Date' && (
                          sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                        )}
                      </div>
                    </th>
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Status</th>
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Total</th>
                    <th className="p-4 text-center text-sm font-semibold text-gray-800">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredInvoices.length > 0 ? (
                    filteredInvoices.map((inv) => {
                      const customer = customers.find((c) => c.id === inv.customer);
                      const journal = journals.find((j) => j.id === inv.journals);
                      const total = inv.lines.reduce(
                        (sum, line) =>
                          sum +
                          parseFloat(line.price || 0) * parseFloat(line.quantity || 0),
                        0
                      );

                      return (
                        <tr key={inv.id} className="hover:bg-purple-50 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center">
                              <div className="w-12 h-12 bg-gradient-to-br from-purple-300 to-indigo-300 rounded-full flex items-center justify-center mr-4">
                                <FileText size={20} className="text-white" />
                              </div>
                              <div>
                                <div className="font-bold text-gray-900">#{inv.id}</div>
                                <div className="text-sm text-gray-500 mt-1">{inv.invoice_Date}</div>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="font-bold text-gray-900">{customer?.name || "N/A"}</div>
                            <div className="text-sm text-gray-500">{customer?.email || ""}</div>
                          </td>
                          <td className="p-4 text-gray-900 font-medium">{journal?.name || "N/A"}</td>
                          <td className="p-4 text-gray-900 font-medium">{inv.invoice_Date}</td>
                          <td className="p-4">
                            <span
                              className={`px-3 py-1.5 rounded-full text-xs font-bold capitalize ${
                                inv.Status === "paid"
                                  ? "bg-green-100 text-green-800"
                                  : inv.Status === "draft"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {inv.Status}
                            </span>
                          </td>
                          <td className="p-4 font-bold text-gray-900">₹{total.toFixed(2)}</td>
                          <td className="p-4">
                            <div className="flex justify-center gap-3">
                              <button
                                onClick={() => handleEdit(inv)}
                                className="p-2.5 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-lg transition-colors"
                                title="Edit"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() => handleDelete(inv.id)}
                                className="p-2.5 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors"
                                title="Delete"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="7" className="text-center p-12 text-gray-500">
                        <div className="flex flex-col items-center justify-center">
                          <FileText size={64} strokeWidth={1} className="text-gray-300 mb-4" />
                          <p className="text-xl font-bold text-gray-900">No invoices found</p>
                          <p className="text-md mt-2">
                            {searchTerm ? 'Try adjusting your search or filter' : 'Get started by creating your first invoice'}
                          </p>
                          {!searchTerm && (
                            <button
                              onClick={() => {
                                setFormData(defaultInvoice);
                                setShowForm(true);
                                setIsEdit(false);
                              }}
                              className="mt-6 flex items-center gap-2 bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white px-5 py-3 rounded-xl transition-colors font-medium"
                            >
                              <Plus size={16} /> Add Invoice
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Show the full-page form view
  return (
    <div className="">
      <TopNav />
      
      {/* Header */}
      <div className="flex items-center justify-between mt-12 mb-2">
        <div className="flex items-center gap-4">
          <button
            onClick={resetForm}
            className="flex items-center gap-2  text-gray-600 hover:text-gray-900 transition-colors pl-8  p-2 rounded-lg hover:bg-gray-100"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">Back to Invoices</span>
          </button>
        </div>
        
      
        
        <div className="flex items-center gap-3">
          <button
            onClick={resetForm}
            className="px-5 py-3 mr-2 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-5 py-3 mr-8 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
          >
            <Plus size={18} />
            <span>{isEdit ? "Update Invoice" : "Create Invoice"}</span>
          </button>
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <form onSubmit={handleSubmit}>
          {/* Invoice Details Section */}
          <div className="mb-10">
            <h3 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-purple-100">Invoice Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 mb-2">Customer</label>
                <select
                  name="customer"
                  value={formData.customer}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  required
                >
                  <option value="">Select Customer</option>
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 mb-2">Journal</label>
                <select
                  name="journals"
                  value={formData.journals}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                >
                  <option value="">Select Journal</option>
                  {journals.map((j) => (
                    <option key={j.id} value={j.id}>
                      {j.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 mb-2">Invoice Date</label>
                <input
                  type="date"
                  name="invoice_Date"
                  value={formData.invoice_Date}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>
              
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 mb-2">Due Date</label>
                <input
                  type="date"
                  name="Due_Date"
                  value={formData.Due_Date}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>
              
              <div className="flex flex-col md:col-span-2">
                <label className="text-sm font-semibold text-gray-700 mb-2">Payment Terms</label>
                <select
                  name="payments_terms"
                  value={formData.payments_terms}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                >
                  <option value="Immediate payment">Immediate Payment</option>
                  <option value="15 Days">15 Days</option>
                  <option value="20 Days">20 Days</option>
                  <option value="30 Days">30 Days</option>
                  <option value="45 Days">45 Days</option>
                  <option value="End of following Month">End of following Month</option>
                </select>
              </div>
            </div>
          </div>

          {/* Invoice Lines Section */}
          <div className="border-t border-gray-200 mt-8 pt-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Invoice Lines</h3>
              <button
                type="button"
                onClick={addLine}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors font-medium"
              >
                <Plus size={18} /> Add Line
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
              <table className="w-full">
                <thead className="bg-purple-50">
                  <tr>
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Product</th>
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Account</th>
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Quantity</th>
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Price</th>
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Description</th>
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Notes</th>
                    <th className="p-4 text-center text-sm font-semibold text-gray-800">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {formData.lines.map((line, index) => (
                    <tr key={index} className="hover:bg-purple-50 transition-colors">
                      <td className="p-4">
                        <select
                          value={line.Product}
                          onChange={(e) =>
                            handleLineChange(index, "Product", e.target.value)
                          }
                          className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        >
                          <option value="">Select Product</option>
                          {products.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="p-4">
                        <select
                          value={line.Accounts}
                          onChange={(e) =>
                            handleLineChange(index, "Accounts", e.target.value)
                          }
                          className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        >
                          <option value="">Select Account</option>
                          {accounts.map((a) => (
                            <option key={a.id} value={a.id}>
                              {a.name}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="p-4">
                        <input
                          type="number"
                          value={line.quantity}
                          onChange={(e) =>
                            handleLineChange(index, "quantity", e.target.value)
                          }
                          className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                          placeholder="Qty"
                          min="1"
                          step="0.01"
                        />
                      </td>
                      <td className="p-4">
                        <input
                          type="number"
                          value={line.price}
                          onChange={(e) =>
                            handleLineChange(index, "price", e.target.value)
                          }
                          className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                          placeholder="Price"
                          min="0"
                          step="0.01"
                        />
                      </td>
                      <td className="p-4">
                        <input
                          type="text"
                          value={line.description}
                          onChange={(e) =>
                            handleLineChange(index, "description", e.target.value)
                          }
                          className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                          placeholder="Description"
                        />
                      </td>
                      <td className="p-4">
                        <input
                          type="text"
                          value={line.notes}
                          onChange={(e) =>
                            handleLineChange(index, "notes", e.target.value)
                          }
                          className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                          placeholder="Notes"
                        />
                      </td>
                      <td className="p-4">
                        <div className="flex justify-center">
                          <button
                            type="button"
                            onClick={() => removeLine(index)}
                            className="p-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors"
                            title="Remove Line"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}