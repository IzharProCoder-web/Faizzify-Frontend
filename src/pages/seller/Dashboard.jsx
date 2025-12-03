import React, { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { useAppContext } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";
import {
  ShoppingBag,
  CheckCircle,
  Clock,
  XCircle,
  Truck,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Eye,
  MoreVertical,
  DollarSign,
} from "lucide-react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Dashboard = () => {
  const { axios, getSellerAuthConfig } = useAppContext();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const refreshIntervalRef = useRef(null);

  // Stats state
  const [stats, setStats] = useState({
    total: 0,
    confirmed: 0,
    pending: 0,
    delivered: 0,
    cancelled: 0,
    revenue: 0,
    previousTotal: 0,
  });

  // Chart data state
  const [chartPeriod, setChartPeriod] = useState("daily"); // daily, weekly, monthly
  const [dailyData, setDailyData] = useState(null);
  const [weeklyData, setWeeklyData] = useState(null);
  const [monthlyData, setMonthlyData] = useState(null);

  // Recent orders state
  const [recentOrders, setRecentOrders] = useState([]);

  // Calculate percentage change
  const percentageChange = useMemo(() => {
    if (stats.previousTotal === 0) return stats.total > 0 ? 100 : 0;
    return ((stats.total - stats.previousTotal) / stats.previousTotal) * 100;
  }, [stats.total, stats.previousTotal]);

  const isPositiveTrend = percentageChange >= 0;

  // Fetch order statistics
  const fetchStats = useCallback(async () => {
    try {
      const { data } = await axios.get("/api/analytics/stats", getSellerAuthConfig());
      if (data.success) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  }, [axios, getSellerAuthConfig]);

  // Fetch recent orders
  const fetchRecentOrders = useCallback(async () => {
    try {
      const { data } = await axios.get("/api/analytics/recent?limit=10", getSellerAuthConfig());
      if (data.success) {
        setRecentOrders(data.orders);
      }
    } catch (error) {
      console.error("Failed to fetch recent orders:", error);
    }
  }, [axios, getSellerAuthConfig]);

  // Fetch chart data
  const fetchChartData = useCallback(async (period) => {
    try {
      let endpoint = "/api/analytics/daily";
      if (period === "weekly") endpoint = "/api/analytics/weekly";
      if (period === "monthly") endpoint = "/api/analytics/monthly";

      const { data } = await axios.get(endpoint, getSellerAuthConfig());
      if (data.success) {
        if (period === "daily") setDailyData(data.data);
        if (period === "weekly") setWeeklyData(data.data);
        if (period === "monthly") setMonthlyData(data.data);
      }
    } catch (error) {
      console.error(`Failed to fetch ${period} data:`, error);
    }
  }, [axios, getSellerAuthConfig]);

  // Fetch all dashboard data
  const fetchDashboardData = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        await Promise.all([
          fetchStats(),
          fetchRecentOrders(),
          fetchChartData("daily"),
          fetchChartData("weekly"),
          fetchChartData("monthly"),
        ]);

        setLastUpdate(new Date());
      } catch (error) {
        toast.error("Failed to load dashboard data");
        console.error(error);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [fetchStats, fetchRecentOrders, fetchChartData]
  );

  // Set up polling and initial data fetch
  useEffect(() => {
    fetchDashboardData();

    // Auto-refresh every 30 seconds
    refreshIntervalRef.current = setInterval(() => {
      fetchDashboardData(true);
    }, 30000);

    return () => {
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }
    };
  }, [fetchDashboardData]);

  // Manual refresh
  const handleRefresh = () => {
    fetchDashboardData(true);
  };

  const handleOrderCategoryNavigation = (status = "all") => {
    if (status === "all") {
      navigate("/seller/orders");
      return;
    }

    const params = new URLSearchParams();
    params.set("status", status);
    navigate(`/seller/orders?${params.toString()}`);
  };

  const cardInteractiveProps = (status) => ({
    role: "button",
    tabIndex: 0,
    onClick: () => handleOrderCategoryNavigation(status),
    onKeyDown: (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleOrderCategoryNavigation(status);
      }
    },
  });

  // Get status badge styling
  const getStatusBadge = (status) => {
    const styles = {
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      confirmed: "bg-blue-100 text-blue-800 border-blue-200",
      shipped: "bg-purple-100 text-purple-800 border-purple-200",
      delivered: "bg-green-100 text-green-800 border-green-200",
      cancelled: "bg-red-100 text-red-800 border-red-200",
    };
    return styles[status] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  // Chart options
  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
      tooltip: {
        mode: "index",
        intersect: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
      y1: {
        type: "linear",
        display: true,
        position: "right",
        beginAtZero: true,
        grid: {
          drawOnChartArea: false,
        },
      },
    },
    interaction: {
      mode: "nearest",
      axis: "x",
      intersect: false,
    },
  };

  const barChartOptions = {
    ...lineChartOptions,
    plugins: {
      ...lineChartOptions.plugins,
      legend: {
        display: true,
        position: "top",
      },
    },
  };

  // Get current chart data based on period
  const currentChartData = useMemo(() => {
    if (chartPeriod === "daily") return dailyData;
    if (chartPeriod === "weekly") return weeklyData;
    return monthlyData;
  }, [chartPeriod, dailyData, weeklyData, monthlyData]);

  // Format chart data for display
  const formattedChartData = useMemo(() => {
    if (!currentChartData) return null;

    return {
      labels: currentChartData.labels,
      datasets: [
        {
          label: "Orders",
          data: currentChartData.datasets[0].data,
          borderColor: "rgb(59, 130, 246)",
          backgroundColor: "rgba(59, 130, 246, 0.1)",
          fill: true,
          tension: 0.4,
          yAxisID: "y",
        },
        {
          label: "Revenue (Rs)",
          data: currentChartData.datasets[1].data,
          borderColor: "rgb(34, 197, 94)",
          backgroundColor: "rgba(34, 197, 94, 0.1)",
          fill: true,
          tension: 0.4,
          yAxisID: "y1",
        },
      ],
    };
  }, [currentChartData]);

  if (loading) {
    return (
      <div className="flex-1 h-[95vh] overflow-y-scroll p-4 md:p-8 bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 h-[95vh] overflow-y-scroll p-4 md:p-6 lg:p-8 bg-gray-50">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Seller Dashboard
          </h1>
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <span>Last updated: {lastUpdate.toLocaleTimeString()}</span>
            {refreshing && (
              <span className="flex items-center gap-1">
                <RefreshCw className="w-4 h-4 animate-spin" />
                Refreshing...
              </span>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2 transition-colors text-sm"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <button
            onClick={() => navigate("/seller/orders")}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 flex items-center gap-2 transition-colors text-sm"
          >
            <Eye className="w-4 h-4" />
            View Orders
          </button>
        </div>
      </div>

      {/* Statistics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 mb-8">
        {/* Total Orders Card */}
        <div
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-200"
          {...cardInteractiveProps("all")}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
            </div>
            {percentageChange !== 0 && (
              <div
                className={`flex items-center gap-1 text-sm font-semibold ${
                  isPositiveTrend ? "text-green-600" : "text-red-600"
                }`}
              >
                {isPositiveTrend ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {Math.abs(percentageChange).toFixed(1)}%
              </div>
            )}
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Total Orders</p>
            <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
          </div>
        </div>

        {/* Confirmed Orders Card */}
        <div
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-200"
          {...cardInteractiveProps("confirmed")}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Confirmed</p>
            <p className="text-3xl font-bold text-gray-900">{stats.confirmed}</p>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${
                    stats.total > 0 ? (stats.confirmed / stats.total) * 100 : 0
                  }%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Pending Orders Card */}
        <div
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all relative cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-200"
          {...cardInteractiveProps("pending")}
        >
          {stats.pending > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
              {stats.pending}
            </span>
          )}
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Pending</p>
            <p className="text-3xl font-bold text-gray-900">{stats.pending}</p>
            <button
              onClick={(event) => {
                event.stopPropagation();
                handleOrderCategoryNavigation("pending");
              }}
              className="mt-2 text-xs text-orange-600 hover:text-orange-700 font-semibold"
            >
              View All →
            </button>
          </div>
        </div>

        {/* Delivered Orders Card */}
        <div
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-200"
          {...cardInteractiveProps("delivered")}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
              <Truck className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Delivered</p>
            <p className="text-3xl font-bold text-gray-900">{stats.delivered}</p>
            <p className="text-xs text-gray-500 mt-1">
              {stats.total > 0
                ? ((stats.delivered / stats.total) * 100).toFixed(1)
                : 0}
              % of total
            </p>
          </div>
        </div>

        {/* Cancelled Orders Card */}
        <div
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-200"
          {...cardInteractiveProps("cancelled")}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Cancelled</p>
            <p className="text-3xl font-bold text-gray-900">{stats.cancelled}</p>
            <p className="text-xs text-gray-500 mt-1">
              {stats.total > 0
                ? ((stats.cancelled / stats.total) * 100).toFixed(1)
                : 0}
              % of total
            </p>
          </div>
        </div>
      </div>

      {/* Revenue Card */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg p-6 mb-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-blue-100 mb-1">Total Revenue</p>
            <p className="text-4xl font-bold">Rs {stats.revenue.toLocaleString()}</p>
            <p className="text-sm text-blue-100 mt-2">
              Average Order: Rs{" "}
              {stats.total > 0
                ? (stats.revenue / stats.total).toFixed(0)
                : 0}
            </p>
          </div>
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <DollarSign className="w-8 h-8" />
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <h2 className="text-xl font-bold text-gray-900">Sales Analytics</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setChartPeriod("daily")}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                chartPeriod === "daily"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Daily
            </button>
            <button
              onClick={() => setChartPeriod("weekly")}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                chartPeriod === "weekly"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setChartPeriod("monthly")}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                chartPeriod === "monthly"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Monthly
            </button>
          </div>
        </div>
        {formattedChartData ? (
          <div className="h-80">
            {chartPeriod === "monthly" ? (
              <Bar data={formattedChartData} options={barChartOptions} />
            ) : (
              <Line data={formattedChartData} options={lineChartOptions} />
            )}
          </div>
        ) : (
          <div className="h-80 flex items-center justify-center text-gray-500">
            Loading chart data...
          </div>
        )}
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Recent Orders</h2>
          <button
            onClick={() => navigate("/seller/orders")}
            className="text-sm text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1"
          >
            <Eye className="w-4 h-4" />
            View All
          </button>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Order ID
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Customer
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Date
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Amount
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.length > 0 ? (
                recentOrders.map((order) => (
                  <tr
                    key={order._id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-3 px-4 text-sm text-gray-900 font-mono">
                      #{order._id.slice(-6).toUpperCase()}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900">
                      {order.userId?.name || "N/A"}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 text-sm font-semibold text-gray-900">
                      Rs {order.amount?.toLocaleString() || 0}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full border ${getStatusBadge(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => navigate(`/seller/orders`)}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-gray-500">
                    No orders yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {recentOrders.length > 0 ? (
            recentOrders.map((order) => (
              <div
                key={order._id}
                className="border border-gray-200 rounded-lg p-4 space-y-3"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-semibold text-gray-900 font-mono">
                      #{order._id.slice(-6).toUpperCase()}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {order.userId?.name || "N/A"}
                    </p>
                  </div>
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusBadge(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                  <div>
                    <p className="text-xs text-gray-500">Date</p>
                    <p className="text-sm text-gray-900">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Amount</p>
                    <p className="text-sm font-bold text-gray-900">
                      Rs {order.amount?.toLocaleString() || 0}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => navigate(`/seller/orders`)}
                  className="w-full mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-semibold"
                >
                  View Details
                </button>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 py-8">No orders yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
