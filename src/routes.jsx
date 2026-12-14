import { lazy } from 'react'
import RouteLoader from './components/RouteLoader.jsx'
import { GuestRoute, ProtectedRoute } from './auth/ProtectedRoute.jsx'
const ReturnsPage = lazy(() => import('./admin/ReturnsPage'))
import { Route, Routes } from 'react-router-dom'
import LocaleLayout from './components/LocaleLayout'
import LocaleProvider from './i18n/LocaleProvider.jsx'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'
const AccountPage = lazy(() => import('./pages/AccountPage'))
import BatchPage from './pages/BatchPage'
const GiftPage = lazy(() => import('./pages/GiftPage'))
import PolicyPage from './pages/PolicyPage'
import ContactPage from './pages/ContactPage'
import CollectionPage from './pages/CollectionPage'
import ShopPage from './pages/ShopPage'
import LetterRoomRoute from './letter-room/LetterRoomRoute'
import LetterWebRoute from './letter-web/LetterWebRoute.jsx'
const BvdaPage = lazy(() => import('./bvda/BvdaPage'))
const WelcomePage = lazy(() => import('./pages/WelcomePage'))
const CartPage = lazy(() => import('./pages/CartPage'))
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'))
const OrderPage = lazy(() => import('./pages/OrderPage'))
const LoginPage = lazy(() => import('./pages/auth/LoginPage'))
const AuthCallbackPage = lazy(() => import('./pages/auth/AuthCallbackPage'))
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'))
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'))
const ResetPasswordPage = lazy(() => import('./pages/auth/ResetPasswordPage'))
const AdminLayout = lazy(() => import('./admin/AdminLayout'))
const AdminOrdersPage = lazy(() => import('./admin/OrdersPage'))
const AdminOverviewPage = lazy(() => import('./admin/OverviewPage'))
const CouponsPage = lazy(() => import('./admin/CouponsPage'))
const UsersPage = lazy(() => import('./admin/UsersPage'))
const CollectionsPage = lazy(() => import('./admin/CollectionsPage'))
const ProductsPage = lazy(() => import('./admin/ProductsPage'))
const FaqPage = lazy(() => import('./admin/FaqPage'))
const BatchesPage = lazy(() => import('./admin/BatchesPage'))
const LetterEditorPage = lazy(() => import('./admin/LetterEditorPage'))
const LettersGalleryPage = lazy(() => import('./admin/LettersGalleryPage'))
const LetterPage = lazy(() => import('./pages/LetterPage'))
const ItDashboard = lazy(() => import('./it/ItDashboard'))
const AnalyticsPage = lazy(() => import('./admin/AnalyticsPage'))
const MayConfigPage = lazy(() => import('./admin/MayConfigPage'))

// Các trang con dùng chung cho mọi ngôn ngữ
function localeChildren() {
  return (
    <>
      <Route index element={<HomePage />} />
      <Route path="products/:slug" element={<ProductPage />} />
      <Route path="lo/:code" element={<BatchPage />} />
      <Route path="qr/:token" element={<RouteLoader><GiftPage /></RouteLoader>} />
      <Route path="shop" element={<ShopPage />} />
      <Route path="welcome" element={<RouteLoader><WelcomePage /></RouteLoader>} />
      <Route path="privacy" element={<PolicyPage kind="privacy" />} />
      <Route path="returns" element={<PolicyPage kind="returns" />} />
      <Route path="terms" element={<PolicyPage kind="terms" />} />
      <Route path="shipping" element={<PolicyPage kind="shipping" />} />
      <Route path="payment" element={<PolicyPage kind="payment" />} />
      <Route path="contact" element={<ContactPage />} />
      <Route path="collections/:slug" element={<CollectionPage />} />
      <Route path="cart" element={<RouteLoader><CartPage /></RouteLoader>} />
      <Route path="checkout" element={<ProtectedRoute><RouteLoader><CheckoutPage /></RouteLoader></ProtectedRoute>} />
      <Route path="don-hang/:code" element={<ProtectedRoute><RouteLoader><OrderPage /></RouteLoader></ProtectedRoute>} />
      <Route path="login" element={<GuestRoute><RouteLoader><LoginPage /></RouteLoader></GuestRoute>} />
      <Route path="auth/callback" element={<RouteLoader><AuthCallbackPage /></RouteLoader>} />
      <Route path="register" element={<GuestRoute><RouteLoader><RegisterPage /></RouteLoader></GuestRoute>} />
      <Route path="forgot-password" element={<GuestRoute><RouteLoader><ForgotPasswordPage /></RouteLoader></GuestRoute>} />
      <Route path="reset-password" element={<RouteLoader><ResetPasswordPage /></RouteLoader>} />
      <Route path="account" element={<ProtectedRoute><RouteLoader><AccountPage /></RouteLoader></ProtectedRoute>} />
      <Route path="*" element={<NotFoundPage />} />
    </>
  )
}

// D-37: / (vi), /en/…, /zh/…
export default function AppRoutes() {
  return (
    <Routes>
      {/* D-138: phong thư người nhận (/thu/<slug>), không tiền tố ngôn ngữ */}
      <Route path="/thu/:slug" element={<LocaleProvider lang="vi"><RouteLoader><LetterPage /></RouteLoader></LocaleProvider>} />
      {/* D-141: bản chính là phong thư web 2D (D-140) — demo bảy lời chúc mẫu; /phong-thu/web giữ cho link cũ */}
      <Route path="/phong-thu" element={<LetterWebRoute />} />
      <Route path="/phong-thu/web" element={<LetterWebRoute />} />
      {/* /bvda: QR → thư chào Hội đồng → hai video làng nghề chiếu liền nhau, không tiền tố ngôn ngữ */}
      <Route path="/bvda" element={<LocaleProvider lang="vi"><RouteLoader><BvdaPage /></RouteLoader></LocaleProvider>} />
      {/* D-136: Phòng thư 3D (letter-room) — bản phụ */}
      <Route path="/phong-thu/3d" element={<LetterRoomRoute />} />
      {/* D-51: dashboard IT */}
      <Route path="/it" element={<ProtectedRoute><RouteLoader><ItDashboard /></RouteLoader></ProtectedRoute>} />
      {/* D-48: admin chỉ tiếng Việt */}
      <Route path="/admin" element={<ProtectedRoute><RouteLoader><AdminLayout /></RouteLoader></ProtectedRoute>}>
        <Route index element={<RouteLoader><AdminOverviewPage /></RouteLoader>} />
        <Route path="orders" element={<RouteLoader><AdminOrdersPage /></RouteLoader>} />
        <Route path="orders/:code" element={<RouteLoader><AdminOrdersPage /></RouteLoader>} />
        <Route path="orders/:code/letter" element={<RouteLoader><LetterEditorPage /></RouteLoader>} />
        <Route path="letters" element={<RouteLoader><LettersGalleryPage /></RouteLoader>} />
        {/* D-142: phong thư lẻ không gắn đơn (`new` = tạo mới) */}
        <Route path="letters/:id" element={<RouteLoader><LetterEditorPage /></RouteLoader>} />
        <Route path="users" element={<RouteLoader><UsersPage /></RouteLoader>} />
        <Route path="users/:id" element={<RouteLoader><UsersPage /></RouteLoader>} />
        <Route path="coupons" element={<RouteLoader><CouponsPage /></RouteLoader>} />
        <Route path="products" element={<RouteLoader><ProductsPage /></RouteLoader>} />
        <Route path="returns" element={<RouteLoader><ReturnsPage /></RouteLoader>} />
        <Route path="collections" element={<RouteLoader><CollectionsPage /></RouteLoader>} />
        <Route path="faq" element={<RouteLoader><FaqPage /></RouteLoader>} />
        <Route path="batches" element={<RouteLoader><BatchesPage /></RouteLoader>} />
        <Route path="analytics" element={<RouteLoader><AnalyticsPage /></RouteLoader>} />
        <Route path="may" element={<RouteLoader><MayConfigPage /></RouteLoader>} />
      </Route>
      <Route path="/en" element={<LocaleLayout lang="en" />}>
        {localeChildren()}
      </Route>
      <Route path="/zh" element={<LocaleLayout lang="zh" />}>
        {localeChildren()}
      </Route>
      <Route path="/" element={<LocaleLayout lang="vi" />}>
        {localeChildren()}
      </Route>
    </Routes>
  )
}
