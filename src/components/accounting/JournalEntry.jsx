import React, { useState, useEffect } from "react";
import axios from "axios";
import TopNav from "/src/components/TopNav.jsx";
import { Plus, Edit, Trash2, X, Search, Filter, Download, ChevronDown, ChevronUp, FileText, ArrowLeft, CheckSquare, Square, Type, Hash, Folder, List, Calendar, User, Tag, BookOpen } from "lucide-react";

const JournalPage = () => {
  const [view, setView] = useState("list");
  const [entries, setEntries] = useState([]);
  const [journals, setJournals] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [latestStatus, setLatestStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });

  const [formData, setFormData] = useState({
    journal: "",
    description: "",
    accountingDate: new Date().toISOString().split("T")[0],
    items: [{ account: "", partner: "", label: "", debit: 0, credit: 0 }],
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [journalRes, accountRes, entryRes] = await Promise.all([
          axios.get("http://127.0.0.1:8000/account/journal_list/"),
          axios.get("http://127.0.0.1:8000/account/account_list/"),
          axios.get("http://127.0.0.1:8000/account/journalentry_list/"),
        ]);
        setJournals(journalRes.data);
        setAccounts(accountRes.data);
        setEntries(entryRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
        alert("Failed to fetch data. Check backend URLs.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleAddLine = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { account: "", partner: "", label: "", debit: 0, credit: 0 }],
    });
  };

  const handleChangeItem = (index, field, value) => {
    const updatedItems = [...formData.items];
    updatedItems[index][field] = value;
    setFormData({ ...formData, items: updatedItems });
  };

  const handleSave = async (statusType) => {
    try {
      if (!formData.journal) return alert("Please select a Journal.");

      for (let i = 0; i < formData.items.length; i++) {
        if (!formData.items[i].account)
          return alert(`Please select an Account for item ${i + 1}.`);
      }

      const totalDebit = formData.items.reduce(
        (sum, i) => sum + (i.debit ? parseFloat(i.debit) : 0),
        0
      );
      const totalCredit = formData.items.reduce(
        (sum, i) => sum + (i.credit ? parseFloat(i.credit) : 0),
        0
      );

      if (statusType === "posted" && totalDebit !== totalCredit) {
        alert("Cannot post. Debit and Credit totals must be equal.");
        return;
      }

      const payload = {
        journal: parseInt(formData.journal),
        accounting_date: formData.accountingDate,
        description: formData.description?.trim() || "",
        status: statusType,
        items: formData.items.map((item) => ({
          account: parseInt(item.account),
          partner: item.partner?.trim() || null,
          label: item.label?.trim() || null,
          debit: item.debit ? parseFloat(item.debit) : 0,
          credit: item.credit ? parseFloat(item.credit) : 0,
        })),
      };

      const response = await axios.post(
        "http://127.0.0.1:8000/account/journalentry_create/",
        payload
      );

      alert("✅ Journal entry saved successfully!");
      setLatestStatus(response.data.status);
      setEntries([...entries, response.data]);

      setFormData({
        journal: "",
        description: "",
        accountingDate: new Date().toISOString().split("T")[0],
        items: [{ account: "", partner: "", label: "", debit: 0, credit: 0 }],
      });

      setView("list");
    } catch (err) {
      console.error("Failed to create journal entry:", err.response?.data || err.message);
      alert("Failed to create journal entry. See console for details.");
    }
  };

  const formatStatus = (status) => {
    if (!status) return "—";
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const sortedEntries = React.useMemo(() => {
    let sortableItems = [...entries];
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
  }, [entries, sortConfig]);

  const filteredEntries = sortedEntries.filter(
    (entry) => {
      const journalName = journals.find((j) => j.id === entry.journal)?.journal_name || "";
      const partners = entry.items?.map((item) => item.partner).filter(Boolean).join(", ") || "";
      
      return (
        journalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        partners.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (entry.reference || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.accounting_date.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
  );

  // Calculate totals for New Entry form
  const totalDebit = formData.items.reduce(
    (sum, item) => sum + (parseFloat(item.debit) || 0),
    0
  );
  const totalCredit = formData.items.reduce(
    (sum, item) => sum + (parseFloat(item.credit) || 0),
    0
  );

  // Show the form view
  if (view === "new") {
    return (
      <div className="">
        <TopNav />
        
        <div className="flex items-center justify-between mt-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setView("list")}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors pl-8 p-2 rounded-lg hover:bg-gray-100"
            >
              <ArrowLeft size={21} />
              <span className="font-medium">Back to Journal Entries</span>
            </button>
          </div>
          
          <div className="flex items-center">
            <button
              onClick={() => setView("list")}
              className="px-5 py-3 mr-3 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => handleSave("Draft")}
              className="px-5 py-3 mr-3 rounded-xl bg-gray-600 text-white font-medium hover:bg-gray-700 transition-colors"
            >
              Save as Draft
            </button>
            <button
              onClick={() => handleSave("posted")}
              className="px-5 py-3 mr-8 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 text-white font-medium hover:from-purple-600 hover:to-indigo-700 transition-colors flex items-center gap-2"
            >
              <Plus size={18} />
              <span>Post Entry</span>
            </button>
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mt-6">
          <div className="mb-10">
            <h3 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-purple-100">Journal Entry Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {/* Journal Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Journal *</label>
                <select
                  value={formData.journal}
                  onChange={(e) => setFormData({ ...formData, journal: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  required
                >
                  <option value="">Select Journal</option>
                  {journals.map((j) => (
                    <option key={j.id} value={j.id}>
                      {j.journal_name}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Accounting Date */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Accounting Date *</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="date"
                    value={formData.accountingDate}
                    onChange={(e) => setFormData({ ...formData, accountingDate: e.target.value })}
                    className="w-full border border-gray-300 rounded-xl p-3 pl-12 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    required
                  />
                </div>
              </div>

              {/* Description */}
              <div className="col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="Enter journal entry description"
                />
              </div>
            </div>
          </div>

          {/* Journal Items Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900 pb-2 border-b-2 border-purple-100">Journal Items</h3>
              <button
                onClick={handleAddLine}
                className="flex items-center gap-2 text-purple-600 hover:text-purple-800 font-medium"
              >
                <Plus size={18} />
                Add Line
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
              <table className="w-full">
                <thead className="bg-purple-50">
                  <tr>
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Account *</th>
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Partner</th>
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Label</th>
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Debit</th>
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Credit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {formData.items.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4">
                        <select
                          value={item.account}
                          onChange={(e) => handleChangeItem(idx, "account", e.target.value)}
                          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                          required
                        >
                          <option value="">Select Account</option>
                          {accounts.map((acc) => (
                            <option key={acc.id} value={acc.id}>
                              {acc.name} ({acc.code})
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="p-4">
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                          <input
                            type="text"
                            value={item.partner}
                            onChange={(e) => handleChangeItem(idx, "partner", e.target.value)}
                            className="w-full border border-gray-300 rounded-lg p-2 pl-10 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            placeholder="Partner"
                          />
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="relative">
                          <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                          <input
                            type="text"
                            value={item.label}
                            onChange={(e) => handleChangeItem(idx, "label", e.target.value)}
                            className="w-full border border-gray-300 rounded-lg p-2 pl-10 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            placeholder="Label"
                          />
                        </div>
                      </td>
                      <td className="p-4">
                        <input
                          type="number"
                          value={item.debit}
                          onChange={(e) => handleChangeItem(idx, "debit", e.target.value)}
                          className="w-full border border-gray-300 rounded-lg p-2 text-right focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                          placeholder="0.00"
                          min="0"
                          step="0.01"
                        />
                      </td>
                      <td className="p-4">
                        <input
                          type="number"
                          value={item.credit}
                          onChange={(e) => handleChangeItem(idx, "credit", e.target.value)}
                          className="w-full border border-gray-300 rounded-lg p-2 text-right focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                          placeholder="0.00"
                          min="0"
                          step="0.01"
                        />
                      </td>
                    </tr>
                  ))}
                  
                  {/* Totals Row */}
                  <tr className="bg-gray-50 font-bold border-t-2 border-gray-300">
                    <td className="p-4 text-center text-gray-700" colSpan={3}>
                      Grand Total
                    </td>
                    <td className="p-4 text-right text-green-600 text-lg">
                      {totalDebit.toFixed(2)}
                    </td>
                    <td className="p-4 text-right text-red-600 text-lg">
                      {totalCredit.toFixed(2)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            {totalDebit !== totalCredit && (
              <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                <p className="text-yellow-700 font-medium">
                  ⚠️ Debit and Credit totals don't match ({totalDebit.toFixed(2)} vs {totalCredit.toFixed(2)}). 
                  Entry can only be saved as Draft.
                </p>
              </div>
            )}
          </div>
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
              placeholder="Search journal entries..."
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
            
            <button
              onClick={() => setView("new")}
              className="flex items-center gap-2 bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white px-5 py-3 rounded-xl shadow-lg transition-all font-medium"
            >
              <Plus size={18} /> New Entry
            </button>
          </div>
        </div>

        {latestStatus && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
            <div className="flex items-center gap-2">
              <BookOpen size={20} className="text-blue-600" />
              <span className="font-semibold text-blue-800">Latest Entry Status:</span>
              <span className={`px-3 py-1 rounded-full text-sm font-bold capitalize ${
                latestStatus === "posted" ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-700"
              }`}>
                {formatStatus(latestStatus)}
              </span>
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500"></div>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
            <table className="w-full">
              <thead className="bg-purple-50">
                <tr>
                  <th 
                    className="p-4 text-left text-sm font-semibold text-gray-800 cursor-pointer"
                    onClick={() => handleSort('accounting_date')}
                  >
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>Date</span>
                      {sortConfig.key === 'accounting_date' && (
                        sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                      )}
                    </div>
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-800">
                    <div className="flex items-center gap-1">
                      <User size={16} />
                      <span>Partner(s)</span>
                    </div>
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-800">Reference</th>
                  <th 
                    className="p-4 text-left text-sm font-semibold text-gray-800 cursor-pointer"
                    onClick={() => handleSort('journal')}
                  >
                    <div className="flex items-center gap-1">
                      <BookOpen size={16} />
                      <span>Journal</span>
                      {sortConfig.key === 'journal' && (
                        sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                      )}
                    </div>
                  </th>
                  <th className="p-4 text-right text-sm font-semibold text-gray-800">Total</th>
                  <th className="p-4 text-center text-sm font-semibold text-gray-800">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredEntries.length > 0 ? (
                  filteredEntries.map((entry, idx) => {
                    const journalName = journals.find((j) => j.id === entry.journal)?.journal_name || entry.journal;
                    const partners = entry.items?.map((item) => item.partner).filter(Boolean).join(", ") || "—";
                    const entryTotalDebit = entry.items.reduce((sum, item) => sum + parseFloat(item.debit || 0), 0);
                    const entryTotalCredit = entry.items.reduce((sum, item) => sum + parseFloat(item.credit || 0), 0);
                    const total = Math.max(entryTotalDebit, entryTotalCredit);

                    return (
                      <tr key={idx} className="hover:bg-purple-50 transition-colors">
                        <td className="p-4 font-medium text-gray-900">{entry.accounting_date}</td>
                        <td className="p-4">
                          <div className="text-sm text-gray-600 line-clamp-1">{partners}</div>
                        </td>
                        <td className="p-4 text-gray-600">{entry.reference || "—"}</td>
                        <td className="p-4">
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-gradient-to-br from-purple-300 to-purple-400 rounded-full flex items-center justify-center mr-3">
                              <BookOpen size={16} className="text-white" />
                            </div>
                            <div className="font-medium text-gray-900">{journalName}</div>
                          </div>
                        </td>
                        <td className="p-4 text-right font-bold text-gray-900">${total.toFixed(2)}</td>
                        <td className="p-4">
                          <div className="flex justify-center">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${
                              entry.status === "posted" 
                                ? "bg-green-100 text-green-800" 
                                : "bg-gray-200 text-gray-700"
                            }`}>
                              {formatStatus(entry.status)}
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center p-12 text-gray-500">
                      <div className="flex flex-col items-center justify-center">
                        <Folder size={64} strokeWidth={1} className="text-gray-300 mb-4" />
                        <p className="text-xl font-bold text-gray-900">No journal entries found</p>
                        <p className="text-md mt-2">
                          {searchTerm ? 'Try adjusting your search or filter' : 'Get started by creating your first journal entry'}
                        </p>
                        {!searchTerm && (
                          <button
                            onClick={() => setView("new")}
                            className="mt-6 flex items-center gap-2 bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white px-5 py-3 rounded-xl transition-colors font-medium"
                          >
                            <Plus size={16} /> New Entry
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

export default JournalPage;