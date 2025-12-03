import React from "react";
import { useAppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";
import { Link, NavLink, Outlet } from "react-router-dom";
import toast from "react-hot-toast";

const SellerLayout = () => {
  const { axios, navigate, getSellerAuthConfig, clearSellerSession } = useAppContext();

  const sidebarLinks = [
    { name: "Dashboard", path: "/seller/dashboard", icon: assets.order_icon },
    { name: "Add Products", path: "/seller", icon: assets.add_icon },
    {
      name: "Product List",
      path: "/seller/product-list",
      icon: assets.product_list_icon,
    },
    { name: "Order", path: "/seller/orders", icon: assets.order_icon },
    { name: "Bundles", path: "/seller/bundles", icon: assets.add_icon },
    { name: "Tester Kit", path: "/seller/tester-kit", icon: assets.add_icon },
  ];

  const logout = async () => {
    try {
      const { data } = await axios.get('/api/seller/logout', getSellerAuthConfig());
      if (data.success) {
        toast.success(data.message);
        clearSellerSession();
        navigate('/');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <>
      <div className="flex items-center justify-between px-4 md:px-8 border-b border-gray-300 py-3 bg-white">
        <Link to="/" className="flex items-center">
          <img
            className="cursor-pointer w-14 filter grayscale"
            src={assets.logo}
            alt="Logo"
          />
          <p className="font-bold text-black">FAIZIFFY</p>
        </Link>
        <div className="flex items-center gap-5 text-gray-500">
          <p>Hi! Admin</p>
          <button
            onClick={() => logout()}
            className="border border-gray-500 rounded-full text-sm px-4 py-1 cursor-pointer hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      </div>
      <div className="flex">
        <div className="md:w-64 w-16 border-r h-[95vh] text-base border-gray-300 pt-4 flex flex-col">
          {sidebarLinks.map((item) => (
            <NavLink
              to={item.path}
              key={item.name}
              end={item.path === "/seller"}
              className={({ isActive }) =>
                `flex items-center py-3 px-4 gap-3 ${
                  isActive
                    ? "border-r-4 md:border-r-[6px] bg-gray-100 border-black text-black"
                    : "hover:bg-gray-100 border-white text-gray-700"
                }`
              }
            >
              <img src={item.icon} className="w-7 h-7 filter grayscale" />
              <p className="md:block hidden text-center">{item.name}</p>
            </NavLink>
          ))}
        </div>
        <Outlet />
      </div>
    </>
  );
};

export default SellerLayout;