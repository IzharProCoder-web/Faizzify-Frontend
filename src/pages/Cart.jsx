/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const CartItemSkeleton = () => (
  <div className="flex flex-col md:flex-row md:items-center gap-4 py-6 border-b border-[#7B011E]/10 animate-pulse">
    <div className="flex-1 flex items-start gap-4">
      <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-200 rounded-lg"></div>
      <div className="flex-1 min-w-0 space-y-2">
        <div className="h-6 bg-gray-200 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/3"></div>
      </div>
    </div>
    <div className="flex items-center justify-between md:justify-center md:w-32">
      <div className="h-10 w-20 bg-gray-200 rounded"></div>
    </div>
    <div className="flex items-center justify-between md:justify-center md:w-32">
      <div className="h-6 bg-gray-200 rounded w-16"></div>
    </div>
    <div className="flex items-center justify-end md:justify-center md:w-32">
      <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
    </div>
  </div>
);

const CartSkeleton = () => (
  <div className="min-h-screen bg-[#F5F1E6]">
    <div className="max-w-7xl  lg:px-8 py-8">
      <div className="flex flex-col-reverse lg:flex-row md:gap-8 gap-4">
        <div className="flex-1">
          <div className="bg-white rounded-lg shadow-sm border border-[#7B011E]/20 p-6 animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>
            <div className="space-y-6">
              <CartItemSkeleton />
              <CartItemSkeleton />
              <CartItemSkeleton />
            </div>
          </div>
        </div>
        <div className="lg:max-w-md w-full">
          <div className="bg-white rounded-lg shadow-sm border border-[#7B011E]/20 p-6 animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-32 mb-6"></div>
            <div className="space-y-4">
              <div className="h-20 bg-gray-200 rounded"></div>
              <div className="h-12 bg-gray-200 rounded"></div>
              <div className="h-24 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Cart = () => {
  const {
    products,
    testerKits,
    cartItems,
    removeFromCart,
    removeBundleFromCart,
    updateCartItem,
    currency,
    navigate,
    getCartCount,
    getCartAmount,
    axios,
    user,
    setCartItems,
  } = useAppContext();

  const [cartArray, setCartArray] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [showAddress, setShowAddress] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentOption, setPaymentOption] = useState("COD");
  const [addressError, setAddressError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showAddAddressForm, setShowAddAddressForm] = useState(false);
  
  // Guest checkout form state
  const [guestForm, setGuestForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    street: "",
    city: "",
    district: "",
    postalCode: "",
    phone: "",
  });
  const [emailError, setEmailError] = useState(false);
  const [guestFormErrors, setGuestFormErrors] = useState({});

  // Authenticated user address form state
  const [addressForm, setAddressForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    district: "",
    postalCode: "",
    phone: "",
  });
  const [addressFormErrors, setAddressFormErrors] = useState({});

  const fieldLabels = {
    email: "Email address",
    firstName: "First name",
    lastName: "Last name",
    street: "Street address",
    city: "City",
    district: "District",
    postalCode: "Postal code",
    phone: "Phone number",
  };

  const ADDRESS_ERROR_MESSAGE =
    "Street address should include letters and be at least 5 characters";
  const PHONE_ERROR_MESSAGE = "Phone number must be exactly 11 digits";
  const REQUIRED_FIELD_MESSAGE = "This field is required";

  const validateAddressString = (value = "") => {
    const trimmed = value.trim();
    return trimmed.length >= 5 && /[A-Za-z]/.test(trimmed);
  };

  const validatePhoneNumber = (value = "") => /^\d{11}$/.test(value.trim());

  const getStreetError = (value = "") => {
    // No validation for street field
    return "";
  };

  const getPhoneError = (value) => {
    if (!value || value.trim() === "") {
      return "Phone number is required";
    }
    if (!validatePhoneNumber(value)) {
      return PHONE_ERROR_MESSAGE;
    }
    return "";
  };

  const getRequiredFieldError = (value, label = REQUIRED_FIELD_MESSAGE) => {
    if (!value || value.trim() === "") {
      return typeof label === "string" ? label : REQUIRED_FIELD_MESSAGE;
    }
    return "";
  };

  const updateFieldErrors = (prevErrors, field, errorMessage) => {
    if (errorMessage) {
      return { ...prevErrors, [field]: errorMessage };
    }
    if (prevErrors[field]) {
      const { [field]: _, ...rest } = prevErrors;
      return rest;
    }
    return prevErrors;
  };

  const getCart = (products, testerKits = []) => {
    let tempArray = [];
    const bundleGroups = new Map(); // Group bundle items together
    
    for (const key in cartItems) {
      // Handle tester kits (prefixed with "testerkit-")
      if (key.startsWith("testerkit-")) {
        const testerKitId = key.replace("testerkit-", "");
        const testerKit = testerKits.find((kit) => kit._id === testerKitId);
        if (testerKit) {
          const cartItem = cartItems[key];
          const kitWithQuantity = {
            ...testerKit,
            quantity: cartItem,
            isTesterKit: true,
          };
          tempArray.push(kitWithQuantity);
        }
      } else {
        // Handle regular products
        const product = products.find((item) => item._id === key);
        if (product) {
          const cartItem = cartItems[key];
          
          // Check if it's a bundle item
          if (typeof cartItem === 'object' && cartItem.isBundle) {
            product.quantity = cartItem.quantity;
            product.isBundle = true;
            product.bundleId = cartItem.bundleId;
            product.bundleName = cartItem.bundleName;
            product.bundleImage = cartItem.bundleImage;
            product.bundleOfferPrice = cartItem.bundleOfferPrice;
            product.bundleProductsCount = cartItem.bundleProductsCount;
            
            // Group bundle items by bundleId
            if (!bundleGroups.has(cartItem.bundleId)) {
              bundleGroups.set(cartItem.bundleId, {
                bundleId: cartItem.bundleId,
                bundleName: cartItem.bundleName,
                bundleImage: cartItem.bundleImage,
                bundleOfferPrice: cartItem.bundleOfferPrice,
                bundleProductsCount: cartItem.bundleProductsCount,
                quantity: cartItem.quantity,
                products: []
              });
            }
            bundleGroups.get(cartItem.bundleId).products.push(product);
          } else {
            // Regular product
            product.quantity = cartItem;
            if (cartItem && typeof cartItem === 'object' && cartItem.selectedSize) {
              product.selectedSize = cartItem.selectedSize;
              product.displayPrice = cartItem.displayPrice;
            }
            tempArray.push(product);
          }
        }
      }
    }
    
    // Add bundle groups to cart array (one entry per bundle)
    bundleGroups.forEach((bundleGroup) => {
      // Use first product as representative, but override name and image
      const bundleProduct = {
        ...bundleGroup.products[0],
        name: bundleGroup.bundleName,
        image: [bundleGroup.bundleImage],
        quantity: bundleGroup.quantity,
        isBundle: true,
        bundleId: bundleGroup.bundleId,
        bundleProductsCount: bundleGroup.bundleProductsCount,
        bundleOfferPrice: bundleGroup.bundleOfferPrice,
        displayPrice: bundleGroup.bundleOfferPrice
      };
      tempArray.push(bundleProduct);
    });
    
    setCartArray(tempArray);
  };

  const getUserAddress = async () => {
    try {
      const { data } = await axios.get("/api/address/get", { withCredentials: true });
      if (data.success) {
        const addresses = data.addresses || [];
        setAddresses(addresses);
        if (addresses.length > 0) {
          setSelectedAddress(addresses[0]);
          setAddressError(false);
        } else {
          setSelectedAddress(null);
          setAddressError(true);
        }
      } else {
        toast.error(data.message || "Failed to load addresses");
        setAddressError(true);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load addresses");
      setAddressError(true);
    }
  };

  const handleAddAddress = () => {
    if (!user) {
      toast.error("Please login to add address");
      return;
    }
    setShowAddAddressForm(true);
    setShowAddress(false);
  };

  const handleSaveAddress = async () => {
    // Validate address form
    const errors = {};

    ["firstName", "lastName", "city", "district", "postalCode"].forEach((field) => {
      const error = getRequiredFieldError(addressForm[field], `${fieldLabels[field]} is required`);
      if (error) errors[field] = error;
    });

    if (!addressForm.email || !validateEmail(addressForm.email)) {
      errors.email = "Valid email is required";
    }

    const streetError = getStreetError(addressForm.street);
    if (streetError) errors.street = streetError;

    const phoneError = getPhoneError(addressForm.phone);
    if (phoneError) errors.phone = phoneError;

    setAddressFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      toast.error("Please fill in all required fields correctly");
      return;
    }

    try {
      const { data } = await axios.post(
        "/api/address/add",
        {
          firstName: addressForm.firstName,
          lastName: addressForm.lastName,
          email: addressForm.email,
          street: addressForm.street,
          city: addressForm.city,
          district: addressForm.district,
          postalCode: addressForm.postalCode,
          phone: addressForm.phone,
        },
        { withCredentials: true }
      );

      if (data.success) {
        toast.success(data.message);
        // Reset form
        setAddressForm({
          firstName: "",
          lastName: "",
          email: "",
          street: "",
          city: "",
          district: "",
          postalCode: "",
          phone: "",
        });
        setAddressFormErrors({});
        setShowAddAddressForm(false);
        // Refresh addresses
        getUserAddress();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "An error occurred");
    }
  };

  const handleAddressSelection = () => {
    if (!user) {
      toast.error("Please login to add address");
      return;
    }
    
    if (addresses.length === 0) {
      toast.error("Please login to add address");
      return;
    }
    
    setShowAddress(!showAddress);
  };

  useEffect(() => {
    // Scroll to top when cart page loads
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if ((products.length > 0 || testerKits.length > 0) && cartItems) {
      getCart(products, testerKits);
      setLoading(false);
    } else if (products.length === 0 && testerKits.length === 0) {
      const timer = setTimeout(() => setLoading(false), 500);
      return () => clearTimeout(timer);
    }
  }, [products, testerKits, cartItems]);

  useEffect(() => {
    if (user) {
      getUserAddress();
    } else {
      setAddresses([]);
      setSelectedAddress(null);
      setAddressError(true);
    }
  }, [user]);

  // Validate email format
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleGuestInputChange = (field, value) => {
    setGuestForm((prev) => ({ ...prev, [field]: value }));
    let errorMessage = "";

    switch (field) {
      case "email":
        if (!value || !validateEmail(value)) {
          errorMessage = "Valid email is required";
        }
        break;
      case "firstName":
      case "lastName":
      case "city":
      case "district":
      case "postalCode":
        errorMessage = getRequiredFieldError(value, `${fieldLabels[field] || "This field"} is required`);
        break;
      case "street":
        errorMessage = getStreetError(value);
        break;
      case "phone":
        errorMessage = getPhoneError(value);
        break;
      default:
        break;
    }

    setGuestFormErrors((prevErrors) => updateFieldErrors(prevErrors, field, errorMessage));
  };

  const handleAddressInputChange = (field, value) => {
    setAddressForm((prev) => ({ ...prev, [field]: value }));
    let errorMessage = "";

    switch (field) {
      case "email":
        if (!value || !validateEmail(value)) {
          errorMessage = "Valid email is required";
        }
        break;
      case "firstName":
      case "lastName":
      case "city":
      case "district":
      case "postalCode":
        errorMessage = getRequiredFieldError(value, `${fieldLabels[field] || "This field"} is required`);
        break;
      case "street":
        errorMessage = getStreetError(value);
        break;
      case "phone":
        errorMessage = getPhoneError(value);
        break;
      default:
        break;
    }

    setAddressFormErrors((prevErrors) => updateFieldErrors(prevErrors, field, errorMessage));
  };

  // Validate guest form
  const validateGuestForm = () => {
    const errors = {};

    const emailError = !guestForm.email || !validateEmail(guestForm.email) ? "Valid email is required" : "";
    if (emailError) errors.email = emailError;

    ["firstName", "lastName", "city", "district", "postalCode"].forEach((field) => {
      const error = getRequiredFieldError(guestForm[field], `${fieldLabels[field]} is required`);
      if (error) errors[field] = error;
    });

    const streetError = getStreetError(guestForm.street);
    if (streetError) errors.street = streetError;

    const phoneError = getPhoneError(guestForm.phone);
    if (phoneError) errors.phone = phoneError;

    setGuestFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const placeOrder = async () => {
    try {
      if (cartArray.length === 0) {
        toast.error("Your cart is empty");
        return;
      }

      let orderAddress;
      let customerEmail = null;
      let customerName = null;

      // Handle authenticated vs guest checkout
      if (user) {
        // Authenticated user
        if (!selectedAddress) {
          toast.error("Please select delivery address");
          setAddressError(true);
          return;
        }
        // Send only the address ID for authenticated users (backend expects ObjectId)
        // Convert to string if it's an ObjectId object
        orderAddress = selectedAddress._id ? String(selectedAddress._id) : selectedAddress;
      } else {
        // Guest checkout - validate form
        if (!validateGuestForm()) {
          toast.error("Please fill in all required fields correctly");
          return;
        }
        orderAddress = {
          firstName: guestForm.firstName,
          lastName: guestForm.lastName,
          email: guestForm.email,
          street: guestForm.street,
          city: guestForm.city,
          district: guestForm.district,
          postalCode: guestForm.postalCode,
          phone: guestForm.phone,
        };
        customerEmail = guestForm.email;
        customerName = `${guestForm.firstName} ${guestForm.lastName}`;
      }

      if (paymentOption === "COD") {
        // Build items array - for bundles, include all products from the bundle
        const orderItems = [];
        cartArray.forEach((item) => {
          if (item.isTesterKit) {
            // Handle tester kit
            orderItems.push({
              testerKit: item._id,
              quantity: item.quantity,
              price: item.offerPrice || item.price
            });
          } else if (item.isBundle && item.bundleId) {
            // For bundle items, add all products from the bundle
            Object.keys(cartItems).forEach(productId => {
              const cartItem = cartItems[productId];
              if (typeof cartItem === 'object' && cartItem.isBundle && cartItem.bundleId === item.bundleId) {
                const product = products.find(p => p._id === productId);
                if (product) {
                  orderItems.push({
                    product: productId,
                    quantity: cartItem.quantity,
                    selectedSize: product.selectedSize || '50ml',
                    price: item.bundleOfferPrice / item.bundleProductsCount // Distribute bundle price across products
                  });
                }
              }
            });
          } else {
            // Regular product
            orderItems.push({
              product: item._id,
              quantity: item.quantity,
              selectedSize: item.selectedSize || '50ml',
              price: item.displayPrice || item.offerPrice
            });
          }
        });

        const orderPayload = {
          items: orderItems,
          address: orderAddress,
          currency: currency || "PKR",
        };

        // Add user info if authenticated
        if (user) {
          orderPayload.userId = user._id;
        } else {
          // Add guest info
          orderPayload.customerEmail = customerEmail;
          orderPayload.customerName = customerName;
        }

        const { data } = await axios.post("/api/order/cod", orderPayload);

        if (data.success) {
          toast.success(data.message);
          setCartItems({});
          // Navigate based on user status
          if (user) {
            navigate("/myOrders");
          } else {
            // For guest orders, navigate to home or show success message
            toast.success("Order confirmation sent to your email!");
            navigate("/");
          }
        } else {
          toast.error(data.message);
        }
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Failed to place order");
    }
  };

  const getProductPrice = (product) => {
    // For bundle items, use bundle offer price
    if (product.isBundle && product.bundleOfferPrice) {
      return product.bundleOfferPrice * product.quantity;
    }
    if (product.displayPrice) {
      return product.displayPrice * product.quantity;
    }
    return product.offerPrice * product.quantity;
  };

  const shippingFee = 99;
  const subtotal = getCartAmount();
  const totalAmount = subtotal + shippingFee;

  if (loading && products.length === 0) {
    return <CartSkeleton />;
  }

  return (
    <div className="min-h-screen bg-[#F5F1E6] ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {products.length > 0 && cartItems && Object.keys(cartItems).length > 0 ? (
          <div className="flex flex-col-reverse lg:flex-row md:gap-8 gap-4">
            <div className="flex-1">
              <div className="bg-white rounded-lg shadow-sm border border-[#7B011E]/20 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h1 className="font-heading text-2xl font-bold text-[#7B011E]">
                    Shopping Cart
                  </h1>
                  <span className="text-sm text-[#2A2A2A] bg-[#F5F1E6] px-3 py-1 rounded-full">
                    {getCartCount()} {getCartCount() === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <div className="hidden md:grid grid-cols-12 gap-4 text-[#2A2A2A] text-sm font-medium pb-4 border-b border-[#7B011E]/20">
                  <div className="col-span-6">
                    <p>Product Details</p>
                  </div>
                  <div className="col-span-2 text-center">
                    <p>Quantity</p>
                  </div>
                  <div className="col-span-2 text-center">
                    <p>Price</p>
                  </div>
                  <div className="col-span-2 text-center">
                    <p>Action</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {cartArray.map((product, index) => (
                    <div key={index} className="flex flex-col md:flex-row md:items-center gap-4 py-6 border-b border-[#7B011E]/10 last:border-0">
                      <div className="flex-1 flex items-start gap-4">
                        <div 
                          onClick={() => {
                            if (product.isTesterKit) {
                              navigate(`/tester-kit`);
                            } else if (product.isBundle && product.bundleId) {
                              navigate(`/bundle/${product.bundleId}`);
                            } else {
                              navigate(`/products/${product.category?.toLowerCase() || 'all'}/${product._id}`);
                            }
                            scrollTo(0, 0);
                          }}
                          className="cursor-pointer w-20 h-20 md:w-24 md:h-24 flex items-center justify-center border border-[#7B011E]/20 rounded-lg bg-white hover:shadow-md transition-shadow"
                        >
                          <img
                            className="w-full h-full object-cover rounded-lg"
                            src={product.isTesterKit ? product.image : (product.image?.[0] || product.image || "/placeholder.jpg")}
                            alt={product.name}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-heading font-semibold text-[#2A2A2A] text-lg mb-2 line-clamp-2">
                            {product.name}
                          </h3>
                          {product.isTesterKit && (
                            <div className="mb-2">
                              <span className="inline-flex items-center gap-1 bg-[#7B011E]/10 text-[#7B011E] px-2.5 py-1 rounded-full text-xs font-medium">
                                Tester Kit
                              </span>
                            </div>
                          )}
                          {product.isBundle && product.bundleProductsCount && (
                            <div className="mb-2">
                              <span className="inline-flex items-center gap-1 bg-[#7B011E]/10 text-[#7B011E] px-2.5 py-1 rounded-full text-xs font-medium">
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                </svg>
                                Bundle: {product.bundleProductsCount} products included
                              </span>
                            </div>
                          )}
                          <div className="space-y-2 text-sm text-[#2A2A2A]">
                            {product.isTesterKit && (
                              <p className="text-xs text-[#2A2A2A]/70 line-clamp-2">
                                {product.description}
                              </p>
                            )}
                            {!product.isBundle && !product.isTesterKit && (
                              <>
                                <div className="flex items-center gap-2">
                                  <span className="font-medium">Size:</span>
                                  <span className="bg-[#F5F1E6] px-2 py-1 rounded text-xs border border-[#7B011E]/30">
                                    {product.selectedSize || '50ml'}
                                  </span>
                                </div>
                                <p className="flex items-center gap-2">
                                  <span className="font-medium">Weight:</span>
                                  <span>{product.weight || "N/A"}</span>
                                </p>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between md:justify-center md:w-32">
                        <div className="md:hidden font-medium text-[#2A2A2A]">Qty:</div>
                        <select
                          onChange={(e) => {
                            const newQuantity = Number(e.target.value);
                            if (product.isTesterKit) {
                              updateCartItem(`testerkit-${product._id}`, newQuantity);
                            } else if (product.isBundle && product.bundleId) {
                              // For bundles, update all products in the bundle
                              // Find all products in this bundle and update them
                              Object.keys(cartItems).forEach(itemId => {
                                const cartItem = cartItems[itemId];
                                if (typeof cartItem === 'object' && cartItem.isBundle && cartItem.bundleId === product.bundleId) {
                                  updateCartItem(itemId, newQuantity);
                                }
                              });
                            } else {
                              updateCartItem(product._id, newQuantity);
                            }
                          }}
                          value={product.quantity}
                          className="outline-none border border-[#7B011E]/30 rounded-lg px-3 py-2 bg-white text-sm text-[#2A2A2A] focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E]"
                        >
                          {Array.from({ length: product.quantity > 9 ? product.quantity : 9 }, (_, i) => (
                            <option key={i + 1} value={i + 1}>
                              {i + 1}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center justify-between md:justify-center md:w-32">
                        <div className="md:hidden font-medium text-[#2A2A2A]">Price:</div>
                        <p className="font-semibold text-[#7B011E] text-lg">
                          {currency}
                          {product.isBundle && product.bundleOfferPrice 
                            ? (product.bundleOfferPrice * product.quantity).toFixed(2)
                            : getProductPrice(product).toFixed(2)
                          }
                        </p>
                      </div>

                      <div className="flex items-center justify-end md:justify-center md:w-32">
                        <button
                          onClick={() => {
                            if (product.isTesterKit) {
                              removeFromCart(`testerkit-${product._id}`);
                            } else if (product.isBundle && product.bundleId) {
                              removeBundleFromCart(product.bundleId);
                            } else {
                              removeFromCart(product._id);
                            }
                          }}
                          className="p-2 text-[#2A2A2A]/50 hover:text-[#7B011E] hover:bg-[#F5F1E6] rounded-full transition-colors duration-200"
                          aria-label="Remove item"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => {
                    navigate("/products");
                    scrollTo(0, 0);
                  }}
                  className="group flex items-center gap-2 mt-8 text-[#2A2A2A] hover:text-[#7B011E] font-medium transition-colors duration-200"
                >
                  <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Continue Shopping
                </button>
              </div>
            </div>

            <div className="lg:max-w-md w-full">
              <div className="bg-white rounded-lg shadow-sm border border-[#7B011E]/20 p-6 sticky top-24">
                <h2 className="font-heading text-xl font-bold text-[#7B011E] mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  {/* Guest Checkout Form */}
                  {!user && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium text-[#2A2A2A] mb-3">Contact Information</h3>
                        <input
                          type="email"
                          placeholder="Email Address *"
                          value={guestForm.email}
                          onChange={(e) => {
                            handleGuestInputChange("email", e.target.value);
                            setEmailError(false);
                          }}
                          className={`w-full border rounded-lg px-3 py-2 text-sm text-[#2A2A2A] focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E] ${
                            guestFormErrors.email ? 'border-[#7B011E]' : 'border-[#7B011E]/30'
                          }`}
                          required
                        />
                        {guestFormErrors.email && (
                          <p className="text-[#7B011E] text-xs mt-1">{guestFormErrors.email}</p>
                        )}
                      </div>

                      <div>
                        <h3 className="font-medium text-[#2A2A2A] mb-3">Shipping Address</h3>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <input
                              type="text"
                              placeholder="First Name *"
                              value={guestForm.firstName}
                              onChange={(e) => handleGuestInputChange("firstName", e.target.value)}
                              className={`w-full border rounded-lg px-3 py-2 text-sm text-[#2A2A2A] focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E] ${
                                guestFormErrors.firstName ? 'border-[#7B011E]' : 'border-[#7B011E]/30'
                              }`}
                              required
                            />
                            {guestFormErrors.firstName && (
                              <p className="text-[#7B011E] text-xs mt-1">{guestFormErrors.firstName}</p>
                            )}
                          </div>
                          <div>
                            <input
                              type="text"
                              placeholder="Last Name *"
                              value={guestForm.lastName}
                              onChange={(e) => handleGuestInputChange("lastName", e.target.value)}
                              className={`w-full border rounded-lg px-3 py-2 text-sm text-[#2A2A2A] focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E] ${
                                guestFormErrors.lastName ? 'border-[#7B011E]' : 'border-[#7B011E]/30'
                              }`}
                              required
                            />
                            {guestFormErrors.lastName && (
                              <p className="text-[#7B011E] text-xs mt-1">{guestFormErrors.lastName}</p>
                            )}
                          </div>
                        </div>
                        <input
                          type="text"
                          placeholder="Street Address (optional)"
                          value={guestForm.street}
                          onChange={(e) => handleGuestInputChange("street", e.target.value)}
                          className={`w-full border rounded-lg px-3 py-2 text-sm text-[#2A2A2A] mt-3 focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E] ${
                            guestFormErrors.street ? 'border-[#7B011E]' : 'border-[#7B011E]/30'
                          }`}
                        />
                        {guestFormErrors.street && (
                          <p className="text-[#7B011E] text-xs mt-1">{guestFormErrors.street}</p>
                        )}
                        <div className="grid grid-cols-2 gap-3 mt-3">
                          <div>
                            <input
                              type="text"
                              placeholder="City *"
                              value={guestForm.city}
                              onChange={(e) => handleGuestInputChange("city", e.target.value)}
                              className={`w-full border rounded-lg px-3 py-2 text-sm text-[#2A2A2A] focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E] ${
                                guestFormErrors.city ? 'border-[#7B011E]' : 'border-[#7B011E]/30'
                              }`}
                              required
                            />
                            {guestFormErrors.city && (
                              <p className="text-[#7B011E] text-xs mt-1">{guestFormErrors.city}</p>
                            )}
                          </div>
                          <div>
                            <input
                              type="text"
                              placeholder="District *"
                              value={guestForm.district}
                              onChange={(e) => handleGuestInputChange("district", e.target.value)}
                              className={`w-full border rounded-lg px-3 py-2 text-sm text-[#2A2A2A] focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E] ${
                                guestFormErrors.district ? 'border-[#7B011E]' : 'border-[#7B011E]/30'
                              }`}
                              required
                            />
                            {guestFormErrors.district && (
                              <p className="text-[#7B011E] text-xs mt-1">{guestFormErrors.district}</p>
                            )}
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3 mt-3">
                          <div>
                            <input
                              type="text"
                              placeholder="Postal Code *"
                              value={guestForm.postalCode}
                              onChange={(e) => handleGuestInputChange("postalCode", e.target.value)}
                              className={`w-full border rounded-lg px-3 py-2 text-sm text-[#2A2A2A] focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E] ${
                                guestFormErrors.postalCode ? 'border-[#7B011E]' : 'border-[#7B011E]/30'
                              }`}
                              required
                            />
                            {guestFormErrors.postalCode && (
                              <p className="text-[#7B011E] text-xs mt-1">{guestFormErrors.postalCode}</p>
                            )}
                          </div>
                          <div>
                            <input
                              type="tel"
                              placeholder="Phone *"
                              value={guestForm.phone}
                              onChange={(e) => handleGuestInputChange("phone", e.target.value)}
                              className={`w-full border rounded-lg px-3 py-2 text-sm text-[#2A2A2A] focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E] ${
                                guestFormErrors.phone ? 'border-[#7B011E]' : 'border-[#7B011E]/30'
                              }`}
                              required
                            />
                            {guestFormErrors.phone && (
                              <p className="text-[#7B011E] text-xs mt-1">{guestFormErrors.phone}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Authenticated User Address Selection */}
                  {user && (
                    <div>
                      {!showAddAddressForm ? (
                        <>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium text-[#2A2A2A]">Delivery Address</h3>
                        <button
                          onClick={handleAddAddress}
                          className="text-sm text-[#7B011E] hover:text-[#5A0015] font-medium flex items-center gap-1 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          Add New
                        </button>
                      </div>
                      
                      <div className="relative">
                        <button
                          onClick={handleAddressSelection}
                          className={`w-full text-left p-3 border rounded-lg bg-white hover:border-[#7B011E] transition-colors ${
                            addressError ? 'border-[#7B011E]' : 'border-[#7B011E]/30'
                          }`}
                        >
                          {selectedAddress ? (
                            <div>
                              <p className="font-medium text-[#2A2A2A] text-sm">
                                {selectedAddress.street}
                              </p>
                              <p className="text-[#2A2A2A]/70 text-sm mt-1">
                                {selectedAddress.city}, {selectedAddress.district}, {selectedAddress.postalCode}
                              </p>
                            </div>
                          ) : (
                            <p className="text-[#2A2A2A]/50 text-sm">
                              Select delivery address
                            </p>
                          )}
                          {addresses.length > 0 && (
                            <svg 
                              className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#7B011E]/50 transition-transform ${showAddress ? 'rotate-180' : ''}`}
                              fill="none" 
                              stroke="currentColor" 
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          )}
                        </button>

                        {showAddress && addresses.length > 0 && (
                          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#7B011E]/30 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
                            {addresses.map((address, index) => (
                              <div
                                key={index}
                                onClick={() => {
                                  setSelectedAddress(address);
                                  setShowAddress(false);
                                  setAddressError(false);
                                }}
                                className="p-3 border-b border-[#7B011E]/10 last:border-0 hover:bg-[#F5F1E6] cursor-pointer transition-colors"
                              >
                                <p className="font-medium text-[#2A2A2A] text-sm">
                                  {address.street}
                                </p>
                                <p className="text-[#2A2A2A]/70 text-sm mt-1">
                                  {address.city}, {address.district}, {address.postalCode}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Address Error Message */}
                      {addressError && (
                        <p className="text-[#7B011E] text-sm mt-2 flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Please select delivery address to proceed with your order
                        </p>
                      )}
                        </>
                      ) : (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="font-medium text-[#2A2A2A]">Add Shipping Address</h3>
                            <button
                              onClick={() => {
                                setShowAddAddressForm(false);
                                setAddressFormErrors({});
                              }}
                              className="text-sm text-[#2A2A2A]/50 hover:text-[#7B011E] font-medium transition-colors"
                            >
                              Cancel
                            </button>
                    </div>
                          
                          <div>
                            <input
                              type="email"
                              placeholder="Email Address *"
                              value={addressForm.email}
                              onChange={(e) => handleAddressInputChange("email", e.target.value)}
                              className={`w-full border rounded-lg px-3 py-2 text-sm text-[#2A2A2A] focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E] ${
                                addressFormErrors.email ? 'border-[#7B011E]' : 'border-[#7B011E]/30'
                              }`}
                              required
                            />
                            {addressFormErrors.email && (
                              <p className="text-[#7B011E] text-xs mt-1">{addressFormErrors.email}</p>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <input
                                type="text"
                                placeholder="First Name *"
                                value={addressForm.firstName}
                                onChange={(e) => handleAddressInputChange("firstName", e.target.value)}
                                className={`w-full border rounded-lg px-3 py-2 text-sm text-[#2A2A2A] focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E] ${
                                  addressFormErrors.firstName ? 'border-[#7B011E]' : 'border-[#7B011E]/30'
                                }`}
                                required
                              />
                              {addressFormErrors.firstName && (
                                <p className="text-[#7B011E] text-xs mt-1">{addressFormErrors.firstName}</p>
                              )}
                            </div>
                            <div>
                              <input
                                type="text"
                                placeholder="Last Name *"
                                value={addressForm.lastName}
                                onChange={(e) => handleAddressInputChange("lastName", e.target.value)}
                                className={`w-full border rounded-lg px-3 py-2 text-sm text-[#2A2A2A] focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E] ${
                                  addressFormErrors.lastName ? 'border-[#7B011E]' : 'border-[#7B011E]/30'
                                }`}
                                required
                              />
                              {addressFormErrors.lastName && (
                                <p className="text-[#7B011E] text-xs mt-1">{addressFormErrors.lastName}</p>
                              )}
                            </div>
                          </div>
                          
                          <div>
                          <input
                            type="text"
                            placeholder="Street Address (optional)"
                            value={addressForm.street}
                            onChange={(e) => handleAddressInputChange("street", e.target.value)}
                            className={`w-full border rounded-lg px-3 py-2 text-sm text-[#2A2A2A] focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E] ${
                              addressFormErrors.street ? 'border-[#7B011E]' : 'border-[#7B011E]/30'
                            }`}
                          />
                            {addressFormErrors.street && (
                              <p className="text-[#7B011E] text-xs mt-1">{addressFormErrors.street}</p>
                            )}
                          </div>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <input
                                type="text"
                                placeholder="City *"
                                value={addressForm.city}
                                onChange={(e) => handleAddressInputChange("city", e.target.value)}
                                className={`w-full border rounded-lg px-3 py-2 text-sm text-[#2A2A2A] focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E] ${
                                  addressFormErrors.city ? 'border-[#7B011E]' : 'border-[#7B011E]/30'
                                }`}
                                required
                              />
                              {addressFormErrors.city && (
                                <p className="text-[#7B011E] text-xs mt-1">{addressFormErrors.city}</p>
                              )}
                            </div>
                            <div>
                              <input
                                type="text"
                                placeholder="District *"
                                value={addressForm.district}
                                onChange={(e) => handleAddressInputChange("district", e.target.value)}
                                className={`w-full border rounded-lg px-3 py-2 text-sm text-[#2A2A2A] focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E] ${
                                  addressFormErrors.district ? 'border-[#7B011E]' : 'border-[#7B011E]/30'
                                }`}
                                required
                              />
                              {addressFormErrors.district && (
                                <p className="text-[#7B011E] text-xs mt-1">{addressFormErrors.district}</p>
                              )}
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <input
                                type="text"
                                placeholder="Postal Code *"
                                value={addressForm.postalCode}
                                onChange={(e) => handleAddressInputChange("postalCode", e.target.value)}
                                className={`w-full border rounded-lg px-3 py-2 text-sm text-[#2A2A2A] focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E] ${
                                  addressFormErrors.postalCode ? 'border-[#7B011E]' : 'border-[#7B011E]/30'
                                }`}
                                required
                              />
                              {addressFormErrors.postalCode && (
                                <p className="text-[#7B011E] text-xs mt-1">{addressFormErrors.postalCode}</p>
                              )}
                            </div>
                            <div>
                              <input
                                type="tel"
                                placeholder="Phone *"
                                value={addressForm.phone}
                                onChange={(e) => handleAddressInputChange("phone", e.target.value)}
                                className={`w-full border rounded-lg px-3 py-2 text-sm text-[#2A2A2A] focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E] ${
                                  addressFormErrors.phone ? 'border-[#7B011E]' : 'border-[#7B011E]/30'
                                }`}
                                required
                              />
                              {addressFormErrors.phone && (
                                <p className="text-[#7B011E] text-xs mt-1">{addressFormErrors.phone}</p>
                              )}
                            </div>
                          </div>
                          
                          <button
                            onClick={handleSaveAddress}
                            className="w-full py-2.5 bg-[#7B011E] text-[#F5F1E6] font-medium rounded-lg hover:bg-[#5A0015] transition-colors text-sm"
                          >
                            Save Address
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  <div>
                    <h3 className="font-medium text-[#2A2A2A] mb-3">Payment Method</h3>
                    <select
                      value={paymentOption}
                      onChange={(e) => setPaymentOption(e.target.value)}
                      className="w-full border border-[#7B011E]/30 bg-white px-3 py-2 rounded-lg text-sm text-[#2A2A2A] focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E]"
                    >
                      <option value="COD">Cash On Delivery</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-3 border-t border-[#7B011E]/20 pt-4">
                  <div className="flex justify-between text-[#2A2A2A]">
                    <span>Subtotal</span>
                    <span>{currency}{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#2A2A2A]">
                    <span>Shipping Fee</span>
                    <span>{currency}{shippingFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-[#7B011E] pt-3 border-t border-[#7B011E]/20">
                    <span>Total Amount</span>
                    <span>{currency}{totalAmount.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={placeOrder}
                  disabled={user ? (!selectedAddress) : false}
                  className={`w-full py-3 mt-6 font-medium rounded-lg transition-all duration-300 ${
                    (user ? selectedAddress : true)
                      ? 'bg-[#7B011E] text-[#F5F1E6] hover:bg-[#5A0015] hover:shadow-lg cursor-pointer' 
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {paymentOption === "COD" ? "Place Order" : "Proceed to Checkout"}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center min-h-96 text-center">
            <div className="w-24 h-24 mb-6 text-[#7B011E]/20">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h1 className="font-heading text-2xl font-bold text-[#7B011E] mb-2">Your cart is empty</h1>
            <p className="text-[#2A2A2A] mb-8 max-w-md">
              Looks like you haven't added any items to your cart yet. Start shopping to discover amazing products!
            </p>
            <button
              onClick={() => {
                navigate("/products");
                scrollTo(0, 0);
              }}
              className="px-8 py-3 bg-[#7B011E] text-[#F5F1E6] font-medium rounded-lg hover:bg-[#5A0015] hover:shadow-lg transition-all duration-300"
            >
              Start Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;