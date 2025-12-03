/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY;

  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isSeller, setIsSeller] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [products, setProducts] = useState([]);
  const [testerKits, setTesterKits] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [cartAnimationTrigger, setCartAnimationTrigger] = useState(0);
  const [cartButtonRef, setCartButtonRef] = useState(null);
  const [cartIconRef, setCartIconRef] = useState(null);
  const [sellerToken, setSellerTokenState] = useState(() => {
    if (typeof window === "undefined") {
      return null;
    }
    return localStorage.getItem("sellerToken");
  });

  const updateSellerToken = (token) => {
    setSellerTokenState(token);
    if (typeof window !== "undefined") {
      if (token) {
        localStorage.setItem("sellerToken", token);
      } else {
        localStorage.removeItem("sellerToken");
      }
    }
  };

  const getSellerAuthConfig = useCallback(
    (config = {}) => {
      if (!sellerToken) return config;
      return {
        ...config,
        headers: {
          ...(config.headers || {}),
          Authorization: `Bearer ${sellerToken}`,
        },
      };
    },
    [sellerToken]
  );

  const clearSellerSession = () => {
    setIsSeller(false);
    updateSellerToken(null);
  };

  // Fetch Seller Status
  const fetchSeller = async () => {
    if (!sellerToken) {
      setIsSeller(false);
      return;
    }
    try {
      const { data } = await axios.get("/api/seller/is-auth", getSellerAuthConfig());
      if (data.success) {
        setIsSeller(true);
      } else {
        clearSellerSession();
      }
    } catch {
      clearSellerSession();
    }
  };

  const fetchUser = async () => {
    try {
      const { data } = await axios.get("/api/user/is-auth",{withCredentials:true});
      if (data.success) {
        setUser(data.user);
        setCartItems(data.user.cartItems);
      }
    } catch {
      setUser(null);
    }
  };

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get("/api/product/list", {withCredentials:true});
      if (data.success) {
        setProducts(data.products);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  const fetchTesterKits = async () => {
    try {
      const { data } = await axios.get("/api/tester-kit/list", {withCredentials:true});
      if (data.success) {
        setTesterKits(data.testerKits);
      }
    } catch (err) {
      // Silently fail - tester kits are optional
      console.error("Failed to fetch tester kits:", err.message);
    }
  };

  const addToCart = (itemId, buttonRef = null) => {
    let cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      // Check if it's an object (bundle item) or number (regular item)
      if (typeof cartData[itemId] === 'object' && cartData[itemId].isBundle) {
        cartData[itemId].quantity += 1;
      } else {
        cartData[itemId] += 1;
      }
    } else {
      cartData[itemId] = 1;
    }
    setCartItems(cartData);
    toast.success("Added To Cart ");
    
    // Trigger cart animation if buttonRef is provided
    if (buttonRef) {
      setCartButtonRef(buttonRef);
      setCartAnimationTrigger(prev => prev + 1);
    }
  };

  const addBundleToCart = (bundle) => {
    if (!bundle || !bundle.products || bundle.products.length === 0) {
      toast.error("Bundle is empty");
      return;
    }

    let cartData = structuredClone(cartItems);
    
    // Add all products from bundle with bundle metadata
    bundle.products.forEach((product) => {
      if (product._id) {
        cartData[product._id] = {
          quantity: 1,
          bundleId: bundle._id,
          bundleName: bundle.name,
          bundleImage: bundle.image,
          bundleOfferPrice: bundle.offerPrice,
          bundleProductsCount: bundle.products.length,
          isBundle: true
        };
      }
    });
    
    setCartItems(cartData);
    toast.success(`Bundle "${bundle.name}" added to cart!`);
  };

  const updateCartItem = (itemId, quantity) => {
    let cartData = structuredClone(cartItems);
    // Preserve bundle metadata if it exists
    if (typeof cartData[itemId] === 'object' && cartData[itemId].isBundle) {
      cartData[itemId].quantity = quantity;
    } else {
      cartData[itemId] = quantity;
    }
    setCartItems(cartData);
    toast.success("Cart Updated");
  };

  const removeFromCart = (itemId) => {
    let cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      // Handle bundle items (object) vs regular items (number)
      if (typeof cartData[itemId] === 'object' && cartData[itemId].isBundle) {
        cartData[itemId].quantity -= 1;
        if (cartData[itemId].quantity === 0) {
          delete cartData[itemId];
        }
      } else {
        cartData[itemId] -= 1;
        if (cartData[itemId] === 0) {
          delete cartData[itemId];
        }
      }
    }
    toast.success("remove from cart");
    setCartItems(cartData);
  };

  const removeBundleFromCart = (bundleId) => {
    let cartData = structuredClone(cartItems);
    // Remove all products that belong to this bundle
    for (const itemId in cartData) {
      if (typeof cartData[itemId] === 'object' && cartData[itemId].isBundle && cartData[itemId].bundleId === bundleId) {
        delete cartData[itemId];
      }
    }
    setCartItems(cartData);
    toast.success("Bundle removed from cart");
  };

  const getCartCount = () => {
    let totalCount = 0;
    for (const item in cartItems) {
      // Handle both number (regular item) and object (bundle item)
      if (typeof cartItems[item] === 'object' && cartItems[item].isBundle) {
        totalCount += cartItems[item].quantity;
      } else {
        totalCount += cartItems[item];
      }
    }
    return totalCount;
  };

const getCartAmount = () => {
  let totalAmount = 0;
  const processedBundles = new Set(); // Track processed bundles to avoid double counting
  
  for (const itemId in cartItems) {
    const cartItem = cartItems[itemId];
    
    // Handle tester kits (prefixed with "testerkit-")
    if (itemId.startsWith("testerkit-")) {
      const testerKitId = itemId.replace("testerkit-", "");
      const testerKit = testerKits.find((kit) => kit._id === testerKitId);
      if (testerKit && cartItem > 0 && testerKit.offerPrice !== undefined) {
        totalAmount += testerKit.offerPrice * cartItem;
      }
    } else {
      // Handle bundle items (object) vs regular items (number)
      if (typeof cartItem === 'object' && cartItem.isBundle) {
        // For bundle items, calculate bundle price once per bundle
        if (cartItem.quantity > 0 && cartItem.bundleOfferPrice !== undefined && !processedBundles.has(cartItem.bundleId)) {
          // Add bundle price once (not per product)
          totalAmount += cartItem.bundleOfferPrice * cartItem.quantity;
          processedBundles.add(cartItem.bundleId);
        }
      } else {
        // Regular product
        const itemInfo = products.find((product) => product._id === itemId);
        if (itemInfo && cartItem > 0 && itemInfo.offerPrice !== undefined) {
          totalAmount += itemInfo.offerPrice * cartItem;
        }
      }
    }
  }
  return Math.floor(totalAmount * 100) / 100;
};

  useEffect(() => {
    fetchProducts();
    fetchTesterKits();
    fetchUser();
  }, []);

  useEffect(() => {
    fetchSeller();
  }, [sellerToken]);

  useEffect(() => {
    const updateCart = async () => {
      try {
        const { data } = await axios.post("/api/cart/update", { cartItems });
        if (!data.success) {
          toast.error(data.message);
        }
      } catch (err) {
        toast.error(err.message);
      }
    };

    if (user) {
      updateCart()
    }


  }, [cartItems]);

  const value = {
    user,
    setUser,
    isSeller,
    setIsSeller,
    sellerToken,
    setSellerToken: updateSellerToken,
    getSellerAuthConfig,
    clearSellerSession,
    navigate,
    showUserLogin,
    setShowUserLogin,
    products,
    testerKits,
    currency,
    addToCart,
    addBundleToCart,
    updateCartItem,
    removeFromCart,
    removeBundleFromCart,
    cartItems,
    searchQuery,
    setSearchQuery,
    getCartAmount,
    getCartCount,
    axios,
    fetchProducts,
    setCartItems,
    cartAnimationTrigger,
    cartIconRef,
    cartButtonRef,
    setCartIconRef,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  return useContext(AppContext);
};