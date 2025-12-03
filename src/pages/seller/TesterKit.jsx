import React, { useState, useEffect } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { assets } from "../../assets/assets";

const TesterKit = () => {
  const { axios, currency, getSellerAuthConfig } = useAppContext();
  const [testerKits, setTesterKits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingKit, setEditingKit] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    description: "",
    price: "",
    offerPrice: "",
  });
  const [editFile, setEditFile] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState({
    name: "",
    description: "",
    price: "",
    offerPrice: "",
  });
  const [addFile, setAddFile] = useState(null);

  const fetchTesterKits = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/tester-kit/list");
      if (data.success) {
        setTesterKits(data.testerKits);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Failed to fetch tester kits");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTesterKits();
  }, []);

  const onSubmitHandler = async (event) => {
    try {
      event.preventDefault();

      if (!addFile) {
        toast.error("Image is required");
        return;
      }
      if (!addForm.name || !addForm.description || !addForm.price || !addForm.offerPrice) {
        toast.error("All fields are required");
        return;
      }

      const testerKitData = {
        name: addForm.name,
        description: addForm.description,
        price: Number(addForm.price),
        offerPrice: Number(addForm.offerPrice),
      };

      const formData = new FormData();
      formData.append("testerKitData", JSON.stringify(testerKitData));
      formData.append("image", addFile);

      const { data } = await axios.post("/api/tester-kit/add", formData, getSellerAuthConfig());

      if (data.success) {
        toast.success(data.message);
        setAddForm({ name: "", description: "", price: "", offerPrice: "" });
        setAddFile(null);
        setShowAddForm(false);
        fetchTesterKits();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "An error occurred");
    }
  };

  const toggleStock = async (id, inStock) => {
    try {
      const { data } = await axios.post("/api/tester-kit/stock", { id, inStock }, getSellerAuthConfig());
      if (data.success) {
        fetchTesterKits();
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  const handleEdit = (kit) => {
    setEditingKit(kit._id);
    setEditForm({
      name: kit.name,
      description: kit.description,
      price: kit.price,
      offerPrice: kit.offerPrice,
    });
    setEditFile(null);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const testerKitData = {
        name: editForm.name,
        description: editForm.description,
        price: Number(editForm.price),
        offerPrice: Number(editForm.offerPrice),
      };

      const formData = new FormData();
      formData.append("testerKitData", JSON.stringify(testerKitData));
      if (editFile) {
        formData.append("image", editFile);
      }

      const { data } = await axios.put(`/api/tester-kit/${editingKit}`, formData, getSellerAuthConfig());
      if (data.success) {
        toast.success(data.message);
        setEditingKit(null);
        fetchTesterKits();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this tester kit?")) return;
    try {
      const { data } = await axios.delete(`/api/tester-kit/${id}`, getSellerAuthConfig());
      if (data.success) {
        toast.success(data.message);
        fetchTesterKits();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#F5F1E6]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#7B011E]/20 border-t-[#7B011E] rounded-full animate-spin"></div>
          <p className="text-base font-medium text-[#2A2A2A]/70">Loading tester kits...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 py-6 md:py-10 flex flex-col justify-between overflow-y-scroll bg-[#F5F1E6] min-h-screen">
      <div className="w-full md:p-10 px-4 pb-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div className="flex-1">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#7B011E] mb-2">Tester Kit Management</h2>
            <p className="text-sm md:text-base text-[#2A2A2A]/70">Manage and organize your tester kits inventory</p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full md:w-auto px-6 md:px-8 py-3 bg-[#7B011E] text-white rounded-xl hover:bg-[#5A0015] transition-all duration-300 hover:shadow-xl font-semibold flex items-center justify-center gap-2.5 active:scale-[0.98] shadow-md hover:shadow-[#7B011E]/20"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            <span className="text-sm md:text-base">Add New Tester Kit</span>
          </button>
        </div>

        {/* Mobile Card Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:hidden">
          {testerKits.length === 0 ? (
            <div className="col-span-full text-center py-16 px-4">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#7B011E]/10 mb-4">
                <svg className="w-10 h-10 text-[#7B011E]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-[#2A2A2A] mb-2">No Tester Kits Yet</h3>
              <p className="text-sm text-[#2A2A2A]/60 mb-6 max-w-sm mx-auto">Get started by adding your first tester kit to your inventory</p>
              <button
                onClick={() => setShowAddForm(true)}
                className="px-6 py-2.5 bg-[#7B011E] text-white rounded-lg hover:bg-[#5A0015] transition-colors font-medium text-sm"
              >
                Add Your First Kit
              </button>
            </div>
          ) : (
            testerKits.map((kit) => (
              <div key={kit._id} className="bg-white rounded-2xl shadow-sm border border-[#7B011E]/10 p-5 hover:shadow-xl hover:border-[#7B011E]/20 transition-all duration-300 active:scale-[0.98] group">
                <div className="relative mb-5 overflow-hidden rounded-xl bg-gradient-to-br from-gray-50 to-gray-100">
                  <img
                    src={kit.image}
                    alt={kit.name}
                    className="w-full h-52 object-cover rounded-xl transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-3 right-3">
                    <span className={`px-3 py-1.5 text-xs font-bold rounded-full shadow-lg backdrop-blur-md ${
                      kit.inStock
                        ? 'bg-emerald-500/95 text-white'
                        : 'bg-red-500/95 text-white'
                    }`}>
                      {kit.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mb-5">
                  <h3 className="font-heading font-bold text-[#2A2A2A] text-lg line-clamp-2 leading-tight">
                    {kit.name}
                  </h3>
                  <p className="text-sm text-[#2A2A2A]/60 line-clamp-2 leading-relaxed">{kit.description}</p>
                  <div className="flex items-baseline gap-2.5 pt-1">
                    <span className="text-xl font-bold text-[#7B011E]">
                      {currency}{kit.offerPrice}
                    </span>
                    {kit.price > kit.offerPrice && (
                      <>
                        <span className="text-sm text-[#2A2A2A]/40 line-through">
                          {currency}{kit.price}
                        </span>
                        <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                          {Math.round(((kit.price - kit.offerPrice) / kit.price) * 100)}% off
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="mb-5 pb-5 border-b border-[#7B011E]/10">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#2A2A2A]/70">Stock Status</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        onClick={() => toggleStock(kit._id, !kit.inStock)}
                        checked={kit.inStock}
                        type="checkbox"
                        className="sr-only peer"
                      />
                      <div className="w-13 h-7 bg-gray-300 rounded-full peer peer-checked:bg-[#7B011E] transition-colors duration-300 shadow-inner"></div>
                      <span className="absolute left-0.5 top-0.5 w-6 h-6 bg-white rounded-full transition-transform duration-300 ease-in-out peer-checked:translate-x-6 shadow-md"></span>
                    </label>
                  </div>
                </div>

                <div className="flex gap-2.5">
                  <button
                    onClick={() => handleEdit(kit)}
                    className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-xl text-sm font-semibold hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                  >
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(kit._id)}
                    className="flex-1 px-4 py-3 bg-red-500 text-white rounded-xl text-sm font-semibold hover:bg-red-600 active:bg-red-700 transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                  >
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop Table Layout */}
        <div className="hidden md:block bg-white rounded-2xl shadow-lg border border-[#7B011E]/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-[#7B011E]/10 to-[#7B011E]/5">
                <tr>
                  <th className="px-8 py-5 text-left font-heading font-bold text-[#7B011E] text-sm uppercase tracking-wider">Tester Kit</th>
                  <th className="px-8 py-5 text-left font-heading font-bold text-[#7B011E] text-sm uppercase tracking-wider">Description</th>
                  <th className="px-8 py-5 text-left font-heading font-bold text-[#7B011E] text-sm uppercase tracking-wider">Price</th>
                  <th className="px-8 py-5 text-center font-heading font-bold text-[#7B011E] text-sm uppercase tracking-wider">Stock Status</th>
                  <th className="px-8 py-5 text-center font-heading font-bold text-[#7B011E] text-sm uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#7B011E]/5">
                {testerKits.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-8 py-16 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#7B011E]/10 mb-4">
                          <svg className="w-8 h-8 text-[#7B011E]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-[#2A2A2A] mb-2">No Tester Kits Found</h3>
                        <p className="text-sm text-[#2A2A2A]/60 mb-6">Get started by adding your first tester kit</p>
                        <button
                          onClick={() => setShowAddForm(true)}
                          className="px-6 py-2.5 bg-[#7B011E] text-white rounded-lg hover:bg-[#5A0015] transition-colors font-medium text-sm shadow-md"
                        >
                          Add Your First Kit
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  testerKits.map((kit) => (
                    <tr key={kit._id} className="hover:bg-[#F5F1E6]/30 transition-colors duration-200 group">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <div className="relative w-20 h-20 rounded-xl overflow-hidden border-2 border-[#7B011E]/10 shadow-sm group-hover:border-[#7B011E]/30 transition-colors">
                            <img src={kit.image} alt={kit.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                          </div>
                          <div>
                            <h3 className="font-heading font-bold text-[#2A2A2A] text-base mb-1">{kit.name}</h3>
                            <span className={`inline-block px-2.5 py-1 text-xs font-semibold rounded-full ${
                              kit.inStock
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-red-100 text-red-700'
                            }`}>
                              {kit.inStock ? 'In Stock' : 'Out of Stock'}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <p className="text-sm text-[#2A2A2A]/70 line-clamp-2 max-w-md leading-relaxed">{kit.description}</p>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex flex-col gap-1">
                          <span className="font-bold text-[#7B011E] text-lg">{currency}{kit.offerPrice}</span>
                          {kit.price > kit.offerPrice && (
                            <>
                              <span className="text-sm text-[#2A2A2A]/40 line-through">{currency}{kit.price}</span>
                              <span className="text-xs font-semibold text-emerald-600">
                                {Math.round(((kit.price - kit.offerPrice) / kit.price) * 100)}% off
                              </span>
                            </>
                          )}
                        </div>
                      </td>
                      <td className="px-8 py-5 text-center">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            onClick={() => toggleStock(kit._id, !kit.inStock)}
                            checked={kit.inStock}
                            type="checkbox"
                            className="sr-only peer"
                          />
                          <div className="w-14 h-7 bg-gray-300 rounded-full peer peer-checked:bg-[#7B011E] transition-colors duration-300 shadow-inner"></div>
                          <span className="absolute left-0.5 top-0.5 w-6 h-6 bg-white rounded-full transition-transform duration-300 ease-in-out peer-checked:translate-x-7 shadow-md"></span>
                        </label>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center justify-center gap-3">
                          <button
                            onClick={() => handleEdit(kit)}
                            className="p-2.5 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
                            title="Edit Tester Kit"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDelete(kit._id)}
                            className="p-2.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
                            title="Delete Tester Kit"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-6 md:p-8 max-w-2xl w-full max-h-[95vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6 pb-4 border-b-2 border-[#7B011E]/10">
              <div>
                <h3 className="text-2xl font-heading font-bold text-[#7B011E] mb-1">Add New Tester Kit</h3>
                <p className="text-sm text-[#2A2A2A]/60">Fill in the details to add a new tester kit</p>
              </div>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setAddForm({ name: "", description: "", price: "", offerPrice: "" });
                  setAddFile(null);
                }}
                className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-all duration-200 active:scale-95"
                aria-label="Close"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={onSubmitHandler} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-[#2A2A2A] mb-3">Tester Kit Image <span className="text-red-500">*</span></label>
                <label className="cursor-pointer group">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setAddFile(e.target.files[0])}
                    className="hidden"
                    required
                  />
                  <div className="relative aspect-square rounded-xl border-2 border-dashed border-gray-300 group-hover:border-[#7B011E] transition-all duration-300 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                    <img
                      src={addFile ? URL.createObjectURL(addFile) : assets.upload_area}
                      alt="Upload"
                      className="w-full h-full object-cover"
                    />
                    {!addFile && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-[#7B011E]/10 flex items-center justify-center">
                          <svg className="w-6 h-6 text-[#7B011E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                          </svg>
                        </div>
                        <p className="text-sm font-medium text-[#2A2A2A]/60">Click to upload image</p>
                      </div>
                    )}
                  </div>
                </label>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#2A2A2A] mb-2.5">Tester Kit Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={addForm.name}
                  onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7B011E]/30 focus:border-[#7B011E] transition-all bg-white"
                  placeholder="Enter tester kit name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#2A2A2A] mb-2.5">Description <span className="text-red-500">*</span></label>
                <textarea
                  value={addForm.description}
                  onChange={(e) => setAddForm({ ...addForm, description: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7B011E]/30 focus:border-[#7B011E] transition-all resize-none bg-white"
                  rows={4}
                  placeholder="Enter tester kit description"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-[#2A2A2A] mb-2.5">Price <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    value={addForm.price}
                    onChange={(e) => setAddForm({ ...addForm, price: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7B011E]/30 focus:border-[#7B011E] transition-all bg-white"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#2A2A2A] mb-2.5">Offer Price <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    value={addForm.offerPrice}
                    onChange={(e) => setAddForm({ ...addForm, offerPrice: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7B011E]/30 focus:border-[#7B011E] transition-all bg-white"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#7B011E]/10">
                <button
                  type="submit"
                  className="flex-1 px-6 py-3.5 bg-[#7B011E] text-white rounded-xl hover:bg-[#5A0015] transition-all duration-200 font-bold shadow-lg hover:shadow-xl active:scale-[0.98]"
                >
                  Add Tester Kit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false);
                    setAddForm({ name: "", description: "", price: "", offerPrice: "" });
                    setAddFile(null);
                  }}
                  className="flex-1 px-6 py-3.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-semibold active:scale-[0.98]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Form Modal */}
      {editingKit && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-6 md:p-8 max-w-2xl w-full max-h-[95vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6 pb-4 border-b-2 border-[#7B011E]/10">
              <div>
                <h3 className="text-2xl font-heading font-bold text-[#7B011E] mb-1">Edit Tester Kit</h3>
                <p className="text-sm text-[#2A2A2A]/60">Update the tester kit information</p>
              </div>
              <button
                onClick={() => setEditingKit(null)}
                className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-all duration-200 active:scale-95"
                aria-label="Close"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-[#2A2A2A] mb-3">Update Image <span className="text-[#2A2A2A]/50 text-xs font-normal">(optional)</span></label>
                <label className="cursor-pointer group">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setEditFile(e.target.files[0])}
                    className="hidden"
                  />
                  <div className="relative aspect-square rounded-xl border-2 border-dashed border-gray-300 group-hover:border-[#7B011E] transition-all duration-300 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                    <img
                      src={editFile ? URL.createObjectURL(editFile) : testerKits.find(k => k._id === editingKit)?.image || assets.upload_area}
                      alt="Upload"
                      className="w-full h-full object-cover"
                    />
                    {!editFile && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/5">
                        <div className="w-12 h-12 rounded-full bg-[#7B011E]/10 flex items-center justify-center">
                          <svg className="w-6 h-6 text-[#7B011E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                          </svg>
                        </div>
                        <p className="text-sm font-medium text-[#2A2A2A]/60">Click to change image</p>
                      </div>
                    )}
                  </div>
                </label>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#2A2A2A] mb-2.5">Tester Kit Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7B011E]/30 focus:border-[#7B011E] transition-all bg-white"
                  placeholder="Enter tester kit name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#2A2A2A] mb-2.5">Description <span className="text-red-500">*</span></label>
                <textarea
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7B011E]/30 focus:border-[#7B011E] transition-all resize-none bg-white"
                  rows={4}
                  placeholder="Enter tester kit description"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-[#2A2A2A] mb-2.5">Price <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    value={editForm.price}
                    onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7B011E]/30 focus:border-[#7B011E] transition-all bg-white"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#2A2A2A] mb-2.5">Offer Price <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    value={editForm.offerPrice}
                    onChange={(e) => setEditForm({ ...editForm, offerPrice: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7B011E]/30 focus:border-[#7B011E] transition-all bg-white"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#7B011E]/10">
                <button
                  type="submit"
                  className="flex-1 px-6 py-3.5 bg-[#7B011E] text-white rounded-xl hover:bg-[#5A0015] transition-all duration-200 font-bold shadow-lg hover:shadow-xl active:scale-[0.98]"
                >
                  Update Tester Kit
                </button>
                <button
                  type="button"
                  onClick={() => setEditingKit(null)}
                  className="flex-1 px-6 py-3.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-semibold active:scale-[0.98]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TesterKit;

