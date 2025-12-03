import React, { useState, useEffect } from "react";
import { categories } from "../assets/assets";
import {useAppContext} from '../context/AppContext'

const CategorySkeleton = () => (
  <div className="group cursor-pointer py-4 sm:py-5 px-2 sm:px-3 gap-2 rounded-lg flex flex-col justify-center items-center animate-pulse bg-gray-200">
    <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gray-300 rounded"></div>
    <div className="h-4 w-16 bg-gray-300 rounded mt-2"></div>
  </div>
);

const Categories = () => {
    const {navigate} = useAppContext()
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const timer = setTimeout(() => setLoading(false), 500);
      return () => clearTimeout(timer);
    }, []);

  return (
    <div className="mt-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-24">
      {loading ? (
        <div className="h-8 bg-gray-200 rounded w-32 mb-4 animate-pulse"></div>
      ) : (
        <p className="text-xl sm:text-2xl md:text-3xl font-medium">Categories</p>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 mt-4 sm:mt-6 gap-3 sm:gap-4 md:gap-6">
        {loading ? (
          Array(7).fill(null).map((_, i) => (
            <CategorySkeleton key={i} />
          ))
        ) : (
          categories.map((category, index) =>(
          <div 
            key={index}
            onClick={() => {navigate(`/products/${category.path.toLowerCase()}`)}}
            style={{backgroundColor: category.bgColor}}
            className="group cursor-pointer py-4 sm:py-5 px-2 sm:px-3 gap-2 rounded-lg flex flex-col justify-center items-center transition-transform duration-200 hover:scale-105"
          >
            <img 
              src={category.image} 
              alt={category.text}
              className="group-hover:scale-110 transition-transform duration-300 max-w-20 sm:max-w-24 md:max-w-28 w-full h-auto object-contain" 
            />
            <p className="text-xs sm:text-sm font-medium text-center mt-1 sm:mt-2 line-clamp-2">{category.text}</p>
          </div>
        ))
        )}
      </div>
    </div>
  );
};

export default Categories;
