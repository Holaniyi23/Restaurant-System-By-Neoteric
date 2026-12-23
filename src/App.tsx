import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DemoStateProvider } from "./app/DemoStateContext";
import { CustomerLayout } from "./layouts/CustomerLayout";
import { AdminLayout } from "./layouts/AdminLayout";
import { PosLayout } from "./layouts/PosLayout";
import { KitchenLayout } from "./layouts/KitchenLayout";

// Customer pages
import HomePage from "./features/customer/pages/HomePage";
import MenuPage from "./features/customer/pages/MenuPage";
import ProductDetailsPage from "./features/customer/pages/ProductDetailsPage";
import CartPage from "./features/customer/pages/CartPage";
import CheckoutPage from "./features/customer/pages/CheckoutPage";
import AccountPage from "./features/customer/pages/AccountPage";
import OrderTrackingPage from "./features/customer/pages/OrderTrackingPage";
import ReservationsPage from "./features/customer/pages/ReservationsPage";

// Admin pages
import AdminDashboard from "./features/admin/pages/Dashboard";
import AdminOrders from "./features/admin/pages/Orders";
import AdminMenu from "./features/admin/pages/Menu";
import AdminTables from "./features/admin/pages/Tables";
import AdminReservations from "./features/admin/pages/Reservations";
import AdminDelivery from "./features/admin/pages/Delivery";
import AdminCustomers from "./features/admin/pages/Customers";
import AdminInventory from "./features/admin/pages/Inventory";
import AdminRecipes from "./features/admin/pages/Recipes";
import AdminSuppliers from "./features/admin/pages/Suppliers";
import AdminPurchases from "./features/admin/pages/Purchases";
import AdminStaff from "./features/admin/pages/Staff";
import AdminRoles from "./features/admin/pages/Roles";
import AdminShifts from "./features/admin/pages/Shifts";
import AdminCashManagement from "./features/admin/pages/CashManagement";
import AdminExpenses from "./features/admin/pages/Expenses";
import AdminReports from "./features/admin/pages/Reports";
import AdminAuditLogs from "./features/admin/pages/AuditLogs";
import AdminAIAssistant from "./features/admin/pages/AIAssistant";
import AdminSettings from "./features/admin/pages/Settings";
import AdminOnboarding from "./features/onboarding/pages/Onboarding";

// POS pages
import PosHome from "./features/pos/pages/PosHome";
import PosCart from "./features/pos/pages/PosCart";
import PosPayment from "./features/pos/pages/PosPayment";
import PosReceipt from "./features/pos/pages/PosReceipt";

// KDS pages
import KitchenHome from "./features/kitchen/pages/KitchenHome";

function App() {
  return (
    <DemoStateProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            {/* Customer-facing website */}
            <Route path="/" element={<CustomerLayout />}>
              <Route index element={<HomePage />} />
              <Route path="menu" element={<MenuPage />} />
              <Route path="menu/:category" element={<MenuPage />} />
              <Route path="product/:id" element={<ProductDetailsPage />} />
              <Route path="cart" element={<CartPage />} />
              <Route path="checkout" element={<CheckoutPage />} />
              <Route path="reservations" element={<ReservationsPage />} />
              <Route path="account" element={<AccountPage />} />
              <Route path="track-order/:id" element={<OrderTrackingPage />} />
            </Route>

            {/* Admin dashboard */}
            <Route path="admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="menu" element={<AdminMenu />} />
              <Route path="tables" element={<AdminTables />} />
              <Route path="reservations" element={<AdminReservations />} />
              <Route path="delivery" element={<AdminDelivery />} />
              <Route path="customers" element={<AdminCustomers />} />
              <Route path="inventory" element={<AdminInventory />} />
              <Route path="recipes" element={<AdminRecipes />} />
              <Route path="suppliers" element={<AdminSuppliers />} />
              <Route path="purchases" element={<AdminPurchases />} />
              <Route path="staff" element={<AdminStaff />} />
              <Route path="roles" element={<AdminRoles />} />
              <Route path="shifts" element={<AdminShifts />} />
              <Route path="cash-management" element={<AdminCashManagement />} />
              <Route path="expenses" element={<AdminExpenses />} />
              <Route path="reports" element={<AdminReports />} />
              <Route path="audit-logs" element={<AdminAuditLogs />} />
              <Route path="ai-assistant" element={<AdminAIAssistant />} />
              <Route path="settings" element={<AdminSettings />} />
              <Route path="onboarding" element={<AdminOnboarding />} />
            </Route>

            {/* POS */}
            <Route path="pos" element={<PosLayout />}>
              <Route index element={<PosHome />} />
              <Route path="cart" element={<PosCart />} />
              <Route path="payment" element={<PosPayment />} />
              <Route path="receipt" element={<PosReceipt />} />
            </Route>

            {/* KDS */}
            <Route path="kitchen" element={<KitchenLayout />}>
              <Route index element={<KitchenHome />} />
            </Route>
          </Routes>
        </div>
      </BrowserRouter>
    </DemoStateProvider>
  );
}

export default App;
