import { Navigate, Route, Routes } from "react-router-dom";
import "../styles/admin.css";
import { ThemeProvider } from "../context/ThemeContext";
import { AdminProvider } from "../context/AdminContext";
import AdminLayout from "../layouts/AdminLayout";
import AdminLogin from "../pages/AdminLogin";
import Dashboard from "../pages/Dashboard";
import Orders from "../pages/Orders";
import OrderDetails from "../pages/OrderDetails";
import FoodMenu from "../pages/FoodMenu";
import AddFood from "../pages/AddFood";
import Categories from "../pages/Categories";
import Customers from "../pages/Customers";
import Delivery from "../pages/Delivery";
import Payments from "../pages/Payments";
import Coupons from "../pages/Coupons";
import Reviews from "../pages/Reviews";
import Inventory from "../pages/Inventory";
import Analytics from "../pages/Analytics";
import Notifications from "../pages/Notifications";
import Settings from "../pages/Settings";
import AdminProfile from "../pages/AdminProfile";

function AdminRoutes() {
  return (
    <ThemeProvider>
      <AdminProvider>
        <Routes>
          <Route path="login" element={<AdminLogin />} />

          <Route element={<AdminLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="orders" element={<Orders />} />
            <Route path="orders/:id" element={<OrderDetails />} />
            <Route path="food" element={<FoodMenu />} />
            <Route path="food/add" element={<AddFood />} />
            <Route path="food/edit/:id" element={<AddFood />} />
            <Route path="categories" element={<Categories />} />
            <Route path="customers" element={<Customers />} />
            <Route path="delivery" element={<Delivery />} />
            <Route path="payments" element={<Payments />} />
            <Route path="coupons" element={<Coupons />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="settings" element={<Settings />} />
            <Route path="profile" element={<AdminProfile />} />
            <Route path="*" element={<Navigate to="dashboard" replace />} />
          </Route>
        </Routes>
      </AdminProvider>
    </ThemeProvider>
  );
}

export default AdminRoutes;
