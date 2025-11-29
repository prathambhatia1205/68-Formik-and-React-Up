import Landing from "./Components/Landing";
import Details from "./Components/ProductDetail";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import { Route, Routes } from "react-router-dom";
import { useState } from "react";

import CartMain from "./Components/cart";
import NotFound from "./Components/NotFound";

// ✔ Correct Names
import Login from "./Components/Starting";
import SignUp from "./Components/Sign";
import Forgor from "./Components/FP";

function App() {
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("my-cart");
    return saved ? JSON.parse(saved) : {};
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar setQuery={setQuery} cart={cart} />

      <Routes>
        {/* Home */}
        <Route path="/" element={<Landing query={query} />} />

        {/* Details */}
        <Route
          path="/products/:sku"
          element={<Details setCart={setCart} cart={cart} />}
        />

        {/* Cart */}
        <Route path="/cart" element={<CartMain cart={cart} setCart={setCart} />} />

        {/* Auth Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot" element={<Forgor />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
