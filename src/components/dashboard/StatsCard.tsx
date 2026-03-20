"use client";
import { motion } from "framer-motion";
import { DollarSign, Users, ShoppingCart, Clock, TrendingUp, TrendingDown } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  DollarSign, Users, ShoppingCart, Clock,
};

const colorMap: Record<string, string> = {
  blue: "bg-blue-100 text-blue-600",
  green: "bg-green-100 text-green-600",
  purple: "bg-purple-100 text-purple-600",
  orange: "bg-orange-100 text-orange-600",
};

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  trend: string;
  icon: string;
  color: string;
  index: number;
}

export default function StatsCard({ title, value, change, trend, icon, color, index }: StatsCardProps) {
  const Icon = iconMap[icon] || DollarSign;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl ${colorMap[color]}`}>
          <Icon size={22} />
        </div>
        <span className={`flex items-center gap-1 text-sm font-medium ${trend === "up" ? "text-green-600" : "text-red-500"}`}>
          {trend === "up" ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          {change}
        </span>
      </div>
      <p className="text-2xl font-bold text-gray-800 mb-1">{value}</p>
      <p className="text-sm text-gray-500">{title}</p>
    </motion.div>
  );
}