import React, { useState } from 'react'
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';
import { assets } from '../../assets/assets';

const ProductsList = () => {
   const {products, currency, axios, fetchProducts, getSellerAuthConfig} = useAppContext();
   const [editingProduct, setEditingProduct] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    description: "",
    price: "",
    offerPrice: "",
    category: "Men",
    inspireBy: "",
  });
   const [editFiles, setEditFiles] = useState([]);

   const toggleStock = async (id, inStock) => {
     try {
      const {data} = await axios.post('/api/product/stock', {id, inStock}, getSellerAuthConfig());
       if(data.success){
         fetchProducts();
         toast.success(data.message);
       } else {
         toast.error(data.message);
       }
     } catch (err){
       toast.error(err.message);
     }
   };

   const handleEdit = (product) => {
     setEditingProduct(product._id);
    setEditForm({
      name: product.name,
      description: Array.isArray(product.description) ? product.description.join('\n') : product.description,
      price: product.price,
      offerPrice: product.offerPrice,
      category: product.category || "Men",
      inspireBy: product.inspireBy || "",
    });
     setEditFiles([]);
   };

   const handleUpdate = async (e) => {
     e.preventDefault();
     try {
      const productData = {
        name: editForm.name,
        description: editForm.description.split("\n"),
        price: Number(editForm.price),
        offerPrice: Number(editForm.offerPrice),
        category: editForm.category,
        inspireBy: editForm.inspireBy,
      };

       const formData = new FormData();
       formData.append("productData", JSON.stringify(productData));
       for (let i = 0; i < editFiles.length; i++) {
         formData.append("images", editFiles[i]);
       }

       const { data } = await axios.put(`/api/product/${editingProduct}`, formData, getSellerAuthConfig());
       if (data.success) {
         toast.success(data.message);
         setEditingProduct(null);
         fetchProducts();
       } else {
         toast.error(data.message);
       }
     } catch (error) {
       toast.error(error.response?.data?.message || error.message);
     }
   };

   const handleDelete = async (id) => {
     if (!window.confirm("Are you sure you want to delete this product?")) return;
     try {
       const { data } = await axios.delete(`/api/product/${id}`, getSellerAuthConfig());
       if (data.success) {
         toast.success(data.message);
         fetchProducts();
       } else {
         toast.error(data.message);
       }
     } catch (error) {
       toast.error(error.response?.data?.message || error.message);
     }
   };

  return (
    <div className="flex-1 py-4 md:py-10 flex flex-col justify-between overflow-y-scroll bg-[#F5F1E6]">
      <div className="w-full md:p-10 px-4 pb-6">
        {/* Mobile-optimized header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <div className="flex-1">
            <h2 className="font-heading text-xl md:text-2xl font-bold text-[#7B011E] mb-1 md:mb-2">Product Management</h2>
            <p className="text-xs md:text-sm text-[#2A2A2A]/70">Manage all your products from here</p>
          </div>
          <button
            onClick={() => window.location.href = '/seller'}
            className="w-full md:w-auto px-4 md:px-6 py-2.5 bg-[#7B011E] text-white rounded-lg hover:bg-[#5A0015] transition-all duration-300 hover:shadow-lg font-medium flex items-center justify-center gap-2 active:scale-95"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span className="text-sm md:text-base">Add New Product</span>
          </button>
        </div>

        {/* Enhanced Card-based layout for mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:hidden">
          {products.map((product) => (
            <div key={product._id} className="bg-white rounded-xl shadow-md border border-[#7B011E]/10 p-4 hover:shadow-lg transition-all duration-300 active:scale-[0.98]">
              {/* Product Image */}
              <div className="relative mb-4 overflow-hidden rounded-lg bg-gray-100">
                <img 
                  src={product.image[0]} 
                  alt={product.name} 
                  className="w-full h-48 object-cover rounded-lg transition-transform duration-300 hover:scale-105" 
                />
                <div className="absolute top-3 right-3">
                  <span className={`px-2.5 py-1 text-xs font-semibold rounded-full shadow-md backdrop-blur-sm ${
                    product.inStock 
                      ? 'bg-green-500/90 text-white' 
                      : 'bg-red-500/90 text-white'
                  }`}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-2 mb-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-heading font-semibold text-[#2A2A2A] text-base line-clamp-2 flex-1 leading-tight">
                    {product.name}
                  </h3>
                </div>
                
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-1 bg-[#F5F1E6] text-[#7B011E] rounded-full text-xs font-medium">
                    {product.category || "N/A"}
                  </span>
                  {product.inspireBy && (
                    <span className="text-xs text-[#2A2A2A]/60 italic">
                      by {product.inspireBy}
                    </span>
                  )}
                </div>

                {/* Price Section */}
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="text-lg font-bold text-[#7B011E]">
                    {currency}{product.offerPrice}
                  </span>
                  {product.price > product.offerPrice && (
                    <>
                      <span className="text-xs text-[#2A2A2A]/50 line-through">
                        {currency}{product.price}
                      </span>
                      <span className="text-xs font-medium text-green-600">
                        {Math.round(((product.price - product.offerPrice) / product.price) * 100)}% off
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Stock Toggle */}
              <div className="mb-4 pb-4 border-b border-[#7B011E]/10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#2A2A2A]/70">Stock Status</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      onClick={() => toggleStock(product._id, !product.inStock)}
                      checked={product.inStock} 
                      type="checkbox" 
                      className="sr-only peer" 
                    />
                    <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-[#7B011E] transition-colors duration-200"></div>
                    <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-6 shadow-sm"></span>
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(product)}
                  className="flex-1 px-4 py-2.5 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(product._id)}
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

         {/* Enhanced table for desktop */}
         <div className="hidden md:block bg-white rounded-lg shadow-sm border border-[#7B011E]/20 overflow-hidden">
           <div className="overflow-x-auto">
             <table className="w-full">
               <thead className="bg-[#7B011E]/5">
                 <tr>
                   <th className="px-6 py-4 text-left font-heading font-semibold text-[#7B011E]">Product</th>
                   <th className="px-6 py-4 text-left font-heading font-semibold text-[#7B011E]">Category</th>
                   <th className="px-6 py-4 text-left font-heading font-semibold text-[#7B011E]">Price</th>
                   <th className="px-6 py-4 text-center font-heading font-semibold text-[#7B011E]">Stock Status</th>
                   <th className="px-6 py-4 text-center font-heading font-semibold text-[#7B011E]">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-[#7B011E]/10">
                 {products.map((product, index) => (
                   <tr key={product._id} className="hover:bg-[#F5F1E6]/50 transition-colors">
                     <td className="px-6 py-4">
                       <div className="flex items-center gap-4">
                         <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-[#7B011E]/20">
                           <img src={product.image[0]} alt={product.name} className="w-full h-full object-cover" />
                         </div>
                         <div>
                           <h3 className="font-heading font-semibold text-[#2A2A2A] mb-1">{product.name}</h3>
                           {product.inspireBy && (
                             <p className="text-xs text-[#2A2A2A]/60">Inspired by {product.inspireBy}</p>
                           )}
                         </div>
                       </div>
                     </td>
                     <td className="px-6 py-4">
                       <span className="px-3 py-1 bg-[#F5F1E6] text-[#7B011E] rounded-full text-sm font-medium">
                         {product.category || "N/A"}
                       </span>
                     </td>
                     <td className="px-6 py-4">
                       <div className="flex flex-col">
                         <span className="font-bold text-[#7B011E]">{currency}{product.offerPrice}</span>
                         {product.price > product.offerPrice && (
                           <span className="text-xs text-[#2A2A2A]/50 line-through">{currency}{product.price}</span>
                         )}
                       </div>
                     </td>
                     <td className="px-6 py-4 text-center">
                       <label className="relative inline-flex items-center cursor-pointer">
                         <input 
                           onClick={() => toggleStock(product._id, !product.inStock)}
                           checked={product.inStock} 
                           type="checkbox" 
                           className="sr-only peer" 
                         />
                         <div className="w-14 h-7 bg-gray-300 rounded-full peer peer-checked:bg-[#7B011E] transition-colors duration-200"></div>
                         <span className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-7"></span>
                       </label>
                     </td>
                     <td className="px-6 py-4">
                       <div className="flex items-center justify-center gap-2">
                         <button
                           onClick={() => handleEdit(product)}
                           className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                           title="Edit Product"
                         >
                           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                           </svg>
                         </button>
                         <button
                           onClick={() => handleDelete(product._id)}
                           className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                           title="Delete Product"
                         >
                           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                           </svg>
                         </button>
                       </div>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
         </div>
       </div>

      {editingProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 md:p-4">
          <div className="bg-white rounded-xl md:rounded-lg p-4 md:p-6 max-w-2xl w-full max-h-[95vh] md:max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-5 md:mb-6 pb-3 border-b border-[#7B011E]/10">
              <h3 className="text-lg md:text-xl font-heading font-bold text-[#7B011E]">Edit Product</h3>
              <button 
                onClick={() => setEditingProduct(null)} 
                className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors active:scale-95"
                aria-label="Close"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleUpdate} className="space-y-4 md:space-y-5">
              {/* Product Name */}
              <div>
                <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">Product Name</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7B011E]/50 focus:border-transparent transition-all"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">Description</label>
                <textarea
                  value={editForm.description}
                  onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7B011E]/50 focus:border-transparent transition-all resize-none"
                  rows={4}
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">Category</label>
                <select
                  value={editForm.category}
                  onChange={(e) => setEditForm({...editForm, category: e.target.value})}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7B011E]/50 focus:border-transparent transition-all bg-white"
                  required
                >
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="Unisex">Unisex</option>
                </select>
              </div>

              {/* Price and Offer Price - Responsive Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">Price</label>
                  <input
                    type="number"
                    value={editForm.price}
                    onChange={(e) => setEditForm({...editForm, price: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7B011E]/50 focus:border-transparent transition-all"
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">Offer Price</label>
                  <input
                    type="number"
                    value={editForm.offerPrice}
                    onChange={(e) => setEditForm({...editForm, offerPrice: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7B011E]/50 focus:border-transparent transition-all"
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
              </div>

              {/* Inspire By */}
              <div>
                <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">Inspire By</label>
                <input
                  type="text"
                  value={editForm.inspireBy}
                  onChange={(e) => setEditForm({...editForm, inspireBy: e.target.value})}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7B011E]/50 focus:border-transparent transition-all"
                  placeholder="Optional"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-semibold text-[#2A2A2A] mb-2">Update Images (optional)</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {Array(4).fill("").map((_, index) => (
                    <label key={index} className="cursor-pointer group">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const updateFiles = [...editFiles];
                          updateFiles[index] = e.target.files[0];
                          setEditFiles(updateFiles);
                        }}
                        className="hidden"
                      />
                      <div className="relative aspect-square rounded-lg border-2 border-dashed border-gray-300 group-hover:border-[#7B011E] transition-colors overflow-hidden bg-gray-50">
                        <img
                          src={editFiles[index] ? URL.createObjectURL(editFiles[index]) : assets.upload_area}
                          alt="Upload"
                          className="w-full h-full object-cover"
                        />
                        {!editFiles[index] && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button 
                  type="submit" 
                  className="flex-1 px-6 py-3 bg-[#7B011E] text-white rounded-lg hover:bg-[#5A0015] transition-all duration-200 font-semibold shadow-md hover:shadow-lg active:scale-95"
                >
                  Update Product
                </button>
                <button 
                  type="button" 
                  onClick={() => setEditingProduct(null)} 
                  className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all duration-200 font-semibold active:scale-95"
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
export default ProductsList
