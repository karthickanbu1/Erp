import React, { useState, useEffect } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import TopNav from "/src/components/TopNav.jsx";
import { Plus, Edit, Trash2, X, Search, Filter, Download, ChevronDown, ChevronUp, FileText, ArrowLeft, CheckSquare, Square, Type, Hash, Folder, List } from "lucide-react";

const API_URL = import.meta.env.VITE_REACT_APP_API_URL;

const accountTypes = [
  { label: "ASSET", value: "ASSET" },
  { label: "LIABILITY", value: "LIABILITY" },
  { label: "EQUITY", value: "EQUITY" },
  { label: "INCOME", value: "INCOME" },
  { label: "EXPENSE", value: "EXPENSE" },
];

const ChartOfAccounts = () => {
  const [accounts, setAccounts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    code: "",
    name: "",
    account_Type: "",
    category: "",
    description: "",
    parent: ""
  });
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [selectedAccountId, setSelectedAccountId] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get(`${API_URL}/account/account_list/`);
      const accountsWithParentName = res.data.map((acc) => {
        const parentAcc = res.data.find((a) => a.id === acc.parent);
        return { 
          ...acc, 
          parent_name: parentAcc ? parentAcc.name : "—",
          id: acc.id || acc.code
        };
      });
      setAccounts(accountsWithParentName);
    } catch (err) {
      console.error("Error fetching accounts:", err);
      alert("Failed to fetch accounts.");
    } finally {
      setIsLoading(false);
    }
  };

  // Validate form
  const validateForm = () => {
    const errors = {};
    if (!formData.code.trim()) errors.code = "Account code is required";
    if (!formData.name.trim()) errors.name = "Account name is required";
    if (!formData.account_Type) errors.account_Type = "Account type is required";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  // Handle create/update
  const handleSave = async () => {
    if (!validateForm()) return;

    try {
      if (formData.id) {
        // Update
        await axios.put(`${API_URL}/account/account_update/${formData.id}/`, formData);
        alert("✅ Account updated successfully!");
      } else {
        // Create
        await axios.post(`${API_URL}/account/account_create/`, formData);
        alert("✅ Account created successfully!");
      }
      setFormData({
        id: null,
        code: "",
        name: "",
        account_Type: "",
        category: "",
        description: "",
        parent: ""
      });
      setShowForm(false);
      fetchAccounts();
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Failed to save account.");
    }
  };

  // Edit account
  const handleEdit = (account) => {
    setFormData(account);
    setShowForm(true);
    setFormErrors({});
    setDropdownOpen(false);
  };

  // Delete account
  const handleDelete = async (id) => {
    if (!id) return;
    if (window.confirm("Are you sure you want to delete this account?")) {
      try {
        await axios.delete(`${API_URL}/account/Account_deleted/${id}/`);
        alert("✅ Account deleted successfully!");
        setSelectedAccountId(null);
        fetchAccounts();
      } catch (err) {
        console.error(err);
        alert("Failed to delete account.");
      }
    }
    setDropdownOpen(false);
  };

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const sortedAccounts = React.useMemo(() => {
    let sortableItems = [...accounts];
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
  }, [accounts, sortConfig]);

  const filteredAccounts = sortedAccounts.filter(
    (acc) => 
      acc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      acc.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      acc.account_Type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExportCSV = () => {
    if (!selectedAccountId) return;
    const acc = accounts.find((a) => a.id === selectedAccountId);
    const headers = Object.keys(acc).join(",");
    const values = Object.values(acc).join(",");
    const csvContent = `${headers}\n${values}`;
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Account_${acc.id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setDropdownOpen(false);
  };

  const handleExportPDF = () => {
    if (!selectedAccountId) return;
    const acc = accounts.find((a) => a.id === selectedAccountId);
    const doc = new jsPDF();
    doc.text("Account Details", 10, 10);
    let y = 20;
    Object.entries(acc).forEach(([key, value]) => {
      doc.text(`${key}: ${value}`, 10, y);
      y += 10;
    });
    doc.save(`Account_${acc.id}.pdf`);
    setDropdownOpen(false);
  };

  // Show the form view
  if (showForm) {
    return (
      <div className="">
        <TopNav />
        
        <div className="flex items-center justify-between mt-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowForm(false)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors pl-8 p-2 rounded-lg hover:bg-gray-100"
            >
              <ArrowLeft size={21} />
              <span className="font-medium">Back to Accounts</span>
            </button>
          </div>
          
          <div className="flex items-center">
            <button
              onClick={() => setShowForm(false)}
              className="px-5 py-3 mr-3 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-3 mr-8 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <Plus size={18} />
              <span>{formData.id ? "Update Account" : "Create Account"}</span>
            </button>
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
            {/* Account Details Section */}
            <div className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-purple-100">Account Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                {/* Account Code */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Account Code *</label>
                  <input
                    type="text"
                    name="code"
                    value={formData.code}
                    onChange={handleChange}
                    className={`w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${
                      formErrors.code ? 'border-red-500 bg-red-50' : ''
                    }`}
                    placeholder="Enter account code"
                    required
                  />
                  {formErrors.code && (
                    <p className="text-red-500 text-sm mt-2">{formErrors.code}</p>
                  )}
                </div>
                
                {/* Account Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Account Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${
                      formErrors.name ? 'border-red-500 bg-red-50' : ''
                    }`}
                    placeholder="Enter account name"
                    required
                  />
                  {formErrors.name && (
                    <p className="text-red-500 text-sm mt-2">{formErrors.name}</p>
                  )}
                </div>

                {/* Account Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Account Type *</label>
                  <select
                    name="account_Type"
                    value={formData.account_Type}
                    onChange={handleChange}
                    className={`w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${
                      formErrors.account_Type ? 'border-red-500 bg-red-50' : ''
                    }`}
                    required
                  >
                    <option value="">Select Type</option>
                    {accountTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                  {formErrors.account_Type && (
                    <p className="text-red-500 text-sm mt-2">{formErrors.account_Type}</p>
                  )}
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="Enter category"
                  />
                </div>

                {/* Parent Account */}
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Parent Account</label>
                  <select
                    name="parent"
                    value={formData.parent || ""}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  >
                    <option value="">— No Parent —</option>
                    {accounts.map((acc) => (
                      <option key={acc.id} value={acc.id}>
                        {acc.name} ({acc.code})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Description */}
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                    placeholder="Describe this account..."
                  />
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Show the list view
  return (
    <div className="">
      <TopNav />
      
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-lg">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search accounts..."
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
            
            {selectedAccountId && (
              <div className="relative">
                <button
                  className="flex items-center gap-2 px-5 py-3 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                >
                  <Download size={18} />
                  Export
                  <ChevronDown size={16} />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-xl border border-gray-200 z-10">
                    <button
                      onClick={handleExportCSV}
                      className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                    >
                      <FileText size={16} />
                      Export CSV
                    </button>
                    <button
                      onClick={handleExportPDF}
                      className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                    >
                      <FileText size={16} />
                      Export PDF
                    </button>
                  </div>
                )}
              </div>
            )}
            
            <button
              onClick={() => {
                setFormData({
                  id: null,
                  code: "",
                  name: "",
                  account_Type: "",
                  category: "",
                  description: "",
                  parent: ""
                });
                setShowForm(true);
              }}
              className="flex items-center gap-2 bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white px-5 py-3 rounded-xl shadow-lg transition-all font-medium"
            >
              <Plus size={18} /> Add Account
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
                  <th className="p-4 text-left text-sm font-semibold text-gray-800 w-12">
                    <input
                      type="checkbox"
                      checked={selectedAccountId !== null}
                      onChange={() => setSelectedAccountId(selectedAccountId === null ? accounts[0]?.id : null)}
                      className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                    />
                  </th>
                  <th 
                    className="p-4 text-left text-sm font-semibold text-gray-800 cursor-pointer"
                    onClick={() => handleSort('code')}
                  >
                    <div className="flex items-center gap-1">
                      <Hash size={16} />
                      <span>Code</span>
                      {sortConfig.key === 'code' && (
                        sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                      )}
                    </div>
                  </th>
                  <th 
                    className="p-4 text-left text-sm font-semibold text-gray-800 cursor-pointer"
                    onClick={() => handleSort('name')}
                  >
                    <div className="flex items-center gap-1">
                      <Type size={16} />
                      <span>Name</span>
                      {sortConfig.key === 'name' && (
                        sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                      )}
                    </div>
                  </th>
                  <th 
                    className="p-4 text-left text-sm font-semibold text-gray-800 cursor-pointer"
                    onClick={() => handleSort('account_Type')}
                  >
                    <div className="flex items-center gap-1">
                      <List size={16} />
                      <span>Type</span>
                      {sortConfig.key === 'account_Type' && (
                        sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                      )}
                    </div>
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-800">Category</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-800">Parent</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-800">Description</th>
                  <th className="p-4 text-center text-sm font-semibold text-gray-800">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredAccounts.length > 0 ? (
                  filteredAccounts.map((acc) => (
                    <tr key={acc.id} className={`hover:bg-purple-50 transition-colors ${
                      selectedAccountId === acc.id ? 'bg-blue-50' : ''
                    }`}>
                      <td className="p-4">
                        <input
                          type="checkbox"
                          checked={selectedAccountId === acc.id}
                          onChange={() => setSelectedAccountId(selectedAccountId === acc.id ? null : acc.id)}
                          className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                        />
                      </td>
                      <td className="p-4">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-300 to-blue-400 rounded-full flex items-center justify-center mr-3">
                            <Hash size={16} className="text-white" />
                          </div>
                          <div className="font-bold text-gray-900">{acc.code}</div>
                        </div>
                      </td>
                      <td className="p-4 font-medium text-gray-900">{acc.name}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${
                          acc.account_Type === 'ASSET' ? 'bg-green-100 text-green-800' :
                          acc.account_Type === 'LIABILITY' ? 'bg-red-100 text-red-800' :
                          acc.account_Type === 'EQUITY' ? 'bg-blue-100 text-blue-800' :
                          acc.account_Type === 'INCOME' ? 'bg-purple-100 text-purple-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          {acc.account_Type.toLowerCase()}
                        </span>
                      </td>
                      <td className="p-4 text-gray-600">{acc.category || "—"}</td>
                      <td className="p-4 text-gray-600">{acc.parent_name}</td>
                      <td className="p-4">
                        <div className="text-sm text-gray-500 line-clamp-1">{acc.description || "No description"}</div>
                      </td>
                      <td className="p-4">
                        <div className="flex justify-center gap-3">
                          <button
                            onClick={() => handleEdit(acc)}
                            className="p-2.5 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(acc.id)}
                            className="p-2.5 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="text-center p-12 text-gray-500">
                      <div className="flex flex-col items-center justify-center">
                        <Folder size={64} strokeWidth={1} className="text-gray-300 mb-4" />
                        <p className="text-xl font-bold text-gray-900">No accounts found</p>
                        <p className="text-md mt-2">
                          {searchTerm ? 'Try adjusting your search or filter' : 'Get started by adding your first account'}
                        </p>
                        {!searchTerm && (
                          <button
                            onClick={() => {
                              setFormData({
                                id: null,
                                code: "",
                                name: "",
                                account_Type: "",
                                category: "",
                                description: "",
                                parent: ""
                              });
                              setShowForm(true);
                            }}
                            className="mt-6 flex items-center gap-2 bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white px-5 py-3 rounded-xl transition-colors font-medium"
                          >
                            <Plus size={16} /> Add Account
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
};

export default ChartOfAccounts;