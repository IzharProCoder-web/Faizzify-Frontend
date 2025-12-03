import React, { useEffect, useState, useMemo } from "react";
import { useAppContext } from "../context/AppContext";
import ProductCard from "../component/ProductCard";
import SEO from "../component/SEO";
import { assets } from "../assets/assets";

const SkeletonCard = () => (
  <div className="border border-gray-500/20 px-1 bg-white w-full animate-pulse">
    <div className="group flex items-center justify-center mb-2">
      <div className="h-32 w-full bg-gray-200"></div>
    </div>
    <div className="text-gray-500/60 text-sm flex flex-col items-start gap-2 mb-2 px-2">
      <div className="h-5 bg-gray-200 rounded w-11/12"></div>
      <div className="flex items-center gap-0.5">
        {Array(5).fill("").map((_, i) => (
          <div key={i} className="w-3 h-3.5 bg-gray-200"></div>
        ))}
        <div className="h-4 w-8 bg-gray-200 rounded ml-1"></div>
      </div>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mt-3 w-full">
        <div className="flex items-center gap-1">
          <div className="h-6 w-12 bg-gray-200"></div>
          <div className="h-4 w-10 bg-gray-200"></div>
        </div>
        <div className="h-[34px] w-full md:w-[80px] bg-gray-200 mt-3"></div>
      </div>
    </div>
  </div>
);

const AllProducts = () => {
  const { products, searchQuery } = useAppContext();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: "",
    sortBy: "name"
  });

  // Get unique categories from products (memoized for performance)
  const availableCategories = useMemo(() => {
    const categories = products
      .filter(product => product.inStock)
      .map(product => product.category)
      .filter((category, index, self) => self.indexOf(category) === index)
      .sort();
    return categories;
  }, [products]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let result = products.filter((product) => product.inStock);

    if (searchQuery.length > 0) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filters.category) {
      result = result.filter((product) => product.category === filters.category);
    }

    if (filters.sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (filters.sortBy === "price-low") {
      result.sort((a, b) => (a.offerPrice || a.price) - (b.offerPrice || b.price));
    } else if (filters.sortBy === "price-high") {
      result.sort((a, b) => (b.offerPrice || b.price) - (a.offerPrice || a.price));
    }

    setFilteredProducts(result);
  }, [searchQuery, products, filters]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      category: "",
      sortBy: "name"
    });
  };

  const inStockProducts = filteredProducts.filter((product) => product.inStock);

  return (
  <>
     <div className="w-full">
        {/* Desktop Banner */}
        <img
          src={assets.allProductBanner}
          alt="All Products Banner"
          className="hidden md:block w-full h-auto object-cover rounded-lg"
        />
        {/* Mobile/Tablet Banner */}
        <img
          src={assets.allProductBannersm}
          alt="All Products Banner"
          className="block md:hidden w-full h-auto object-cover rounded-lg"
        />
      </div>
    <div className="mt-5 flex flex-col px-6 md:px-16 lg:px-24 xl:px-32">
      <SEO
        title="All Products - Premium Perfumes Collection | FAIZIFFY"
        description="Browse our complete collection of premium perfumes and fragrances. Filter by category and find your perfect scent. Shop luxury perfumes with exclusive offers at FAIZIFFY."
        keywords="all perfumes, perfume collection, luxury fragrances, perfume categories, shop perfumes, FAIZIFFY products"
        url="https://faiziffy.com/products"
      />
      
      {/* Banner Section - Responsive */}
   

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 ">
        <div className="flex flex-col items-start w-max mb-4 sm:mb-0">
          <p className="font-heading text-2xl font-medium uppercase text-[#7B011E]">All Products</p>
          <div className="w-16 h-0.5 bg-[#7B011E] rounded-full"></div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2 border border-[#7B011E]/30 rounded-lg bg-white hover:bg-[#F5F1E6] hover:border-[#7B011E] text-[#2A2A2A] transition-colors"
          >
            {showFilters ? "Hide Filters" : "Show Filters"}
          </button>
          
          <select
            value={filters.sortBy}
            onChange={(e) => handleFilterChange("sortBy", e.target.value)}
            className="px-4 py-2 border border-[#7B011E]/30 rounded-lg bg-white text-[#2A2A2A] focus:outline-none focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E]"
          >
            <option value="name">Sort by Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {showFilters && (
        <div className="bg-white border border-[#7B011E]/20 p-4 rounded-lg mb-6 shadow-sm">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <label className="block text-sm font-medium text-[#2A2A2A] mb-2">
                Category
              </label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange("category", e.target.value)}
                className="w-full px-3 py-2 border border-[#7B011E]/30 rounded-lg bg-white text-[#2A2A2A] focus:outline-none focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E]"
              >
                <option value="">All Categories</option>
                {availableCategories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="px-4 py-2 text-[#2A2A2A] border border-[#7B011E]/30 rounded-lg hover:bg-[#F5F1E6] hover:border-[#7B011E] transition-colors"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mb-4 text-sm text-[#2A2A2A]">
        Showing {inStockProducts.length} products
        {filters.category && (
          <span className="ml-2">
            (filtered)
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-5">
        {loading
          ? Array(10)
              .fill(null)
              .map((_, i) => <SkeletonCard key={`sk-${i}`} />)
          : inStockProducts.length > 0
          ? inStockProducts.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))
          : <p className="col-span-full text-center text-[#2A2A2A]/70 py-8">
              No products found matching your criteria
            </p>}
      </div>
    </div>
  </>
  );
};

export default AllProducts;