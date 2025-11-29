import { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { AiOutlineArrowRight, AiOutlineArrowLeft } from "react-icons/ai";
import Loading from "./Loading";
import axios from "axios";

function Details({ setCart, cart }) {
  const [quant, setQuant] = useState(1);
  const [added, setAdded] = useState(false);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const { sku } = useParams();

  // Fetch product by ID
  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await axios.get(`https://dummyjson.com/products/${sku}`);
        setProduct(res.data);
        setLoading(false);
      } catch {
        setLoading(false);
      }
    }
    fetchProduct();
    setQuant(1);
    setAdded(false);
  }, [sku]);

  // Increment quantity
  const increment = useCallback(() => {
    setQuant((q) => q + 1);
    setAdded(false);
  }, []);

  // Add to cart
  const addToCart = useCallback(() => {
    if (!product) return;
    setCart((prev) => {
      const updated = { ...prev, [product.id]: quant };
      localStorage.setItem("my-cart", JSON.stringify(updated));
      return updated;
    });
    setAdded(true);
  }, [product, quant, setCart]);

  // If item is already in cart → show quantity
  useEffect(() => {
    if (product && cart[product.id]) {
      setAdded(true);
      setQuant(cart[product.id]);
    }
  }, [cart, product]);

  return (
    <div className="min-h-[600px] w-full flex justify-center items-center bg-gradient-to-b from-purple-600 to-purple-900 py-8">
      {!loading ? (
        <div className="w-[90%] max-w-[1000px] bg-white p-6 rounded-xl shadow-[0_0_25px_rgba(128,0,255,0.4)] flex flex-col lg:flex-row gap-8">

          {/* LEFT IMAGE */}
          <img
            src={product.thumbnail}
            alt="product"
            className="w-full lg:w-[45%] rounded-xl object-cover shadow-md"
          />

          {/* RIGHT INFO */}
          <div className="flex flex-col gap-4 lg:w-[50%]">
            <h1 className="text-3xl text-purple-800 font-bold">{product.title}</h1>

            <h2 className="text-2xl text-purple-600 font-semibold">${product.price}</h2>

            <p className="text-gray-600 text-[0.95rem] leading-6">
              {product.description}
            </p>

            {/* QUANTITY + ADD */}
            <div className="flex gap-4 mt-3">
              {/* Quantity Box */}
              <div className="flex items-center justify-between w-[130px] bg-purple-50 border border-purple-300 rounded-xl px-3 h-[45px]">
                <span className="font-semibold text-purple-700">{quant}</span>

                <button
                  onClick={increment}
                  className="h-7 w-7 flex items-center justify-center bg-purple-600 text-white rounded-md hover:bg-purple-700 transition"
                >
                  +
                </button>
              </div>

              {/* Add Button */}
              <button
                onClick={addToCart}
                className="h-[45px] w-[180px] bg-purple-700 text-white rounded-xl shadow-[0_0_15px_rgba(128,0,255,0.5)] hover:bg-purple-800 hover:shadow-[0_0_25px_rgba(128,0,255,0.7)] transition"
              >
                {added ? "Added" : "Add to Cart"}
              </button>
            </div>

            {/* NEXT/PREV */}
            <div className="flex gap-4 mt-6">
              {product.id > 1 && (
                <Link
                  to={`/products/${product.id - 1}`}
                  className="h-[45px] w-[45px] bg-purple-600 flex items-center justify-center rounded-full hover:bg-purple-800 transition"
                >
                  <AiOutlineArrowLeft className="text-white text-xl" />
                </Link>
              )}

              <Link
                to={`/products/${product.id + 1}`}
                className="h-[45px] w-[45px] bg-purple-600 flex items-center justify-center rounded-full hover:bg-purple-800 transition"
              >
                <AiOutlineArrowRight className="text-white text-xl" />
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <Loading />
      )}
    </div>
  );
}

export default Details;
