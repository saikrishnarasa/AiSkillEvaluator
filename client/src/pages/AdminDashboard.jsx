import React, { useEffect } from "react";
import { useAdminDashboardStore } from "../store/useAdminDashboardStore";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, BookOpen, FileQuestion, TrendingUp, ArrowRight, BarChart3, PieChart as PieChartIcon } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { cn } from "../lib/utils";

const AdminDashboard = () => {
  const { stats, fetchDashboardStats, isLoading } = useAdminDashboardStore();
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardStats();
  }, [fetchDashboardStats]);

  const handleCardClick = (key) => {
    if (key === "totalSkills") navigate("/admin/skills");
    else if (key === "totalUsers") navigate("/admin/users");
  };

  const statCards = [
    {
      key: "totalUsers",
      label: "Total Users",
      value: stats.totalUsers || 0,
      icon: Users,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
      clickable: true,
    },
    {
      key: "totalSkills",
      label: "Total Skills",
      value: stats.totalSkills || 0,
      icon: BookOpen,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-100",
      iconColor: "text-purple-600",
      clickable: true,
    },
    {
      key: "totalQuestions",
      label: "Total Questions",
      value: stats.totalQuestions || 0,
      icon: FileQuestion,
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-100",
      iconColor: "text-green-600",
      clickable: false,
    },
    {
      key: "totalAttempts",
      label: "Total Attempts",
      value: stats.totalAttempts || 0,
      icon: TrendingUp,
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-100",
      iconColor: "text-orange-600",
      clickable: false,
    },
  ];

  // Real-data-only datasets derived from backend totals
  const totalsBarData = [
    { name: "Users", value: stats.totalUsers || 0 },
    { name: "Skills", value: stats.totalSkills || 0 },
    { name: "Questions", value: stats.totalQuestions || 0 },
    { name: "Attempts", value: stats.totalAttempts || 0 },
  ];

  const totalsPieData = [
    { name: "Users", value: stats.totalUsers || 0, color: "#3b82f6" },
    { name: "Skills", value: stats.totalSkills || 0, color: "#8b5cf6" },
    { name: "Questions", value: stats.totalQuestions || 0, color: "#10b981" },
    { name: "Attempts", value: stats.totalAttempts || 0, color: "#f59e0b" },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-primary-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 text-lg">Overview of your platform statistics</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => stat.clickable && handleCardClick(stat.key)}
                className={cn(
                  "bg-white rounded-2xl shadow-lg border border-gray-100 p-6",
                  "transition-all duration-300",
                  stat.clickable && "cursor-pointer hover:shadow-2xl"
                )}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.bgColor)}>
                    <Icon className={cn("h-6 w-6", stat.iconColor)} />
                  </div>
                  {stat.clickable && (
                    <ArrowRight className="h-5 w-5 text-gray-400" />
                  )}
                </div>
                <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value.toLocaleString()}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Charts Section (real data only) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Totals Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary-600" />
                Platform Totals
              </h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={totalsBarData} barCategoryGap={"20%"} barSize={28} margin={{ top: 5, right: 20, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" name="Count" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Totals Pie Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <PieChartIcon className="h-5 w-5 text-primary-600" />
                Totals Distribution
              </h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={totalsPieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  dataKey="value"
                >
                  {totalsPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
