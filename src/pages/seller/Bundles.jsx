import React, { useState, useEffect } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { assets } from "../../assets/assets";

const Bundles = () => {
  const { axios, products, currency, fetchProducts, getSellerAuthConfig } = useAppContext();
  const [bundles, setBundles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingBundle, setEditingBundle] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    products: [],
    offerPrice: "",
  });
  const [bundleImage, setBundleImage] = useState(null);

  useEffect(() => {
    fetchBundles();
    fetchProducts();
  }, []);

  const fetchBundles = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/bundle/list", getSellerAuthConfig());
      if (data.success) {
        setBundles(data.bundles || []);
      }
    } catch (error) {
      toast.error("Failed to load bundles");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!bundleImage && !editingBundle) {
        toast.error("Bundle image is required");
        return;
      }
      if (formData.products.length === 0) {
        toast.error("Please select at least one product");
        return;
      }

      const bundleData = {
        name: formData.name,
        products: formData.products,
        offerPrice: Number(formData.offerPrice),
      };

      const submitFormData = new FormData();
      submitFormData.append("bundleData", JSON.stringify(bundleData));
      if (bundleImage) {
        submitFormData.append("image", bundleImage);
      }

      let response;
      if (editingBundle) {
        response = await axios.put(`/api/bundle/${editingBundle._id}`, submitFormData, getSellerAuthConfig());
      } else {
        response = await axios.post("/api/bundle/add", submitFormData, getSellerAuthConfig());
      }

      if (response.data.success) {
        toast.success(response.data.message);
        resetForm();
        fetchBundles();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this bundle?")) return;
    try {
      const { data } = await axios.delete(`/api/bundle/${id}`, getSellerAuthConfig());
      if (data.success) {
        toast.success(data.message);
        fetchBundles();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const handleEdit = (bundle) => {
    setEditingBundle(bundle);
    setFormData({
      name: bundle.name,
      products: bundle.products.map(p => p._id || p),
      offerPrice: bundle.offerPrice,
    });
    setBundleImage(null);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({ name: "", products: [], offerPrice: "" });
    setBundleImage(null);
    setEditingBundle(null);
    setShowForm(false);
  };

  const toggleProduct = (productId) => {
    setFormData(prev => ({
      ...prev,
      products: prev.products.includes(productId)
        ? prev.products.filter(id => id !== productId)
        : [...prev.products, productId]
    }));
  };

  return (
    <div className="flex-1 h-[95vh] overflow-y-scroll bg-[#F5F1E6]">
      <div className="md:p-10 p-4 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-heading text-xl md:text-2xl lg:text-3xl font-bold text-[#7B011E] mb-1">
              Bundle Management
            </h1>
            <p className="text-xs md:text-sm text-[#2A2A2A]/70">
              Create and manage product bundles
            </p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="w-full md:w-auto px-4 md:px-6 py-2.5 bg-[#7B011E] text-white rounded-lg hover:bg-[#5A0015] transition-all duration-300 hover:shadow-lg font-medium flex items-center justify-center gap-2 active:scale-95"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={showForm ? "M6 18L18 6M6 6l12 12" : "M12 4v16m8-8H4"} />
            </svg>
            <span className="text-sm md:text-base">{showForm ? "Cancel" : "Create Bundle"}</span>
          </button>
        </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-md border border-[#7B011E]/10 p-4 md:p-6 mb-6">
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#7B011E]/10">
            <h2 className="font-heading text-lg md:text-xl font-bold text-[#7B011E]">
              {editingBundle ? "Edit Bundle" : "Create New Bundle"}
            </h2>
            {formData.products.length > 0 && (
              <span className="text-xs md:text-sm px-3 py-1 bg-[#7B011E]/10 text-[#7B011E] rounded-full font-medium">
                {formData.products.length} product{formData.products.length > 1 ? 's' : ''} selected
              </span>
            )}
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Bundle Name */}
            <div>
              <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">Bundle Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7B011E]/50 focus:border-transparent transition-all"
                placeholder="Enter bundle name"
                required
              />
            </div>

            {/* Bundle Image */}
            <div>
              <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">Bundle Image</label>
              <label className="cursor-pointer group">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setBundleImage(e.target.files[0])}
                  className="hidden"
                />
                <div className="relative w-full md:w-48 h-48 border-2 border-dashed border-gray-300 rounded-lg overflow-hidden group-hover:border-[#7B011E] transition-colors bg-gray-50">
                  <img
                    src={bundleImage ? URL.createObjectURL(bundleImage) : (editingBundle?.image || assets.upload_area)}
                    alt="Bundle"
                    className="w-full h-full object-cover"
                  />
                  {!bundleImage && !editingBundle?.image && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                      <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      <span className="text-xs">Click to upload</span>
                    </div>
                  )}
                </div>
              </label>
            </div>

            {/* Product Selection */}
            <div>
              <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">
                Select Products ({formData.products.length} selected)
              </label>
              <div className="border border-gray-300 rounded-lg p-3 md:p-4 max-h-64 md:max-h-80 overflow-y-auto bg-gray-50/50">
                {products.length === 0 ? (
                  <p className="text-center text-gray-500 py-4">No products available</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {products.map((product) => {
                      const isSelected = formData.products.includes(product._id);
                      return (
                        <label
                          key={product._id}
                          className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all border-2 ${
                            isSelected
                              ? 'bg-[#7B011E]/10 border-[#7B011E] shadow-sm'
                              : 'bg-white border-gray-200 hover:border-[#7B011E]/50 hover:bg-gray-50'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleProduct(product._id)}
                            className="w-5 h-5 text-[#7B011E] rounded focus:ring-[#7B011E] cursor-pointer"
                          />
                          <img
                            src={product.image?.[0] || assets.upload_area}
                            alt={product.name}
                            className="w-12 h-12 md:w-14 md:h-14 object-cover rounded-lg border border-gray-200"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm text-[#2A2A2A] truncate">{product.name}</p>
                            <p className="text-xs text-[#2A2A2A]/60">{currency}{product.offerPrice}</p>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Bundle Offer Price */}
            <div>
              <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">Bundle Offer Price</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2A2A2A]/60 font-medium">{currency}</span>
                <input
                  type="number"
                  value={formData.offerPrice}
                  onChange={(e) => setFormData({...formData, offerPrice: e.target.value})}
                  className="w-full pl-8 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7B011E]/50 focus:border-transparent transition-all"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  required
                />
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-[#7B011E] text-white rounded-lg hover:bg-[#5A0015] transition-all duration-200 font-semibold shadow-md hover:shadow-lg active:scale-95"
              >
                {editingBundle ? "Update Bundle" : "Create Bundle"}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="flex-1 sm:flex-initial px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all duration-200 font-semibold active:scale-95"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-md border border-[#7B011E]/10 p-4 animate-pulse">
              <div className="w-full h-48 bg-gray-200 rounded-lg mb-4"></div>
              <div className="h-6 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3 mb-4"></div>
              <div className="flex gap-2">
                <div className="flex-1 h-10 bg-gray-200 rounded"></div>
                <div className="flex-1 h-10 bg-gray-200 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && bundles.length === 0 && (
        <div className="bg-white rounded-xl shadow-md border border-[#7B011E]/10 p-8 md:p-12 text-center">
          <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <h3 className="text-lg font-semibold text-[#2A2A2A] mb-2">No bundles created yet</h3>
          <p className="text-sm text-[#2A2A2A]/60 mb-4">Create your first bundle to get started</p>
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-2.5 bg-[#7B011E] text-white rounded-lg hover:bg-[#5A0015] transition-all duration-200 font-medium"
          >
            Create Bundle
          </button>
        </div>
      )}

      {/* Bundles Grid */}
      {!loading && bundles.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {bundles.map((bundle) => (
            <div
              key={bundle._id}
              className="bg-white rounded-xl shadow-md border border-[#7B011E]/10 p-4 md:p-5 hover:shadow-lg transition-all duration-300 active:scale-[0.98]"
            >
              {/* Bundle Image */}
              <div className="relative mb-4 overflow-hidden rounded-lg bg-gray-100">
                <img
                  src={bundle.image || assets.upload_area}
                  alt={bundle.name}
                  className="w-full h-48 md:h-56 object-cover rounded-lg transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute top-3 right-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-[#7B011E]/90 text-white shadow-md backdrop-blur-sm">
                    {bundle.products?.length || 0} items
                  </span>
                </div>
              </div>

              {/* Bundle Info */}
              <div className="space-y-3 mb-4">
                <h3 className="font-heading text-lg md:text-xl font-bold text-[#7B011E] line-clamp-2">
                  {bundle.name}
                </h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl md:text-2xl font-bold text-[#7B011E]">
                    {currency}{bundle.offerPrice?.toLocaleString() || 0}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#2A2A2A]/60">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                  <span>{bundle.products?.length || 0} product{bundle.products?.length !== 1 ? 's' : ''} included</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-4 border-t border-[#7B011E]/10">
                <button
                  onClick={() => handleEdit(bundle)}
                  className="flex-1 px-4 py-2.5 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(bundle._id)}
                  className="flex-1 px-4 py-2.5 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 active:bg-red-700 transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      </div>
    </div>
  );
};

export default Bundles;

