
import { BrowserRouter, useLocation } from "react-router-dom";

import Navbar from "./Components/Common/Navbar";
import Footer from "./Components/Common/Footer";
import ScrollToTop from "./Components/Common/ScrollToTop";

import AppRoutes from "./Routes/AppRoutes";
import IntroLoader from "./Components/Common/IntroLoader";

import AuthProvider from "./Context/AuthContext";
import OrderProvider from "./Context/OrderContext";
import CartProvider from "./Context/CartContext";
import WishlistProvider from "./Context/WishlistContext";
import SidebarProvider from "./Context/SidebarContext";

function AppShell() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  if (isAdminRoute) {
    return <AppRoutes />;
  }

  return (
    <>
      <Navbar />
      <IntroLoader />

      <main>
        <AppRoutes />
      </main>

      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />

      <AuthProvider>
        <OrderProvider>
          <CartProvider>
            <WishlistProvider>
              <SidebarProvider>
                <AppShell />
              </SidebarProvider>
            </WishlistProvider>
          </CartProvider>
        </OrderProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
