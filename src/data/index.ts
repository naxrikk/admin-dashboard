export const statsData = [
  {
    title: "Total Revenue",
    value: "Rp 48.5M",
    change: "+12.5%",
    trend: "up",
    icon: "DollarSign",
    color: "blue",
  },
  {
    title: "Total Users",
    value: "12,847",
    change: "+8.2%",
    trend: "up",
    icon: "Users",
    color: "green",
  },
  {
    title: "Total Orders",
    value: "3,256",
    change: "+5.1%",
    trend: "up",
    icon: "ShoppingCart",
    color: "purple",
  },
  {
    title: "Pending Tasks",
    value: "42",
    change: "-3.4%",
    trend: "down",
    icon: "Clock",
    color: "orange",
  },
];

export const revenueData = [
  { month: "Jan", revenue: 32000000, orders: 240 },
  { month: "Feb", revenue: 38000000, orders: 280 },
  { month: "Mar", revenue: 35000000, orders: 260 },
  { month: "Apr", revenue: 42000000, orders: 310 },
  { month: "May", revenue: 45000000, orders: 340 },
  { month: "Jun", revenue: 48500000, orders: 380 },
];

export const recentOrders = [
  { id: "#001", customer: "Budi Santoso", product: "Laptop Pro", amount: "Rp 12.5M", status: "Completed" },
  { id: "#002", customer: "Siti Rahayu", product: "Wireless Mouse", amount: "Rp 350K", status: "Pending" },
  { id: "#003", customer: "Ahmad Fauzi", product: "Mechanical Keyboard", amount: "Rp 850K", status: "Processing" },
  { id: "#004", customer: "Dewi Kusuma", product: "Monitor 4K", amount: "Rp 4.2M", status: "Completed" },
  { id: "#005", customer: "Rizky Pratama", product: "USB-C Hub", amount: "Rp 450K", status: "Cancelled" },
];

export const navItems = [
  { label: "Dashboard", icon: "LayoutDashboard", href: "/" },
  { label: "Users", icon: "Users", href: "/users" },
  { label: "Orders", icon: "ShoppingCart", href: "/orders" },
  { label: "Analytics", icon: "BarChart2", href: "/analytics" },
  { label: "Settings", icon: "Settings", href: "/settings" },
];