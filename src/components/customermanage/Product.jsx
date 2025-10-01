import React, { useState, useEffect } from "react";
import axios from "axios";
import TopNav from "../TopNav";
import { Plus, Edit, Trash2, X, Search, Filter, Download, ChevronDown, ChevronUp, Package, ArrowLeft, User, CheckSquare, Square, DollarSign, FileText, Type } from "lucide-react";

const Product = () => {
  const API_URL = import.meta.env.VITE_REACT_APP_API_URL;

  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    Name: "",
    sales: false,
    purchase: false,
    product_type: "goods",
    price: "",
    description: ""
  });
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get(`${API_URL}/account/product_view/`);
      setProducts(
        res.data.map((p) => ({
          id: p.id || p.Name,
          Name: p.Name || p.name,
          price: p.price || 0,
          product_type: p.product_type || "goods",
          sales: p.sales || false,
          purchase: p.purchase || false,
          description: p.description || ""
        }))
      );
    } catch (err) {
      console.error(err);
      alert("Failed to fetch products.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Validate form
  const validateForm = () => {
    const errors = {};
    if (!formData.Name.trim()) errors.Name = "Product name is required";
    if (!formData.price || parseFloat(formData.price) < 0) errors.price = "Valid price is required";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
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
      if (formData.id && typeof formData.id === "number") {
        // Update
        await axios.put(`${API_URL}/account/product_update/${formData.Name}/`, formData);
        alert("✅ Product updated successfully!");
      } else {
        // Create
        await axios.post(`${API_URL}/account/product_create/`, formData);
        alert("✅ Product created successfully!");
      }
      setFormData({
        id: null,
        Name: "",
        sales: false,
        purchase: false,
        product_type: "goods",
        price: "",
        description: ""
      });
      setShowForm(false);
      fetchProducts();
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Failed to save product.");
    }
  };

  // Edit product
  const handleEdit = (product) => {
    setFormData(product);
    setShowForm(true);
    setFormErrors({});
  };

  // Delete product
  const handleDelete = async (Name) => {
    if (!Name) return;
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(`${API_URL}/account/product_delete/${Name}/`);
        alert("✅ Product deleted successfully!");
        fetchProducts();
      } catch (err) {
        console.error(err);
        alert("Failed to delete product.");
      }
    }
  };

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const sortedProducts = React.useMemo(() => {
    let sortableItems = [...products];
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
  }, [products, sortConfig]);

  const filteredProducts = sortedProducts.filter(
    (p) => p.Name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Show the form view
  if (showForm) {
    return (
      <div className="">
        <TopNav />
        
        <div className="flex items-center justify-between mt-10 ">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowForm(false)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors pl-8 p-2 rounded-lg hover:bg-gray-100"
            >
              <ArrowLeft size={21}   />
              <span className="font-medium ">Back to Products</span>
            </button>
          </div>
         
          
          <div className="flex items-center ">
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
              <span>{formData.id ? "Update Product" : "Create Product"}</span>
            </button>
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
            {/* Product Details Section */}
            <div className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-purple-100">Product Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                {/* Product Name */}
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Product Name *</label>
                  <input
                    type="text"
                    name="Name"
                    value={formData.Name}
                    onChange={handleChange}
                    className={`w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${
                      formErrors.Name ? 'border-red-500 bg-red-50' : ''
                    }`}
                    placeholder="Enter product name"
                    required
                  />
                  {formErrors.Name && (
                    <p className="text-red-500 text-sm mt-2">{formErrors.Name}</p>
                  )}
                </div>
                
                {/* Price */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Price *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    className={`w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all ${
                      formErrors.price ? 'border-red-500 bg-red-50' : ''
                    }`}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    required
                  />
                  {formErrors.price && (
                    <p className="text-red-500 text-sm mt-2">{formErrors.price}</p>
                  )}
                </div>

                {/* Product Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Product Type</label>
                  <select
                    name="product_type"
                    value={formData.product_type}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  >
                    <option value="goods">Goods</option>
                    <option value="service">Service</option>
                    <option value="combo">Combo</option>
                  </select>
                </div>

                {/* Checkboxes */}
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Product Availability</label>
                  <div className="flex flex-wrap gap-6">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <div className="relative">
                        <input
                          type="checkbox"
                          name="sales"
                          checked={formData.sales}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                          formData.sales ? 'bg-blue-600 border-blue-600' : 'border-gray-300'
                        }`}>
                          {formData.sales && <CheckSquare className="w-3 h-3 text-white" />}
                        </div>
                      </div>
                      <span className="text-sm font-medium text-gray-700">Available for Sales</span>
                    </label>
                    
                    <label className="flex items-center gap-3 cursor-pointer">
                      <div className="relative">
                        <input
                          type="checkbox"
                          name="purchase"
                          checked={formData.purchase}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                          formData.purchase ? 'bg-blue-600 border-blue-600' : 'border-gray-300'
                        }`}>
                          {formData.purchase && <CheckSquare className="w-3 h-3 text-white" />}
                        </div>
                      </div>
                      <span className="text-sm font-medium text-gray-700">Available for Purchase</span>
                    </label>
                  </div>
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
                    placeholder="Describe your product..."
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
              placeholder="Search products..."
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
                setFormData({
                  id: null,
                  Name: "",
                  sales: false,
                  purchase: false,
                  product_type: "goods",
                  price: "",
                  description: ""
                });
                setShowForm(true);
              }}
              className="flex items-center gap-2 bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white px-5 py-3 rounded-xl shadow-lg transition-all font-medium"
            >
              <Plus size={18} /> Add Product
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
                    onClick={() => handleSort('Name')}
                  >
                    <div className="flex items-center gap-1">
                      <span>Product</span>
                      {sortConfig.key === 'Name' && (
                        sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                      )}
                    </div>
                  </th>
                  <th 
                    className="p-4 text-left text-sm font-semibold text-gray-800 cursor-pointer"
                    onClick={() => handleSort('product_type')}
                  >
                    <div className="flex items-center gap-1">
                      <span>Type</span>
                      {sortConfig.key === 'product_type' && (
                        sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                      )}
                    </div>
                  </th>
                  <th 
                    className="p-4 text-left text-sm font-semibold text-gray-800 cursor-pointer"
                    onClick={() => handleSort('price')}
                  >
                    <div className="flex items-center gap-1">
                      <span>Price</span>
                      {sortConfig.key === 'price' && (
                        sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                      )}
                    </div>
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-800">Status</th>
                  <th className="p-4 text-center text-sm font-semibold text-gray-800">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-purple-50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center">
                          <div className="w-12 h-12 bg-gradient-to-br from-purple-300 to-indigo-300 rounded-full flex items-center justify-center mr-4">
                            <Package size={20} className="text-white" />
                          </div>
                          <div>
                            <div className="font-bold text-gray-900">{p.Name}</div>
                            <div className="text-sm text-gray-500 mt-1 line-clamp-1">{p.description || "No description"}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-gray-900 font-medium capitalize">{p.product_type}</td>
                      <td className="p-4 font-bold text-gray-900">₹{parseFloat(p.price).toFixed(2)}</td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          {p.sales && (
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800">
                              Sales
                            </span>
                          )}
                          {p.purchase && (
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                              Purchase
                            </span>
                          )}
                          {!p.sales && !p.purchase && (
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-800">
                              Inactive
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex justify-center gap-3">
                          <button
                            onClick={() => handleEdit(p)}
                            className="p-2.5 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(p.Name)}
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
                    <td colSpan="5" className="text-center p-12 text-gray-500">
                      <div className="flex flex-col items-center justify-center">
                        <Package size={64} strokeWidth={1} className="text-gray-300 mb-4" />
                        <p className="text-xl font-bold text-gray-900">No products found</p>
                        <p className="text-md mt-2">
                          {searchTerm ? 'Try adjusting your search or filter' : 'Get started by adding your first product'}
                        </p>
                        {!searchTerm && (
                          <button
                            onClick={() => {
                              setFormData({
                                id: null,
                                Name: "",
                                sales: false,
                                purchase: false,
                                product_type: "goods",
                                price: "",
                                description: ""
                              });
                              setShowForm(true);
                            }}
                            className="mt-6 flex items-center gap-2 bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white px-5 py-3 rounded-xl transition-colors font-medium"
                          >
                            <Plus size={16} /> Add Product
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

export default Product;