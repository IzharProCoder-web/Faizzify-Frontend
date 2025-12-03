import React, { useState } from "react";
import { assets } from "../../assets/assets"; // Remove categories import
import toast from "react-hot-toast";
import { useAppContext } from "../../context/AppContext";

const AddProducts = () => {
  const [files, setFiles] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [offerPrice, setOfferPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [inspireBy, setInspireBy] = useState("");

  const { axios, getSellerAuthConfig } = useAppContext();

  const onSubmitHandler = async (event) => {
    try {
      event.preventDefault();

      // Validate required fields
      if (!files.length) {
        toast.error("At least one image is required");
        return;
      }
      if (!description) {
        toast.error("Description is required");
        return;
      }

      const productData = {
        name,
        description: description.split("\n"),
        price: Number(price),
        offerPrice: Number(offerPrice),
        category,
        inspireBy,
      };

      const formData = new FormData();
      formData.append("productData", JSON.stringify(productData));
      for (let i = 0; i < files.length; i++) {
        formData.append("images", files[i]);
      }

      const { data } = await axios.post("/api/product/add", formData, getSellerAuthConfig());

      if (data.success) {
        toast.success(data.message);
        setName("");
        setDescription("");
        setPrice("");
        setOfferPrice("");
        setCategory("Men");
        setInspireBy("");
        setFiles([]);
        files.forEach((file) => URL.revokeObjectURL(URL.createObjectURL(file)));
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || error.message || "An error occurred"
      );
    }
  };

  return (
    <div className="no-scrollbar flex-1 h-[95vh] overflow-y-scroll flex flex-col justify-between">
      <form
        onSubmit={onSubmitHandler}
        className="md:p-10 p-4 space-y-5 max-w-lg"
      >
        <div>
          <p className="text-base font-medium text-black">Product Image</p>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            {Array(4)
              .fill("")
              .map((_, index) => (
                <label key={index} htmlFor={`image${index}`}>
                  <input
                    onChange={(e) => {
                      const updateFiles = [...files];
                      updateFiles[index] = e.target.files[0];
                      setFiles(updateFiles);
                    }}
                    accept="image/*"
                    type="file"
                    id={`image${index}`}
                    hidden
                  />
                  <img
                    className="max-w-24 cursor-pointer filter grayscale"
                    src={
                      files[index]
                        ? URL.createObjectURL(files[index])
                        : assets.upload_area
                    }
                    alt={
                      files[index]
                        ? "Uploaded product image"
                        : "Upload product image"
                    }
                    width={100}
                    height={100}
                  />
                </label>
              ))}
          </div>
        </div>
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium text-black" htmlFor="product-name">
            Product Name
          </label>
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            id="product-name"
            type="text"
            placeholder="Enter Product Name"
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 focus:border-black transition"
            required
          />
        </div>
        <div className="flex flex-col gap-1 max-w-md">
          <label
            className="text-base font-medium text-black"
            htmlFor="product-description"
          >
            Product Description
          </label>
          <textarea
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            id="product-description"
            rows={4}
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 focus:border-black resize-none transition"
            placeholder="Enter Product Description"
            required
          ></textarea>
        </div>
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium text-black" htmlFor="product-category">
            Product Category
          </label>
          <select
            onChange={(e) => setCategory(e.target.value)}
            value={category}
            id="product-category"
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 focus:border-black transition"
            required
          >
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Unisex">Unisex</option>
          </select>
        </div>
        <div className="flex items-center gap-5 flex-wrap">
          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium text-black" htmlFor="product-price">
              Product Price
            </label>
            <input
              onChange={(e) => setPrice(e.target.value)}
              value={price}
              id="product-price"
              type="number"
              min="0"
              placeholder="0"
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 focus:border-black transition"
              required
            />
          </div>
          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium text-black" htmlFor="offer-price">
              Offer Price
            </label>
            <input
              onChange={(e) => setOfferPrice(e.target.value)}
              value={offerPrice}
              id="offer-price"
              type="number"
              placeholder="0"
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 focus:border-black transition"
              required
            />
          </div>
        </div>
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium text-black" htmlFor="inspire-by">
            Inspire By
          </label>
          <input
            onChange={(e) => setInspireBy(e.target.value)}
            value={inspireBy}
            id="inspire-by"
            type="text"
            placeholder="Tag influencers, trends, or themes"
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 focus:border-black transition"
          />
        </div>
        <button className="px-8 py-2.5 bg-black cursor-pointer text-white font-medium rounded hover:bg-gray-800 transition">
          ADD
        </button>
      </form>
    </div>
  );
};

export default AddProducts;