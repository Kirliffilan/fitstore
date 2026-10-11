import { Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ChatBot from "./components/ChatBot";
import { useCart } from "./context/useCart";

import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Cart from "./pages/Cart";
import ProductPage from "./pages/ProductPage";
import Order from "./pages/Order";
import "./styles/blocks/app.css";

function App() {
  const { toast, hideToast } = useCart();
  const { pathname } = useLocation();

  return (
    <div className="app-layout">
      <Header />

      <main className="app-layout__main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/catalog/:category" element={<Catalog />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/order" element={<Order />} />
        </Routes>
      </main>

      <Footer />
      {pathname === "/" && <ChatBot />}

      {toast && (
        <div className="app-layout__toast">
          <div className="app-layout__toast-content">
            <span className="app-layout__toast-icon">✅</span>
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={hideToast}
              className="app-layout__toast-close"
              aria-label="Закрыть уведомление"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
