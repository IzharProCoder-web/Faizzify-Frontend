/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useRef, useState } from 'react';
import { useAppContext } from '../../context/AppContext.jsx';
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Order = () => {
  const { currency, axios, getSellerAuthConfig } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();
  const [ordersByDate, setOrdersByDate] = useState({});
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: 'all',
    paymentStatus: 'all',
    paymentType: 'all',
    dateFrom: '',
    dateTo: '',
  });
  const [showFilters, setShowFilters] = useState(false);

  const filtersRef = useRef(filters);
  const urlSyncedStatuses = ['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
  const statusLabels = {
    all: 'All Orders',
    pending: 'Pending Orders',
    confirmed: 'Confirmed Orders',
    shipped: 'Shipped Orders',
    delivered: 'Delivered Orders',
    cancelled: 'Cancelled Orders',
  };

  useEffect(() => {
    filtersRef.current = filters;
  }, [filters]);

  const fetchOrders = async (overrides) => {
    setLoading(true);
    try {
      const activeFilters = overrides || filtersRef.current;
      const queryParams = new URLSearchParams();
      if (activeFilters.status !== 'all') queryParams.append('status', activeFilters.status);
      if (activeFilters.paymentStatus !== 'all') queryParams.append('paymentStatus', activeFilters.paymentStatus);
      if (activeFilters.paymentType !== 'all') queryParams.append('paymentType', activeFilters.paymentType);
      if (activeFilters.dateFrom) queryParams.append('dateFrom', activeFilters.dateFrom);
      if (activeFilters.dateTo) queryParams.append('dateTo', activeFilters.dateTo);

      const queryString = queryParams.toString();
      const url = `/api/order/seller${queryString ? `?${queryString}` : ''}`;
      
      const { data } = await axios.get(url, getSellerAuthConfig());
      if (data.success) {
        const groupedOrders = groupOrdersByDate(data.orders || []);
        setOrdersByDate(groupedOrders);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.message || 'Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    const resetFilterValues = {
      status: 'all',
      paymentStatus: 'all',
      paymentType: 'all',
      dateFrom: '',
      dateTo: '',
    };
    setFilters(resetFilterValues);
    updateStatusSearchParam('all');
    fetchOrders(resetFilterValues);
  };

  const applyFilters = () => {
    updateStatusSearchParam(filters.status);
    fetchOrders();
    setShowFilters(false);
  };

  const hasActiveFilters = () => {
    return filters.status !== 'all' || 
           filters.paymentStatus !== 'all' || 
           filters.paymentType !== 'all' || 
           filters.dateFrom !== '' || 
           filters.dateTo !== '';
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const { data } = await axios.put(`/api/order/${orderId}/status`, { status: newStatus }, getSellerAuthConfig());
      if (data.success) {
        toast.success(data.message);
        fetchOrders();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message || 'Failed to update order status');
    }
  };

  const groupOrdersByDate = (orders) => {
    const grouped = {};
    orders.forEach(order => {
      const orderDate = new Date(order.createdAt);
      const dateKey = orderDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }
      grouped[dateKey].push(order);
    });
    return grouped;
  };

  const getStatusBadgeClass = (status) => {
    const baseClass = "px-3 py-1.5 rounded-full text-xs font-semibold capitalize flex items-center gap-1.5";
    switch (status) {
      case 'delivered':
        return `${baseClass} bg-emerald-50 text-emerald-700 border border-emerald-200`;
      case 'shipped':
        return `${baseClass} bg-blue-50 text-blue-700 border border-blue-200`;
      case 'confirmed':
        return `${baseClass} bg-indigo-50 text-indigo-700 border border-indigo-200`;
      case 'cancelled':
        return `${baseClass} bg-red-50 text-red-700 border border-red-200`;
      default:
        return `${baseClass} bg-amber-50 text-amber-700 border border-amber-200`;
    }
  };

  const getPaymentBadgeClass = (isPaid) => {
    return isPaid 
      ? "px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200"
      : "px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700 border border-yellow-200";
  };

  const updateStatusSearchParam = (statusValue) => {
    const params = new URLSearchParams(location.search);
    if (statusValue && statusValue !== 'all') {
      params.set('status', statusValue);
    } else {
      params.delete('status');
    }
    const nextSearch = params.toString();
    navigate({
      pathname: location.pathname,
      search: nextSearch ? `?${nextSearch}` : '',
    }, { replace: true });
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const statusParam = params.get('status') || 'all';
    const normalizedStatus = urlSyncedStatuses.includes(statusParam) ? statusParam : 'all';
    const currentFilters = filtersRef.current;

    if (currentFilters.status === normalizedStatus) return;

    const updatedFilters = { ...currentFilters, status: normalizedStatus };
    filtersRef.current = updatedFilters;
    setFilters(updatedFilters);
    fetchOrders(updatedFilters);
  }, [location.search]);

  useEffect(() => {
    fetchOrders();
  }, []);

  // Skeleton Components
  const SkeletonCard = () => (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm animate-pulse">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gray-200 rounded-xl"></div>
            <div className="flex-1 space-y-2">
              <div className="h-5 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        </div>
        <div className="lg:w-64 space-y-3">
          <div className="h-6 bg-gray-200 rounded w-24"></div>
          <div className="h-8 bg-gray-200 rounded"></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="no-scrollbar flex-1 h-[95vh] overflow-y-auto bg-gradient-to-br from-[#F5F1E6] via-white to-[#F5F1E6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10 space-y-6">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-[#7B011E] mb-2">
                {statusLabels[filters.status] || 'Orders Management'}
              </h1>
              <p className="text-sm text-gray-600">
                View and manage all customer orders
              </p>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`group relative px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:shadow-md active:scale-95 ${
                hasActiveFilters() 
                  ? 'bg-[#7B011E] text-white hover:bg-[#5A0015]' 
                  : 'bg-white border-2 border-[#7B011E] text-[#7B011E] hover:bg-[#7B011E] hover:text-white'
              }`}
            >
              <svg className="w-5 h-5 transition-transform group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              <span>{showFilters ? 'Hide' : 'Show'} Filters</span>
              {hasActiveFilters() && (
                <span className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg animate-pulse">
                  !
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 lg:p-8 animate-in slide-in-from-top-2">
            <div className="mb-6 pb-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#7B011E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
                Filter Orders
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Order Status</label>
                <select
                  value={filters.status}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7B011E]/20 focus:border-[#7B011E] transition-all bg-white text-gray-700"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Payment Status</label>
                <select
                  value={filters.paymentStatus}
                  onChange={(e) => handleFilterChange('paymentStatus', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7B011E]/20 focus:border-[#7B011E] transition-all bg-white text-gray-700"
                >
                  <option value="all">All Payment Status</option>
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Payment Type</label>
                <select
                  value={filters.paymentType}
                  onChange={(e) => handleFilterChange('paymentType', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7B011E]/20 focus:border-[#7B011E] transition-all bg-white text-gray-700"
                >
                  <option value="all">All Payment Types</option>
                  <option value="cod">Cash on Delivery</option>
                  <option value="online">Online Payment</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Date From</label>
                <input
                  type="date"
                  value={filters.dateFrom}
                  onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7B011E]/20 focus:border-[#7B011E] transition-all text-gray-700"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Date To</label>
                <input
                  type="date"
                  value={filters.dateTo}
                  onChange={(e) => handleFilterChange('dateTo', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7B011E]/20 focus:border-[#7B011E] transition-all text-gray-700"
                />
              </div>

              <div className="flex items-end gap-3">
                <button
                  onClick={applyFilters}
                  className="flex-1 px-6 py-3 bg-[#7B011E] text-white rounded-xl hover:bg-[#5A0015] transition-all duration-200 font-semibold shadow-md hover:shadow-lg active:scale-95"
                >
                  Apply Filters
                </button>
                <button
                  onClick={resetFilters}
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-semibold active:scale-95"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="space-y-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        )}

        {/* Empty State */}
        {!loading && Object.keys(ordersByDate).length === 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 lg:p-16 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No Orders Found</h3>
              <p className="text-gray-500">There are no orders matching your current filters.</p>
            </div>
          </div>
        )}

        {/* Orders Grouped by Date */}
        {!loading && Object.keys(ordersByDate).length > 0 && 
          Object.entries(ordersByDate)
            .sort(([dateA], [dateB]) => new Date(dateB) - new Date(dateA))
            .map(([date, orders]) => (
              <div key={date} className="space-y-5">
                {/* Date Header */}
                <div className="bg-white rounded-xl border border-gray-100 px-6 py-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl lg:text-2xl font-bold text-[#7B011E] flex items-center gap-3">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {date}
                      </h2>
                      <p className="text-sm text-gray-600 mt-1 ml-9">
                        {orders.length} order{orders.length > 1 ? 's' : ''} placed on this date
                      </p>
                    </div>
                    <div className="hidden sm:block px-4 py-2 bg-[#7B011E]/10 rounded-lg">
                      <span className="text-sm font-semibold text-[#7B011E]">{orders.length}</span>
                    </div>
                  </div>
                </div>

                {/* Orders List */}
                <div className="space-y-4">
                  {orders.map((order, idx) => (
                    <div
                      key={order._id || idx}
                      className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-lg transition-all duration-300"
                    >
                      <div className="flex flex-col lg:flex-row gap-6">
                        {/* Left Section - Products */}
                        <div className="flex-1 space-y-4">
                          <div className="flex flex-wrap items-start gap-4">
                            {order.items?.slice(0, 3).map((item, iIdx) => {
                              const product = item.product;
                              const testerKit = item.testerKit;
                              const itemData = product || testerKit;
                              const hasItem = itemData && typeof itemData === 'object';
                              const isTesterKit = !!testerKit;
                              
                              // Get image - products have image array, tester kits have single image
                              let imgSrc = null;
                              if (hasItem) {
                                if (isTesterKit) {
                                  imgSrc = itemData.image || null;
                                } else {
                                  imgSrc = itemData.image?.[0] || null;
                                }
                              }

                              return (
                                <div key={iIdx} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 border border-gray-100">
                                  {imgSrc ? (
                                    <img
                                      src={imgSrc}
                                      alt={itemData?.name || (isTesterKit ? 'Tester Kit' : 'Product')}
                                      className="w-14 h-14 object-cover rounded-lg border border-gray-200"
                                    />
                                  ) : (
                                    <div className="w-14 h-14 bg-gray-200 rounded-lg flex items-center justify-center">
                                      <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                      </svg>
                                    </div>
                                  )}
                                  <div>
                                    <p className="font-semibold text-gray-800 text-sm">
                                      {hasItem ? (
                                        <>
                                          {itemData.name?.length > 25 ? itemData.name.substring(0, 25) + '...' : itemData.name}
                                          {isTesterKit && (
                                            <span className="ml-1 text-xs text-[#7B011E] font-normal">(Tester Kit)</span>
                                          )}
                                        </>
                                      ) : (
                                        isTesterKit ? 'Tester Kit' : 'Product'
                                      )}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-0.5">
                                      Qty: <span className="font-medium text-[#7B011E]">{item.quantity}</span>
                                    </p>
                                  </div>
                                </div>
                              );
                            })}
                            {order.items?.length > 3 && (
                              <div className="flex items-center justify-center w-14 h-14 bg-gray-100 rounded-lg border border-gray-200">
                                <span className="text-xs font-semibold text-gray-600">+{order.items.length - 3}</span>
                              </div>
                            )}
                          </div>

                          {/* Customer Info */}
                          <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                            <div className="flex items-start gap-3 mb-3">
                              <div className="w-10 h-10 bg-[#7B011E]/10 rounded-full flex items-center justify-center flex-shrink-0">
                                <svg className="w-5 h-5 text-[#7B011E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-gray-800 text-sm">
                                  {order.userId?.name || `${order.address?.firstName || ''} ${order.address?.lastName || ''}`.trim() || 'Guest Customer'}
                                </p>
                                <p className="text-xs text-gray-500 mt-0.5 truncate">
                                  {order.userId?.email || order.address?.email || 'No email provided'}
                                </p>
                              </div>
                            </div>
                            <div className="border-t border-gray-200 pt-3 mt-3">
                              <div className="flex items-start gap-2">
                                <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <div className="text-xs text-gray-600 flex-1">
                                  <p className="font-medium">{order.address?.street || 'N/A'}, {order.address?.city || 'N/A'}</p>
                                  <p className="mt-0.5">{order.address?.district || 'N/A'}, {order.address?.postalCode || 'N/A'}</p>
                                  <p className="mt-1 text-gray-500">📞 {order.address?.phone || 'N/A'}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Right Section - Order Details */}
                        <div className="lg:w-80 space-y-4">
                          {/* Order ID & Amount */}
                          <div className="bg-gradient-to-br from-[#7B011E]/5 to-[#7B011E]/10 rounded-xl p-5 border border-[#7B011E]/20">
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-xs font-medium text-gray-600 uppercase tracking-wide">Order ID</span>
                              <span className={getPaymentBadgeClass(order.isPaid)}>
                                {order.isPaid ? 'Paid' : 'Pending'}
                              </span>
                            </div>
                            <p className="font-mono text-sm text-gray-700 mb-4 bg-white px-3 py-2 rounded-lg border border-gray-200">
                              #{order._id?.slice(-8).toUpperCase() || 'N/A'}
                            </p>
                            <div className="border-t border-[#7B011E]/20 pt-3">
                              <p className="text-xs text-gray-600 mb-1">Total Amount</p>
                              <p className="text-2xl font-bold text-[#7B011E]">
                                {currency}{order.amount?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}
                              </p>
                            </div>
                          </div>

                          {/* Order Meta */}
                          <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600">Payment Method</span>
                              <span className="font-semibold text-gray-800 capitalize">
                                {order.paymentType === 'cod' ? 'Cash on Delivery' : 'Online Payment'}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600">Order Time</span>
                              <span className="font-semibold text-gray-800">
                                {new Date(order.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <div className="pt-3 border-t border-gray-200">
                              <label className="block text-xs font-semibold text-gray-700 mb-2">Update Status</label>
                              <select
                                value={order.status || 'pending'}
                                onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                                className={`w-full px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#7B011E]/20 ${
                                  order.status === 'delivered' ? 'bg-emerald-50 text-emerald-700 border-emerald-300' : 
                                  order.status === 'cancelled' ? 'bg-red-50 text-red-700 border-red-300' : 
                                  order.status === 'shipped' ? 'bg-blue-50 text-blue-700 border-blue-300' :
                                  order.status === 'confirmed' ? 'bg-indigo-50 text-indigo-700 border-indigo-300' :
                                  'bg-amber-50 text-amber-700 border-amber-300'
                                }`}
                              >
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="shipped">Shipped</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                              <div className="mt-2">
                                <span className={getStatusBadgeClass(order.status || 'pending')}>
                                  {order.status === 'delivered' && '✓'}
                                  {order.status === 'shipped' && '🚚'}
                                  {order.status === 'confirmed' && '✓'}
                                  {order.status === 'cancelled' && '✕'}
                                  {(!order.status || order.status === 'pending') && '⏳'}
                                  {order.status || 'Pending'}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
        }
      </div>
    </div>
  );
};

export default Order;
