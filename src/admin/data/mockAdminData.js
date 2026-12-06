export const mockCoupons = [
  {
    id: "CPN-1",
    code: "ROYAL15",
    discountType: "Percentage",
    discountValue: 15,
    minOrderAmount: 500,
    maxDiscount: 200,
    startDate: "2026-11-01",
    expiryDate: "2026-12-31",
    usageLimit: 500,
    usedCount: 214,
    status: "Active",
  },
  {
    id: "CPN-2",
    code: "WELCOME100",
    discountType: "Flat",
    discountValue: 100,
    minOrderAmount: 399,
    maxDiscount: 100,
    startDate: "2026-10-01",
    expiryDate: "2026-12-31",
    usageLimit: 1000,
    usedCount: 642,
    status: "Active",
  },
  {
    id: "CPN-3",
    code: "WEEKEND20",
    discountType: "Percentage",
    discountValue: 20,
    minOrderAmount: 800,
    maxDiscount: 250,
    startDate: "2026-12-01",
    expiryDate: "2027-01-15",
    usageLimit: 300,
    usedCount: 89,
    status: "Active",
  },
  {
    id: "CPN-4",
    code: "FESTIVE50",
    discountType: "Flat",
    discountValue: 50,
    minOrderAmount: 299,
    maxDiscount: 50,
    startDate: "2026-09-01",
    expiryDate: "2026-11-15",
    usageLimit: 400,
    usedCount: 400,
    status: "Inactive",
  },
];

export const mockReviews = [
  {
    id: "REV-101",
    customerName: "Aarav Sharma",
    customerImage:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    foodName: "Royal Chicken Biryani",
    rating: 5,
    message:
      "Absolutely sublime balance of saffron and whole spices. Arrived piping hot in eco-friendly packaging.",
    date: "2026-12-06",
    status: "Approved",
  },
  {
    id: "REV-102",
    customerName: "Priya Nair",
    customerImage:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
    foodName: "Truffle Mushroom Pizza",
    rating: 5,
    message:
      "The sourdough crust was crisp and airy, and the truffle aroma was authentic without overpowering.",
    date: "2026-12-05",
    status: "Approved",
  },
  {
    id: "REV-103",
    customerName: "Rohan Mehta",
    customerImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    foodName: "Chicken 65",
    rating: 4,
    message:
      "Great crisp texture and curry leaf seasoning. Would love an extra side of mint chutney.",
    date: "2026-12-05",
    status: "Pending",
  },
  {
    id: "REV-104",
    customerName: "Vikram Kapoor",
    customerImage:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    foodName: "Classic Tiramisu",
    rating: 3,
    message:
      "Creamy mascarpone layer was rich, though portion size felt slightly smaller than expected.",
    date: "2026-12-04",
    status: "Hidden",
  },
  {
    id: "REV-105",
    customerName: "Meera Krishnan",
    customerImage:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    foodName: "Butter Chicken",
    rating: 5,
    message:
      "Velvety gravy paired with garlic naan was perfection. Consistently our favourite weekend dinner.",
    date: "2026-12-03",
    status: "Approved",
  },
];

export const mockNotifications = [
  {
    id: "NOTIF-1",
    type: "order",
    title: "New Order #ORD-9041",
    message: "Aarav Sharma placed an order worth ₹990 (Online Payment).",
    time: "4 mins ago",
    read: false,
  },
  {
    id: "NOTIF-2",
    type: "stock",
    title: "Low Stock Alert: Truffle Mushroom Pizza",
    message: "Only 6 portions left in kitchen inventory. Restock soon.",
    time: "18 mins ago",
    read: false,
  },
  {
    id: "NOTIF-3",
    type: "payment",
    title: "Online Payment Verified",
    message: "Mock transaction MOCK-TXN-849188 for ₹1,238 completed.",
    time: "35 mins ago",
    read: false,
  },
  {
    id: "NOTIF-4",
    type: "review",
    title: "New 4-Star Customer Review",
    message: "Rohan Mehta reviewed Chicken 65. Pending moderation.",
    time: "2 hours ago",
    read: true,
  },
  {
    id: "NOTIF-5",
    type: "cancellation",
    title: "Order #ORD-9035 Cancelled",
    message: "Vikram Kapoor cancelled order #ORD-9035. Refund processed.",
    time: "Yesterday",
    read: true,
  },
  {
    id: "NOTIF-6",
    type: "stock",
    title: "Out of Stock: Classic Tiramisu",
    message: "Inventory reached 0 units. Item automatically paused on menu.",
    time: "Yesterday",
    read: true,
  },
];

export const mockAnalyticsSeries = {
  weeklySales: [
    { day: "Mon", revenue: 18400, orders: 26 },
    { day: "Tue", revenue: 21200, orders: 31 },
    { day: "Wed", revenue: 19800, orders: 28 },
    { day: "Thu", revenue: 25600, orders: 37 },
    { day: "Fri", revenue: 34900, orders: 49 },
    { day: "Sat", revenue: 44200, orders: 62 },
    { day: "Sun", revenue: 39600, orders: 55 },
  ],
  monthlySales: [
    { month: "Jul", revenue: 412000, orders: 580, customers: 145 },
    { month: "Aug", revenue: 448000, orders: 624, customers: 168 },
    { month: "Sep", revenue: 486000, orders: 670, customers: 192 },
    { month: "Oct", revenue: 534000, orders: 742, customers: 224 },
    { month: "Nov", revenue: 589000, orders: 810, customers: 256 },
    { month: "Dec", revenue: 642000, orders: 884, customers: 298 },
  ],
  dailyRevenue: [
    { hour: "10 AM", revenue: 3200 },
    { hour: "12 PM", revenue: 9400 },
    { hour: "2 PM", revenue: 11800 },
    { hour: "4 PM", revenue: 5100 },
    { hour: "6 PM", revenue: 8900 },
    { hour: "8 PM", revenue: 16400 },
    { hour: "10 PM", revenue: 12200 },
  ],
  yearlyRevenue: [
    { year: "2022", revenue: 3820000 },
    { year: "2023", revenue: 4650000 },
    { year: "2024", revenue: 5490000 },
    { year: "2025", revenue: 6280000 },
    { year: "2026", revenue: 7140000 },
  ],
  cancellationStats: [
    { month: "Jul", cancelled: 14, completed: 566 },
    { month: "Aug", cancelled: 11, completed: 613 },
    { month: "Sep", cancelled: 16, completed: 654 },
    { month: "Oct", cancelled: 9, completed: 733 },
    { month: "Nov", cancelled: 12, completed: 798 },
    { month: "Dec", cancelled: 8, completed: 876 },
  ],
};

export const defaultSettings = {
  general: {
    timezone: "Asia/Kolkata (IST)",
    currency: "INR (₹)",
    language: "English",
    maintenanceMode: false,
    autoConfirmOrders: true,
  },
  restaurant: {
    name: "RESTAURA",
    tagline: "Fine Dining & Craft Kitchen",
    logo: "",
    description:
      "Thoughtfully crafted dishes, authentic flavours and warm hospitality, created for unforgettable moments around the table.",
    openingTime: "11:00",
    closingTime: "23:30",
  },
  contact: {
    phone: "+91 98765 43210",
    email: "hello@restaura.com",
    address: "12 Culinary Avenue, Jubilee Hills, Hyderabad, India",
    supportEmail: "support@restaura.com",
  },
  delivery: {
    baseFee: 40,
    freeDeliveryThreshold: 499,
    estimatedMinutes: 35,
    maxRadiusKm: 12,
    enableExpressDelivery: true,
  },
  payment: {
    acceptCod: true,
    acceptOnline: true,
    mockGatewayLabel: "Razorpay / UPI Sandbox",
    autoCaptureOnline: true,
  },
  tax: {
    gstPercentage: 5,
    serviceChargePercentage: 0,
    taxIncludedInPrice: true,
    gstin: "36AABCR1234F1Z5",
  },
  notifications: {
    newOrderSound: true,
    lowStockThreshold: 10,
    emailDailySummary: true,
    cancellationAlerts: true,
    reviewModerationAlerts: true,
  },
  appearance: {
    compactTables: false,
    sidebarDefaultCollapsed: false,
  },
};

export const defaultAdminProfile = {
  id: "ADM-01",
  name: "Vikramaditya Rao",
  email: "admin@restaura.com",
  phone: "+91 98490 00112",
  role: "Super Admin",
  avatar:
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
};

export const mockActivities = [
  {
    id: "ACT-1",
    action: "Order #ORD-9041 moved to Preparing",
    actor: "Kitchen Desk",
    time: "5 mins ago",
  },
  {
    id: "ACT-2",
    action: "Assigned Kiran Kumar to #ORD-9040",
    actor: "Admin",
    time: "19 mins ago",
  },
  {
    id: "ACT-3",
    action: "Stock updated for Paneer Butter Masala (7 left)",
    actor: "Inventory Sync",
    time: "42 mins ago",
  },
  {
    id: "ACT-4",
    action: "Approved 5-star review for Royal Chicken Biryani",
    actor: "Admin",
    time: "1 hour ago",
  },
  {
    id: "ACT-5",
    action: "Coupon WEEKEND20 activated",
    actor: "Admin",
    time: "3 hours ago",
  },
];
