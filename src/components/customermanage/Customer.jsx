import React, { useState, useEffect } from "react";
import axios from "axios";
import TopNav from "../TopNav";

import { Plus, Edit, Trash2, X, User, Briefcase, Search, Filter, ChevronDown, ChevronUp, Eye, Download, MoreVertical } from "lucide-react";

// Custom Modal component
const CustomModal = ({ title, message, onConfirm, onCancel, show }) => {
  if (!show) return null;
  
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100] backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8 relative transform scale-100 opacity-100 transition-all duration-300 ease-in-out">
        <h3 className="text-xl font-bold mb-3 text-gray-900">{title}</h3>
        <p className="text-gray-600 mb-6">{message}</p>
        <div className="flex justify-end gap-3">
          {onCancel && (
            <button 
              onClick={onCancel} 
              className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
          )}
          {onConfirm && (
            <button 
              onClick={onConfirm} 
              className="px-5 py-2.5 rounded-xl bg-red-600 text-white font-medium hover:bg-red-700 transition-colors"
            >
              Confirm
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// Contact Form Modal Component
const ContactFormModal = ({ show, onClose, onSave }) => {
  const [contactData, setContactData] = useState({
    type: "Contact",
    name: "",
    email: "",
    phone: "",
    jobTitle: "",
    notes: "",
    internalNotes: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(contactData);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100] backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative max-h-[90vh] overflow-y-auto transform scale-100 opacity-100 transition-all duration-300 ease-in-out">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 transition-colors p-2 rounded-full hover:bg-gray-100"
        >
          <X size={20} />
        </button>
        
        <h3 className="text-2xl font-bold mb-6 text-gray-900">Create Contact</h3>
        
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-6">
            <div className="col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Type</label>
              <select
                name="type"
                value={contactData.type}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              >
                <option value="Contact">Contact</option>
                <option value="Invoice">Invoice</option>
                <option value="Delivery">Delivery</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div className="col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={contactData.name}
                onChange={handleChange}
                placeholder="e.g. Brandon Freeman"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={contactData.email}
                onChange={handleChange}
                placeholder="e.g. brandom.f@email.com"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
              <input
                type="tel"
                name="phone"
                value={contactData.phone}
                onChange={handleChange}
                placeholder="e.g. +1 (555) 123-4567"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>
            
            <div className="col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Job Title</label>
              <input
                type="text"
                name="jobTitle"
                value={contactData.jobTitle}
                onChange={handleChange}
                placeholder="e.g. Marketing Manager"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>
            
            <div className="col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Notes</label>
              <textarea
                name="notes"
                value={contactData.notes}
                onChange={handleChange}
                rows="3"
                placeholder="Add any public notes here..."
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
              />
            </div>
            
            <div className="col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Internal Notes</label>
              <textarea
                name="internalNotes"
                value={contactData.internalNotes}
                onChange={handleChange}
                rows="3"
                placeholder="Private notes for your team..."
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
              />
            </div>
          </div>
          
          <div className="flex justify-end gap-3 mt-8">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
            >
              Discard
            </button>
            <button
              type="button"
              onClick={() => {
                onSave(contactData);
                setContactData({
                  type: "Contact",
                  name: "",
                  email: "",
                  phone: "",
                  jobTitle: "",
                  notes: "",
                  internalNotes: ""
                });
              }}
              className="px-5 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
            >
              Save & New
            </button>
            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 transition-colors"
            >
              Save & Close
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const API_URL = "http://127.0.0.1:8000/account";

const defaultFormData = {
  name: "",
  email: "",
  phone: "",
  address: "",
  City: "",
  state: "",
  Country: "",
  Zip_code: "",
  status: "active",
  gstin: "",
  pan: "",
  tax_id: "",
  credit_limit: "",
  notes: "",
  website: "",
};

const CustomerForm = ({ onClose, customerData, onSaveSuccess }) => {
  const [formData, setFormData] = useState(defaultFormData);
  const [activeTab, setActiveTab] = useState("Contacts");
  const [isEdit, setIsEdit] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    if (customerData) {
      setFormData(customerData);
      setIsEdit(true);
    }
  }, [customerData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await axios.put(`${API_URL}/customer_update/${formData.email}/`, formData);
      } else {
        await axios.post(`${API_URL}/customer/`, formData);
      }
      onSaveSuccess(isEdit ? "Customer updated successfully!" : "Customer created successfully!");
    } catch (err) {
      console.error("Error saving customer:", err);
      onSaveSuccess("An error occurred. Please try again.", false);
    }
  };

  const handleSaveContact = (contactData) => {
    setContacts([...contacts, { ...contactData, id: Date.now() }]);
  };

  const renderSection = (title, fields) => (
    <div className="mb-10">
      <h3 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-purple-100">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
        {fields.map(({ name, label, type = "text", placeholder = "" }) => (
          <div key={name} className="flex flex-col">
            <label className="capitalize text-sm font-semibold text-gray-700 mb-2">
              {label}
            </label>
            {type === "textarea" ? (
              <textarea
                name={name}
                value={formData[name] || ""}
                onChange={handleChange}
                className="border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                rows="4"
                placeholder={placeholder}
              />
            ) : (
              <input
                type={type}
                name={name}
                value={formData[name] || ""}
                onChange={handleChange}
                className="border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                placeholder={placeholder}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="">
      <TopNav />
    <div className="flex items-center justify-end mt-10 gap-3">
  <button
    onClick={onClose}
    className="px-5 py-3 mr-1 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
  >
    Cancel
  </button>
  <button
    onClick={handleSubmit}
    className="px-5 py-3 mr-8 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
  >
    <Plus size={18} />
    <span>Save Customer</span>
  </button>
</div>

      
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <form onSubmit={handleSubmit}>
          <div className="flex items-center mb-8 pb-8 border-b border-gray-200">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center mr-6 shadow-lg">
              <User size={40} className="text-white" />
            </div>
            <div className="flex flex-col flex-grow">
              <label className="text-sm font-semibold text-gray-600 mb-2">
                Customer Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="e.g. Lumber Inc"
                value={formData.name || ""}
                onChange={handleChange}
                className="text-4xl font-bold text-gray-900 border-b-2 border-gray-200 focus:border-blue-500 outline-none transition-colors pb-1 bg-transparent"
                required
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-10">
            {renderSection("Contact & Address", [
              { name: "email", label: "Email", placeholder: "e.g. karthickray61@gmail.com" },
              { name: "phone", label: "Phone", placeholder: "e.g. +91 7397 359 397" },
              { name: "address", label: "Address", placeholder: "Plot No 110, First Main Road, Secretariet Colony..." },
              { name: "City", label: "City", placeholder: "Chennai" },
              { name: "state", label: "State", placeholder: "Tamil Nadu" },
              { name: "Country", label: "Country", placeholder: "India" },
              { name: "Zip_code", label: "Zip Code", placeholder: "600126" },
            ])}
            {renderSection("Tax & Website", [
              { name: "gstin", label: "GSTIN", placeholder: "not applicable" },
              { name: "pan", label: "PAN", placeholder: "e.g. ABCTY1234D" },
              { name: "website", label: "Website", placeholder: "e.g. https://www.odoo.com" },
              { name: "tax_id", label: "Tax ID" },
              { name: "credit_limit", label: "Credit Limit" },
            ])}
          </div>

          <div className="border-t border-gray-200 mt-8 pt-8">
            <div className="flex border-b border-gray-200 mb-6">
              <button
                type="button"
                onClick={() => setActiveTab("Contacts")}
                className={`pb-4 px-6 -mb-px transition-all font-bold flex items-center gap-2 ${
                  activeTab === "Contacts"
                    ? "border-b-3 border-blue-500 text-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <User size={18} />
                Contacts
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("Notes")}
                className={`pb-4 px-6 -mb-px transition-all font-bold flex items-center gap-2 ${
                  activeTab === "Notes"
                    ? "border-b-3 border-blue-500 text-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <Briefcase size={18} />
                Notes
              </button>
            </div>
            {activeTab === "Contacts" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {contacts.map(contact => (
                  <div key={contact.id} className="flex items-start p-6 bg-purple-50 rounded-2xl border border-purple-100 hover:shadow-lg transition-shadow">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-300 to-indigo-300 rounded-full flex items-center justify-center mr-5 mt-1 shadow-md">
                      <User size={24} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">{contact.name || "N/A"}</h4>
                      <p className="text-sm text-gray-600">{contact.jobTitle || "N/A"}</p>
                      <p className="text-sm text-gray-600 mt-2">{contact.email || "N/A"}</p>
                      <p className="text-sm text-gray-600">{contact.phone || "N/A"}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="text-gray-400 hover:text-blue-500 transition-colors p-1 rounded-md">
                        <Edit size={16} />
                      </button>
                      <button className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded-md">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
                <div className="flex items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-2xl hover:border-blue-500 transition-colors">
                  <button
                    type="button"
                    onClick={() => setShowContactModal(true)}
                    className="flex items-center gap-2 text-blue-600 font-bold hover:text-blue-800 transition-colors"
                  >
                    <Plus size={20} /> Add Contact
                  </button>
                </div>
              </div>
            )}
            {activeTab === "Notes" && (
              <div>
                <textarea
                  name="notes"
                  value={formData.notes || ""}
                  onChange={handleChange}
                  placeholder="Add internal notes about this customer..."
                  className="w-full h-40 p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none font-sans text-sm"
                />
              </div>
            )}
          </div>
        </form>
      </div>

      <ContactFormModal 
        show={showContactModal} 
        onClose={() => setShowContactModal(false)}
        onSave={handleSaveContact}
      />
    </div>
  );
};

// Main App component to manage the view
export default function App() {
  const [customers, setCustomers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalState, setModalState] = useState({ title: "", message: "", onConfirm: null, onCancel: null });
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });

  const fetchCustomers = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get(`${API_URL}/customer_details/`);
      setCustomers(res.data);
    } catch (err) {
      console.error("Error fetching customers:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleEdit = (customer) => {
    setSelectedCustomer(customer);
    setShowForm(true);
  };

  const handleDelete = (name) => {
    setModalState({
      title: "Confirm Deletion",
      message: "Are you sure you want to delete this customer? This action cannot be undone.",
      onConfirm: async () => {
        try {
          await axios.delete(`${API_URL}/customer_delete/${name}/`);
          setShowModal(false);
          setModalState({});
          fetchCustomers();
        } catch (err) {
          console.error("Error deleting customer:", err);
        }
      },
      onCancel: () => setShowModal(false)
    });
    setShowModal(true);
  };

  const handleCloseForm = (successMessage = "", isSuccess = true) => {
    setShowForm(false);
    setSelectedCustomer(null);
    if (successMessage) {
      setModalState({
        title: isSuccess ? "Success" : "Error",
        message: successMessage,
        onConfirm: () => {
          setShowModal(false);
          setModalState({});
        },
      });
      setShowModal(true);
    }
    fetchCustomers();
  };

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const sortedCustomers = React.useMemo(() => {
    let sortableItems = [...customers];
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
  }, [customers, sortConfig]);

  const filteredCustomers = sortedCustomers.filter(customer => 
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (showForm) {
    return <CustomerForm onClose={handleCloseForm} customerData={selectedCustomer} onSaveSuccess={handleCloseForm} />;
  }

  return (
    <div className="">
      <TopNav />
      
      

      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-lg">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search customers..."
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
                setSelectedCustomer(null);
                setShowForm(true);
              }}
              className="flex items-center gap-2 bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white px-5 py-3 rounded-xl shadow-lg transition-all font-medium"
            >
              <Plus size={18} /> Add Customer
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
                  <th 
                    className="p-4 text-left text-sm font-semibold text-gray-800 cursor-pointer"
                    onClick={() => handleSort('name')}
                  >
                    <div className="flex items-center gap-1">
                      <span>Name</span>
                      {sortConfig.key === 'name' && (
                        sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                      )}
                    </div>
                  </th>
                  <th 
                    className="p-4 text-left text-sm font-semibold text-gray-800 cursor-pointer"
                    onClick={() => handleSort('email')}
                  >
                    <div className="flex items-center gap-1">
                      <span>Email</span>
                      {sortConfig.key === 'email' && (
                        sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                      )}
                    </div>
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-800">Phone</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-800">Status</th>
                  <th 
                    className="p-4 text-left text-sm font-semibold text-gray-800 cursor-pointer"
                    onClick={() => handleSort('current_balance')}
                  >
                    <div className="flex items-center gap-1">
                      <span>Balance</span>
                      {sortConfig.key === 'current_balance' && (
                        sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                      )}
                    </div>
                  </th>
                  <th className="p-4 text-center text-sm font-semibold text-gray-800">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((c) => (
                    <tr key={c.id} className="hover:bg-purple-50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center">
                          <div className="w-12 h-12 bg-gradient-to-br from-purple-300 to-indigo-300 rounded-full flex items-center justify-center mr-4">
                            <User size={20} className="text-white" />
                          </div>
                          <div>
                            <div className="font-bold text-gray-900">{c.name}</div>
                            <div className="text-sm text-gray-500 mt-1">{c.City}, {c.Country}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-gray-900 font-medium">{c.email}</td>
                      <td className="p-4 text-gray-900 font-medium">{c.phone}</td>
                      <td className="p-4">
                        <span
                          className={`px-3 py-1.5 rounded-full text-xs font-bold capitalize ${
                            c.status === "active"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {c.status}
                        </span>
                      </td>
                      <td className="p-4 font-bold text-gray-900">₹{c.current_balance}</td>
                      <td className="p-4">
                        <div className="flex justify-center gap-3">
                          <button
                            onClick={() => handleEdit(c)}
                            className="p-2.5 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(c.name)}
                            className="p-2.5 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                          <button className="p-2.5 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors">
                            <MoreVertical size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center p-12 text-gray-500">
                      <div className="flex flex-col items-center justify-center">
                        <User size={64} strokeWidth={1} className="text-gray-300 mb-4" />
                        <p className="text-xl font-bold text-gray-900">No customers found</p>
                        <p className="text-md mt-2">
                          {searchTerm ? 'Try adjusting your search or filter' : 'Get started by adding your first customer'}
                        </p>
                        {!searchTerm && (
                          <button
                            onClick={() => setShowForm(true)}
                            className="mt-6 flex items-center gap-2 bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white px-5 py-3 rounded-xl transition-colors font-medium"
                          >
                            <Plus size={16} /> Add Customer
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
      
      <CustomModal
        show={showModal}
        title={modalState.title}
        message={modalState.message}
        onConfirm={modalState.onConfirm}
        onCancel={modalState.onCancel}
      />
    </div>
  );
}