import React, { useState, useEffect } from "react";
import axios from "axios";
import TopNav from "/src/components/TopNav.jsx";

const API_URL = import.meta.env.VITE_REACT_APP_API_URL;

const defaultFormData = {
  name: "",
  Company_name: "",
  email: "",
  phone: "",
  Category: "",
  address: "",
  city: "",
  state: "",
  zipcode: "",
  country: "",
  tax_id: "",
  payment: 30,
  current_balance: 0,
  status: "active",
  notes: "",
};

export default function VendorManagement() {
  const [open, setOpen] = useState(false);
  const [vendors, setVendors] = useState([]);
  const [editingVendor, setEditingVendor] = useState(null);
  const [formData, setFormData] = useState(defaultFormData);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/account/vendor_details/`);
      setVendors(res.data);
    } catch (error) {
      console.error("Error fetching vendors:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingVendor) {
        await axios.put(
          `${API_URL}/account/vendor_update/${editingVendor.email}/`,
          formData
        );
        alert("✅ Vendor updated successfully!");
      } else {
        await axios.post(`${API_URL}/account/vendor_create/`, formData);
        alert("✅ Vendor created successfully!");
      }
      setFormData(defaultFormData);
      setEditingVendor(null);
      setOpen(false);
      fetchVendors();
    } catch (error) {
      console.error("❌ Error saving vendor:", error);
      alert("Error saving vendor. Check input or backend.");
    }
  };

  const handleEdit = (vendor) => {
    setEditingVendor(vendor);
    setFormData({ ...defaultFormData, ...vendor });
    setOpen(true);
  };

  const handleDelete = async (vendor) => {
    if (window.confirm("Are you sure you want to delete this vendor?")) {
      try {
        await axios.delete(`${API_URL}/account/vendor_delete/${vendor.name}/`);
        alert("✅ Vendor deleted successfully!");
        fetchVendors();
      } catch (error) {
        console.error("❌ Error deleting vendor:", error);
        alert("Error deleting vendor.");
      }
    }
  };

  const filteredVendors = vendors.filter((vendor) =>
    vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.Category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    // <div className="flex min-h-screen bg-gray-50">
    //   <Sidebar />
      <div className="flex flex-col">
                  {/* TopNav at the top */}
                  <TopNav />
      <div className="flex-1 p-6 relative">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Vendor Management</h1>
          <p className="text-gray-600">Manage your vendors and their details</p>
        </div>

        {/* Header with search and add button */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div className="relative w-full md:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search vendors..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-purple-600 w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            onClick={() => {
              setEditingVendor(null);
              setFormData(defaultFormData);
              setOpen(true);
            }}
            className="bg-purple-700 text-white px-4 py-2 rounded-lg hover:bg-purple-800 flex items-center whitespace-nowrap"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add Vendor
          </button>
        </div>

        {/* Main Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-purple-600"></div>
            </div>
          ) : filteredVendors.length === 0 ? (
            <div className="text-center py-12 px-4">
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No vendors</h3>
              <p className="mt-1 text-sm text-gray-500">Get started by creating a new vendor.</p>
              <div className="mt-6">
                <button
                  onClick={() => setOpen(true)}
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-700 hover:bg-purple-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-600"
                >
                  <svg
                    className="-ml-1 mr-2 h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Add Vendor
                </button>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-200">
                  <tr>
                    {["ID", "Name", "Email", "Category", "Status", "Phone", "Current Balance", "Actions"].map(
                      (header) => (
                        <th
                          key={header}
                          className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
                        >
                          {header}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredVendors.map((v) => (
                    <tr key={v.id} className="hover:bg-gray-50 transition-colors duration-150">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{v.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{v.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{v.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-100 text-purple-800">
                          {v.Category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            v.status === "active"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {v.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{v.phone}</td>
                      <td
                        className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                          v.current_balance >= 0 ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        ${v.current_balance}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex items-center space-x-2">
                        <button
                          onClick={() => handleEdit(v)}
                          className="text-purple-700 hover:text-purple-900 p-1 rounded hover:bg-purple-50 transition-colors duration-150"
                          title="Edit vendor"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDelete(v)}
                          className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50 transition-colors duration-150"
                          title="Delete vendor"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Add/Edit Modal */}
        {open && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50 p-4">
            <div className="bg-white w-full max-w-4xl rounded-xl shadow-lg overflow-hidden max-h-[90vh] flex flex-col">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-800">
                  {editingVendor ? "Edit Vendor" : "Add Vendor"}
                </h2>
              </div>

              <div className="overflow-y-auto p-6">
                <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.keys(defaultFormData).map((key) =>
                    key === "notes" ? (
                      <div key={key} className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          {key.charAt(0).toUpperCase() + key.slice(1).replace("_", " ")}
                        </label>
                        <textarea
                          name={key}
                          value={formData[key]}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-600 focus:border-purple-600"
                          rows="3"
                        />
                      </div>
                    ) : (
                      <div key={key}>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          {key.charAt(0).toUpperCase() + key.slice(1).replace("_", " ")}
                        </label>
                        <input
                          type={key === "current_balance" || key === "payment" ? "number" : "text"}
                          name={key}
                          value={formData[key]}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-600 focus:border-purple-600"
                        />
                      </div>
                    )
                  )}
                </form>
              </div>

              <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end gap-3">
                <button
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-4 py-2 bg-purple-700 text-white rounded-lg hover:bg-purple-800"
                >
                  {editingVendor ? "Update Vendor" : "Add Vendor"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
