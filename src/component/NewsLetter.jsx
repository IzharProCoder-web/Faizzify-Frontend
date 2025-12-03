import React from 'react'

const NewsLetter = () => {
  return (
        <div className="px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 flex flex-col items-center justify-center text-center space-y-2 sm:space-y-3 mb-8 sm:mb-10">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold">Never Miss a Deal!</h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-500/70 pb-4 sm:pb-6 md:pb-8 px-4 max-w-2xl">
                Subscribe to get the latest offers, new arrivals, and exclusive discounts
            </p>
            <form className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between max-w-2xl w-full gap-2 sm:gap-0">
                <input
                    className="border border-gray-300 rounded-md sm:rounded-r-none h-11 sm:h-12 md:h-13 border-r-0 sm:border-r-0 outline-none w-full rounded-r-md sm:rounded-r-none px-3 sm:px-4 text-sm sm:text-base text-gray-500 focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E]"
                    type="email"
                    placeholder="Enter your email id"
                    required
                />
                <button 
                  type="submit" 
                  className="h-11 sm:h-12 md:h-13 px-6 sm:px-8 md:px-12 text-sm sm:text-base text-white bg-[#000] hover:bg-[#fff] hover:text-black transition-all cursor-pointer rounded-md sm:rounded-l-none font-medium"
                >
                    Subscribe
                </button>
            </form>
        </div>
    )
}

export default NewsLetter
