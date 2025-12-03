// App.jsx
import React, { useEffect } from "react";
import Navbar from "./component/Navbar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import { Toaster } from "react-hot-toast";
import Footer from "./component/Footer";
import { useAppContext } from "./context/AppContext";
import Login from "./component/Login";
import AllProducts from "./pages/AllProducts";
import ProductsDeatil from "./pages/ProductsDeatil";
import ViewBundle from "./pages/ViewBundle";
import Cart from "./pages/Cart";
import MyOrders from "./pages/MyOrders";
import SellerLogin from "./component/seller/SellerLogin";
import SellerLayout from "./pages/seller/SellerLayout";
import AddProducts from "./pages/seller/AddProducts";
import ProductsList from "./pages/seller/ProductsList";
import Order from "./pages/seller/Order";
import Dashboard from "./pages/seller/Dashboard";
import Bundles from "./pages/seller/Bundles";
import TesterKit from "./pages/seller/TesterKit";
import TesterKitDetail from "./pages/TesterKitDetail";
import ContactUS from "./pages/ContactUS";
import FAQ from "./pages/FAQ";
import FirstOrderPopup from "./component/FirstOrderPopup";
import useFirstOrderPopup from "./hooks/useFirstOrderPopup";
import { FaWhatsapp } from "react-icons/fa";
import About from "./pages/About";
import CartAnimation from "./component/CartAnimation";

const App = () => {
  const isSellerPath = useLocation().pathname.includes("seller");
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const isCartPage = location.pathname === "/cart";
  const isAllProductsPage = location.pathname === "/products";
  const isProductDetailPage = location.pathname.includes("/products/");
  const isBundlePage = location.pathname.includes("/bundle/");
  const { showUserLogin, isSeller } = useAppContext();
  const { open, close } = useFirstOrderPopup();

  // Ensure default title and description are set immediately when app loads
  useEffect(() => {
    const defaultTitle = "FAIZIFFY - Premium Perfumes & Fragrances | The Best Perfume Store";
    const defaultDescription = "Discover premium perfumes and fragrances at FAIZIFFY. Shop the best collection of luxury perfumes with exclusive offers and bundles. Free shipping available.";
    
    if (document.title === "Vite + React" || !document.title) {
      document.title = defaultTitle;
    }
    
    // Update or create description meta tag
    let descriptionMeta = document.querySelector('meta[name="description"]');
    if (!descriptionMeta) {
      descriptionMeta = document.createElement("meta");
      descriptionMeta.setAttribute("name", "description");
      document.head.appendChild(descriptionMeta);
    }
    descriptionMeta.setAttribute("content", defaultDescription);
  }, []);

  return (
    <div className="text-default min-h-screen text-[#2A2A2A] bg-[#F5F1E6]">
      {isSellerPath ? null : <Navbar />}
      {showUserLogin ? <Login /> : null}
      <Toaster  />

      {open && <FirstOrderPopup onClose={close} />}

      {!isSellerPath && <CartAnimation />}

      <div
        className={`${
          isSellerPath
            ? ""
            : isHomePage
            ? ""
            : isCartPage
            ? ""
            : isAllProductsPage
            ? ""
            : isProductDetailPage
            ? ""
            : isBundlePage
            ? ""
            : "px-6 md:px-16 lg:px-24 xl:px-32"
        }`}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/contact" element={<ContactUS />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/products" element={<AllProducts />} />
          <Route path="/products/:id" element={<ProductsDeatil />} />
          <Route path="/tester-kit/:id" element={<TesterKitDetail />} />
          <Route path="/bundle/:id" element={<ViewBundle />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/myOrders" element={<MyOrders />} />
          <Route
            path="/seller"
            element={isSeller ? <SellerLayout /> : <SellerLogin />}
          >
            <Route index element={isSeller ? <AddProducts /> : null} />
            <Route path="/seller/dashboard" element={<Dashboard />} />
            <Route path="/seller/product-list" element={<ProductsList />} />
            <Route path="/seller/orders" element={<Order />} />
            <Route path="/seller/bundles" element={<Bundles />} />
            <Route path="/seller/tester-kit" element={<TesterKit />} />
          </Route>
        </Routes>
      </div>

      {!isSellerPath && <Footer />}

      {!isSellerPath && (
        <a
          href="https://wa.me/+923315011674"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors duration-200 flex items-center justify-center z-50"
        >
          <FaWhatsapp className="w-6 h-6" />
        </a>
      )}
    </div>
  );
};

export default App;
