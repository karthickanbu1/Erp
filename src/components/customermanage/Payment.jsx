/*import React, { useState } from "react";
import TopNav from "../TopNav";
import {
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  List,
  LayoutGrid,
  Paperclip,
  Users,
  Clock,
} from "lucide-react";

const Payment = () => {
  const [view, setView] = useState("list"); // "list" or "form"

  // sample payments data
  const [payments] = useState([
    {
      id: 1,
      date: "16/09/2025",
      number: "PAY00001",
      journal: "Bank",
      method: "Manual Payment",
      customer: "dsadsa",
      amount: "₹ 0.00",
      state: "In Process",
    },
  ]);

  // form state for new/edit
  const [formData, setFormData] = useState({
    id: null,
    type: "receive", // send | receive
    customer: "",
    amount: "₹ 0.00",
    date: "16/09/2025",
    memo: "",
    journal: "Bank",
    method: "Manual Payment",
    companyBankAccount: "",
  });

  const openNew = () => {
    setFormData({
      id: null,
      type: "receive",
      customer: "",
      amount: "₹ 0.00",
      date: "16/09/2025",
      memo: "",
      journal: "Bank",
      method: "Manual Payment",
      companyBankAccount: "",
    });
    setView("form");
  };

  const openExisting = (p) => {
    setFormData({
      id: p.id,
      type: "receive",
      customer: p.customer,
      amount: p.amount,
      date: p.date,
      memo: "",
      journal: p.journal,
      method: p.method,
      companyBankAccount: "",
    });
    setView("form");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav />

      {view === "list" ? (
        <>
          {/* Header 
          <div className="flex justify-between items-center p-4 border-b bg-white">
            <div className="flex items-center gap-3">
              <button
                onClick={openNew}
                className="px-4 py-2 bg-purple-800 text-white rounded-md text-sm font-medium"
              >
                New
              </button>
              <h1 className="text-lg font-semibold">Customer Payments</h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center border rounded-md px-3 py-1 bg-white">
                <Search className="w-4 h-4 text-gray-500" />
                <input
                  className="ml-2 outline-none text-sm"
                  placeholder="Search..."
                  type="text"
                />
              </div>
              <button className="p-2 border rounded-md bg-white">
                <Filter className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Table 
          <div className="p-4">
            <div className="bg-white rounded-md shadow-sm overflow-hidden">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-100 text-gray-600">
                  <tr>
                    <th className="px-4 py-3 text-left">
                      <input type="checkbox" />
                    </th>
                    <th className="px-4 py-3 text-left">Date</th>
                    <th className="px-4 py-3 text-left">Number</th>
                    <th className="px-4 py-3 text-left">Journal</th>
                    <th className="px-4 py-3 text-left">Payment Method</th>
                    <th className="px-4 py-3 text-left">Customer</th>
                    <th className="px-4 py-3 text-left">Amount</th>
                    <th className="px-4 py-3 text-left">State</th>
                  </tr>
                </thead>

                <tbody>
                  {payments.map((p) => (
                    <tr
                      key={p.id}
                      className="border-t hover:bg-gray-50 cursor-pointer"
                      onClick={() => openExisting(p)}
                    >
                      <td className="px-4 py-3">
                        <input type="checkbox" />
                      </td>
                      <td className="px-4 py-3">{p.date}</td>
                      <td className="px-4 py-3 text-blue-600">{p.number}</td>
                      <td className="px-4 py-3">{p.journal}</td>
                      <td className="px-4 py-3">{p.method}</td>
                      <td className="px-4 py-3">{p.customer}</td>
                      <td className="px-4 py-3">{p.amount}</td>
                      <td className="px-4 py-3">
                        <span className="inline-block bg-yellow-500 text-white text-xs px-3 py-1 rounded-full">
                          {p.state}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer controls
          <div className="flex justify-between items-center p-4 border-t bg-white">
            <div className="text-sm text-gray-600">1-1 / 1</div>
            <div className="flex items-center gap-2">
              <button className="p-1 border rounded-md">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="p-1 border rounded-md">
                <ChevronRight className="w-4 h-4" />
              </button>
              <button className="p-1 border rounded-md">
                <List className="w-4 h-4" />
              </button>
              <button className="p-1 border rounded-md">
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      ) : (
        /* FORM VIEW 
        <div className="p-6">
          {/* top bar 
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setView("list")}
                className="px-4 py-2 bg-purple-800 text-white rounded-md text-sm font-medium"
              >
                Confirm
              </button>
              <div>
                <div className="text-sm text-gray-500">Customer Payments</div>
                <div className="text-xs text-gray-400">Draft Payment</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="relative inline-flex items-center">
                  <div className="border border-teal-500 text-teal-700 px-3 py-1 rounded-l-md bg-white text-sm flex items-center">
                    Draft
                  </div>
                  <div className="border border-teal-500 border-l-0 text-sm px-3 py-1 bg-gray-100 rounded-r-md">
                    In Process
                  </div>
                  <div className="border border-gray-200 text-sm px-3 py-1 bg-gray-100 rounded-r-md ml-1">
                    Paid
                  </div>
                </div>
              </div>

              <button className="px-3 py-1 bg-purple-800 text-white rounded-md text-sm">
                Send message
              </button>
              <button className="px-3 py-1 border rounded-md text-sm">Log note</button>
              <button className="px-3 py-1 border rounded-md text-sm">Activity</button>
            </div>
          </div>

          {/* main content 
          <div className="grid grid-cols-12 gap-6">
            {/* LEFT: form 
            <div className="col-span-9">
              <div className="bg-white border rounded-md p-6 shadow-sm">
                <h2 className="text-4xl font-bold mb-4">Draft</h2>

                <div className="grid grid-cols-2 gap-6 text-sm">
                  {/* left column 
                  <div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-1">Payment Type</label>
                      <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="type"
                            checked={formData.type === "send"}
                            onChange={() => setFormData((s) => ({ ...s, type: "send" }))}
                          />
                          Send
                        </label>
                        <label className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="type"
                            checked={formData.type === "receive"}
                            onChange={() => setFormData((s) => ({ ...s, type: "receive" }))}
                          />
                          Receive
                        </label>
                      </div>
                    </div>

                    {/* Customer 
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-1">Customer</label>
                      <input
                        type="text"
                        value={formData.customer}
                        onChange={(e) => setFormData((s) => ({ ...s, customer: e.target.value }))}
                        placeholder="Enter customer..."
                        className="w-full border rounded-md px-3 py-2 text-sm"
                      />
                    </div>

                    {/* Amount 
                    <div className="mb-3">
                      <label className="block text-sm font-medium mb-1">Amount</label>
                      <input
                        type="text"
                        value={formData.amount}
                        onChange={(e) => setFormData((s) => ({ ...s, amount: e.target.value }))}
                        className="w-full border rounded-md px-3 py-2 text-sm"
                      />
                    </div>

                    {/* Date 
                    <div className="mb-3">
                      <label className="block text-sm font-medium mb-1">Date</label>
                      <input
                        type="text"
                        value={formData.date}
                        onChange={(e) => setFormData((s) => ({ ...s, date: e.target.value }))}
                        className="w-full border rounded-md px-3 py-2 text-sm"
                      />
                    </div>

                    {/* Memo 
                    <div className="mb-3">
                      <label className="block text-sm font-medium mb-1">Memo</label>
                      <textarea
                        value={formData.memo}
                        onChange={(e) => setFormData((s) => ({ ...s, memo: e.target.value }))}
                        className="w-full border rounded-md px-3 py-2 text-sm"
                        rows={3}
                      />
                    </div>
                  </div>

                  {/* right column 
                  <div>
                    {/* Journal 
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-1">Journal</label>
                      <input
                        type="text"
                        value={formData.journal}
                        onChange={(e) => setFormData((s) => ({ ...s, journal: e.target.value }))}
                        className="w-full border rounded-md px-3 py-2 text-sm"
                      />
                    </div>

                    {/* Payment Method 
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-1">Payment Method</label>
                      <input
                        type="text"
                        value={formData.method}
                        onChange={(e) => setFormData((s) => ({ ...s, method: e.target.value }))}
                        className="w-full border rounded-md px-3 py-2 text-sm"
                      />
                    </div>

                    {/* Company Bank Account 
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-1">Company Bank Account</label>
                      <input
                        type="text"
                        value={formData.companyBankAccount}
                        onChange={(e) =>
                          setFormData((s) => ({ ...s, companyBankAccount: e.target.value }))
                        }
                        className="w-full border rounded-md px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: activity 
            <div className="col-span-3">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button className="px-3 py-2 bg-purple-800 text-white rounded-md text-sm">
                      Send message
                    </button>
                    <button className="px-3 py-2 border rounded-md text-sm">Log note</button>
                    <button className="px-3 py-2 border rounded-md text-sm">Activity</button>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500">
                    <button className="p-2 rounded-md hover:bg-gray-100">
                      <Search className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-md hover:bg-gray-100">
                      <Paperclip className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-md hover:bg-gray-100">
                      <Users className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="bg-white border rounded-md p-4 shadow-sm">
                  <div className="text-xs text-gray-400 mb-3">Today</div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-pink-600 text-white flex items-center justify-center font-medium">
                      K
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-medium">Karthick A</div>
                        <div className="text-xs text-gray-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> 11:48 am
                        </div>
                      </div>
                      <div className="text-sm text-gray-600 mt-1">Payments created</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border rounded-md p-4 shadow-sm">
                  <div className="flex items-center justify-between text-sm">
                    <div>Documents</div>
                    <div className="font-medium">0</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payment;


*/


























































import React, { useState, useEffect } from "react";
import axios from "axios";
import { Search, Filter, Download, Plus, Edit, Trash2, X, ArrowLeft, ChevronDown, ChevronUp, FileText, User, CreditCard } from "lucide-react";
import TopNav from "../TopNav";

const BASE_URL = "http://127.0.0.1:8000/account";

const defaultPayment = {
  type: "receive",
  customer: "",
  amount: 0,
  date: new Date().toISOString().split("T")[0],
  memo: "",
  journal: "",
  method: "Manual Payment",
  companyBankAccount: "",
  Status: "draft"
};

export default function Payment() {
  const [payments, setPayments] = useState([]);
  const [formData, setFormData] = useState(defaultPayment);
  const [customers, setCustomers] = useState([]);
  const [journals, setJournals] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [isLoading, setIsLoading] = useState(true);

  // Fetch payments
  const fetchPayments = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get(`${BASE_URL}/payment_list/`);
      setPayments(res.data);
    } catch (err) {
      console.error("Error fetching payments:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch customers and journals
  const fetchExtras = async () => {
    try {
      const [custRes, jourRes] = await Promise.all([
        axios.get(`${BASE_URL}/customer_details/`),
        axios.get(`${BASE_URL}/journal_details/`),
      ]);
      setCustomers(custRes.data);
      setJournals(jourRes.data);
    } catch (err) {
      console.error("Error fetching dropdown data:", err);
    }
  };

  useEffect(() => {
    fetchPayments();
    fetchExtras();
  }, []);

  // Handle form fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        amount: parseFloat(formData.amount) || 0,
      };

      if (isEdit) {
        await axios.put(`${BASE_URL}/payment_update/${formData.id}/`, payload);
        alert("Payment updated successfully");
      } else {
        await axios.post(`${BASE_URL}/payment_create/`, payload);
        alert("Payment created successfully");
      }

      fetchPayments();
      setFormData(defaultPayment);
      setShowForm(false);
      setIsEdit(false);
    } catch (err) {
      console.error("Error saving payment:", err.response?.data || err);
    }
  };

  const handleEdit = (payment) => {
    setFormData(payment);
    setShowForm(true);
    setIsEdit(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this payment?")) return;
    try {
      await axios.delete(`${BASE_URL}/payment_delete/${id}/`);
      alert("Payment deleted successfully");
      fetchPayments();
    } catch (err) {
      console.error("Error deleting payment:", err);
    }
  };

  const resetForm = () => {
    setFormData(defaultPayment);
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

  const sortedPayments = React.useMemo(() => {
    let sortableItems = [...payments];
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
  }, [payments, sortConfig]);

  const filteredPayments = sortedPayments.filter(payment => {
    const customer = customers.find(c => c.id === payment.customer);
    const customerName = customer ? customer.name.toLowerCase() : "";
    const journal = journals.find(j => j.id === payment.journal);
    const journalName = journal ? journal.name.toLowerCase() : "";
    
    return (
      customerName.includes(searchTerm.toLowerCase()) ||
      journalName.includes(searchTerm.toLowerCase()) ||
      payment.Status.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.id.toString().includes(searchTerm) ||
      payment.method.toLowerCase().includes(searchTerm.toLowerCase())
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
                placeholder="Search payments..."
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
                  setFormData(defaultPayment);
                  setShowForm(true);
                  setIsEdit(false);
                }}
                className="flex items-center gap-2 bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white px-5 py-3 rounded-xl shadow-lg transition-all font-medium"
              >
                <Plus size={18} /> Add Payment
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
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Payment #</th>
                    <th 
                      className="p-4 text-left text-sm font-semibold text-gray-800 cursor-pointer"
                      onClick={() => handleSort('date')}
                    >
                      <div className="flex items-center gap-1">
                        <span>Date</span>
                        {sortConfig.key === 'date' && (
                          sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                        )}
                      </div>
                    </th>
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
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Payment Method</th>
                    <th 
                      className="p-4 text-left text-sm font-semibold text-gray-800 cursor-pointer"
                      onClick={() => handleSort('amount')}
                    >
                      <div className="flex items-center gap-1">
                        <span>Amount</span>
                        {sortConfig.key === 'amount' && (
                          sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                        )}
                      </div>
                    </th>
                    <th className="p-4 text-left text-sm font-semibold text-gray-800">Status</th>
                    <th className="p-4 text-center text-sm font-semibold text-gray-800">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredPayments.length > 0 ? (
                    filteredPayments.map((payment) => {
                      const customer = customers.find((c) => c.id === payment.customer);
                      const journal = journals.find((j) => j.id === payment.journal);

                      return (
                        <tr key={payment.id} className="hover:bg-purple-50 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center">
                              <div className="w-12 h-12 bg-gradient-to-br from-purple-300 to-indigo-300 rounded-full flex items-center justify-center mr-4">
                                <CreditCard size={20} className="text-white" />
                              </div>
                              <div>
                                <div className="font-bold text-gray-900">PAY{payment.id.toString().padStart(5, '0')}</div>
                                <div className="text-sm text-gray-500 mt-1">{payment.date}</div>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-gray-900 font-medium">{payment.date}</td>
                          <td className="p-4">
                            <div className="font-bold text-gray-900">{customer?.name || "N/A"}</div>
                            <div className="text-sm text-gray-500">{customer?.email || ""}</div>
                          </td>
                          <td className="p-4 text-gray-900 font-medium">{journal?.name || "N/A"}</td>
                          <td className="p-4 text-gray-900 font-medium">{payment.method}</td>
                          <td className="p-4 font-bold text-gray-900">₹{parseFloat(payment.amount || 0).toFixed(2)}</td>
                          <td className="p-4">
                            <span
                              className={`px-3 py-1.5 rounded-full text-xs font-bold capitalize ${
                                payment.Status === "completed"
                                  ? "bg-green-100 text-green-800"
                                  : payment.Status === "draft"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {payment.Status}
                            </span>
                          </td>
                          <td className="p-4">
                            <div className="flex justify-center gap-3">
                              <button
                                onClick={() => handleEdit(payment)}
                                className="p-2.5 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-lg transition-colors"
                                title="Edit"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() => handleDelete(payment.id)}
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
                      <td colSpan="8" className="text-center p-12 text-gray-500">
                        <div className="flex flex-col items-center justify-center">
                          <CreditCard size={64} strokeWidth={1} className="text-gray-300 mb-4" />
                          <p className="text-xl font-bold text-gray-900">No payments found</p>
                          <p className="text-md mt-2">
                            {searchTerm ? 'Try adjusting your search or filter' : 'Get started by creating your first payment'}
                          </p>
                          {!searchTerm && (
                            <button
                              onClick={() => {
                                setFormData(defaultPayment);
                                setShowForm(true);
                                setIsEdit(false);
                              }}
                              className="mt-6 flex items-center gap-2 bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white px-5 py-3 rounded-xl transition-colors font-medium"
                            >
                              <Plus size={16} /> Add Payment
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
      <div className="flex items-center justify-between mt-10 ">
        <div className="flex items-center gap-4">
          <button
            onClick={resetForm}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors pl-8 p-2 rounded-lg hover:bg-gray-100"
          >
            <ArrowLeft size={21} />
            <span className="font-medium">Back to Payments</span>
          </button>
        </div>
        
        
        
        <div className="flex items-center gap-3">
          <button
            onClick={resetForm}
            className="px-5 py-3 mr-3  rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-5 py-3 mr-8 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
          >
            <Plus size={18} />
            <span>{isEdit ? "Update Payment" : "Create Payment"}</span>
          </button>
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <form onSubmit={handleSubmit}>
          <div className="mb-10">
            <h3 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-purple-100">Payment Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {/* Left Column */}
              <div>
                {/* Payment Type */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-700 mb-3 block">Payment Type</label>
                  <div className="flex items-center gap-6">
                    <label className="flex items-center gap-2 text-gray-700">
                      <input
                        type="radio"
                        name="type"
                        value="send"
                        checked={formData.type === "send"}
                        onChange={handleChange}
                        className="text-purple-600 focus:ring-purple-500"
                      />
                      Send Money
                    </label>
                    <label className="flex items-center gap-2 text-gray-700">
                      <input
                        type="radio"
                        name="type"
                        value="receive"
                        checked={formData.type === "receive"}
                        onChange={handleChange}
                        className="text-purple-600 focus:ring-purple-500"
                      />
                      Receive Money
                    </label>
                  </div>
                </div>

                {/* Customer */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Customer</label>
                  <select
                    name="customer"
                    value={formData.customer}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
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

                {/* Amount */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Amount</label>
                  <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    required
                  />
                </div>

                {/* Date */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    required
                  />
                </div>

                {/* Memo */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Memo</label>
                  <textarea
                    name="memo"
                    value={formData.memo}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    rows={3}
                    placeholder="Add a memo..."
                  />
                </div>
              </div>

              {/* Right Column */}
              <div>
                {/* Journal */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Journal</label>
                  <select
                    name="journal"
                    value={formData.journal}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  >
                    <option value="">Select Journal</option>
                    {journals.map((j) => (
                      <option key={j.id} value={j.id}>
                        {j.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Payment Method */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Payment Method</label>
                  <select
                    name="method"
                    value={formData.method}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  >
                    <option value="Manual Payment">Manual Payment</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="Cash">Cash</option>
                    <option value="Check">Check</option>
                    <option value="Digital Payment">Digital Payment</option>
                  </select>
                </div>

                {/* Company Bank Account */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Company Bank Account</label>
                  <input
                    type="text"
                    name="companyBankAccount"
                    value={formData.companyBankAccount}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="Enter bank account details..."
                  />
                </div>

                {/* Status */}
                <div className="mb-6">
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Status</label>
                  <select
                    name="Status"
                    value={formData.Status}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  >
                    <option value="draft">Draft</option>
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}