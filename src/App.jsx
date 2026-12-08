import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Outlet, Navigate, useParams, useLocation } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { TopProgressBar } from './components/common/TopProgressBar';
import { InitialBrandLoader, BrandLoader } from './components/common/BrandLoader';

// Helper for React.lazy with named exports
const lazyNamed = (importer, exportName) =>
  lazy(() => importer().then((mod) => ({ default: mod[exportName] })));

// Customer Storefront Pages (Route-Level Code Splitting / Lazy Loading)
const Home = lazyNamed(() => import('./pages/Home'), 'Home');
const Shop = lazyNamed(() => import('./pages/Shop'), 'Shop');
const ProductDetails = lazyNamed(() => import('./pages/ProductDetails'), 'ProductDetails');
const Cart = lazyNamed(() => import('./pages/Cart'), 'Cart');
const Checkout = lazyNamed(() => import('./pages/Checkout'), 'Checkout');
const OrderSuccess = lazyNamed(() => import('./pages/OrderSuccess'), 'OrderSuccess');
const Wishlist = lazyNamed(() => import('./pages/Wishlist'), 'Wishlist');
const Account = lazyNamed(() => import('./pages/Account'), 'Account');
const Login = lazyNamed(() => import('./pages/Login'), 'Login');
const Register = lazyNamed(() => import('./pages/Register'), 'Register');
const ForgotPassword = lazyNamed(() => import('./pages/ForgotPassword'), 'ForgotPassword');
const About = lazyNamed(() => import('./pages/About'), 'About');
const Contact = lazyNamed(() => import('./pages/Contact'), 'Contact');
const PrivacyPolicy = lazyNamed(() => import('./pages/PrivacyPolicy'), 'PrivacyPolicy');
const ReturnExchangePolicy = lazyNamed(() => import('./pages/ReturnExchangePolicy'), 'ReturnExchangePolicy');
const NotFound = lazyNamed(() => import('./pages/NotFound'), 'NotFound');

// Admin System Providers & Layouts (Isolated Lazy Chunk)
const AdminProvider = lazyNamed(() => import('./admin/context/AdminContext'), 'AdminProvider');
const AdminLayout = lazyNamed(() => import('./admin/layouts/AdminLayout'), 'AdminLayout');

// Admin Auth Pages
const AdminLogin = lazyNamed(() => import('./admin/pages/auth/AdminLogin'), 'AdminLogin');

// Admin Dashboard & Domain Pages (Lazy Loaded On Demand)
const AdminDashboard = lazyNamed(() => import('./admin/pages/dashboard/AdminDashboard'), 'AdminDashboard');
const AdminHeroBanners = lazyNamed(() => import('./admin/pages/hero/AdminHeroBanners'), 'AdminHeroBanners');
const AdminContent = lazyNamed(() => import('./admin/pages/content/AdminContent'), 'AdminContent');
const AdminProducts = lazyNamed(() => import('./admin/pages/products/AdminProducts'), 'AdminProducts');
const AdminProductForm = lazyNamed(() => import('./admin/pages/products/AdminProductForm'), 'AdminProductForm');
const AdminCategories = lazyNamed(() => import('./admin/pages/categories/AdminCategories'), 'AdminCategories');
const AdminSubCategories = lazyNamed(() => import('./admin/pages/categories/AdminSubCategories'), 'AdminSubCategories');
const AdminOrders = lazyNamed(() => import('./admin/pages/orders/AdminOrders'), 'AdminOrders');
const AdminOrderDetails = lazyNamed(() => import('./admin/pages/orders/AdminOrderDetails'), 'AdminOrderDetails');
const AdminCustomers = lazyNamed(() => import('./admin/pages/customers/AdminCustomers'), 'AdminCustomers');
const AdminCustomerDetails = lazyNamed(() => import('./admin/pages/customers/AdminCustomerDetails'), 'AdminCustomerDetails');
const AdminCoupons = lazyNamed(() => import('./admin/pages/coupons/AdminCoupons'), 'AdminCoupons');
const AdminInventory = lazyNamed(() => import('./admin/pages/inventory/AdminInventory'), 'AdminInventory');
const AdminReviews = lazyNamed(() => import('./admin/pages/reviews/AdminReviews'), 'AdminReviews');
const AdminEnquiries = lazyNamed(() => import('./admin/pages/enquiries/AdminEnquiries'), 'AdminEnquiries');
const AdminReturns = lazyNamed(() => import('./admin/pages/returns/AdminReturns'), 'AdminReturns');
const AdminPayments = lazyNamed(() => import('./admin/pages/payments/AdminPayments'), 'AdminPayments');
const AdminAnalytics = lazyNamed(() => import('./admin/pages/analytics/AdminAnalytics'), 'AdminAnalytics');
const AdminSettings = lazyNamed(() => import('./admin/pages/settings/AdminSettings'), 'AdminSettings');

const RouteLoaderFallback = () => (
  <div className="min-h-[55vh] flex items-center justify-center">
    <BrandLoader variant="section" label="Loading Royal Atelier..." />
  </div>
);

// Product Form Wrapper ensuring clean remount between New, Edit, and Duplicate modes
const AdminProductFormWrapper = () => {
  const { id } = useParams();
  const location = useLocation();
  return <AdminProductForm key={id ? `edit-${id}` : `new-${location.key || 'default'}`} />;
};

// Customer Storefront Layout Wrapper (Preserves customer Navbar & Footer)
const CustomerLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF7F2] text-[#1E2922]">
      <Navbar />
      <main className="flex-grow">
        <Suspense fallback={<RouteLoaderFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <BrowserRouter>
              <InitialBrandLoader />
              <TopProgressBar />
              <ScrollToTop />
              <Suspense fallback={<RouteLoaderFallback />}>
                <Routes>
                {/* ======================================================== */}
                {/* 1. CUSTOMER STOREFRONT ROUTES (With Navbar & Footer)     */}
                {/* ======================================================== */}
                <Route element={<CustomerLayout />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/stitched-suits" element={<Shop forcedCategory="stitched-suits" />} />
                  <Route path="/unstitched-suits" element={<Shop forcedCategory="unstitched-suits" />} />
                  <Route path="/suits" element={<Shop forcedCategory="suits" />} />
                  <Route path="/sarees" element={<Shop forcedCategory="sarees" />} />
                  <Route path="/kurtis" element={<Shop forcedCategory="kurtis" />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/product/:id" element={<ProductDetails />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/order-success" element={<OrderSuccess />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/account" element={<Account />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/return-exchange-policy" element={<ReturnExchangePolicy />} />
                  <Route path="/returns-exchange" element={<ReturnExchangePolicy />} />
                  <Route path="/:categorySlug" element={<Shop />} />
                  <Route path="*" element={<NotFound />} />
                </Route>

              {/* ======================================================== */}
              {/* 2. ADMIN AUTHENTICATION ROUTES (Standalone, No Customer UI) */}
              {/* ======================================================== */}
              <Route
                path="/admin/login"
                element={
                  <AdminProvider>
                    <AdminLogin />
                  </AdminProvider>
                }
              />
              <Route
                path="/admin/register"
                element={<Navigate to="/admin/login" replace />}
              />
              <Route
                path="/admin/forgot-password"
                element={<Navigate to="/admin/login" replace />}
              />

              {/* ======================================================== */}
              {/* 3. ADMIN APPLICATION SUITE (Sidebar + Topbar + Content)  */}
              {/* ======================================================== */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="hero-banners" element={<AdminHeroBanners />} />
                <Route path="content" element={<AdminContent />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="products/new" element={<AdminProductFormWrapper />} />
                <Route path="products/:id" element={<AdminProductFormWrapper />} />
                <Route path="categories" element={<AdminCategories />} />
                <Route path="subcategories" element={<AdminSubCategories />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="orders/:id" element={<AdminOrderDetails />} />
                <Route path="customers" element={<AdminCustomers />} />
                <Route path="customers/:id" element={<AdminCustomerDetails />} />
                <Route path="coupons" element={<AdminCoupons />} />
                <Route path="inventory" element={<AdminInventory />} />
                <Route path="reviews" element={<AdminReviews />} />
                <Route path="enquiries" element={<AdminEnquiries />} />
                <Route path="returns" element={<AdminReturns />} />
                <Route path="payments" element={<AdminPayments />} />
                <Route path="analytics" element={<AdminAnalytics />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>
              </Routes>
              </Suspense>
            </BrowserRouter>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  </ToastProvider>
);
}
