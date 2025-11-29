import { Link } from "react-router-dom";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { memo, useMemo } from "react";

function Navbar({ setQuery, cart }) {
  const totalItem = useMemo(() => {
    return Object.values(cart).reduce((a, c) => a + c, 0);
  }, [cart]);

  return (
    <nav
      className="
        h-[70px] w-full 
        bg-gradient-to-r from-purple-600 to-purple-800
        flex items-center justify-between 
        px-6 
        shadow-lg sticky top-0 z-50
      "
    >
      {/* LOGO */}
      <Link to="/">
        <img
          src="https://static.vecteezy.com/system/resources/previews/014/018/563/non_2x/amazon-logo-on-transparent-background-free-vector.jpg"
          alt="logo"
          className="
            h-[38px] w-auto 
            object-contain 
            rounded-md 
            drop-shadow-md 
            hover:scale-105 
            transition-all 
            duration-200
          "
        />
      </Link>

      {/* SEARCH + CART */}
      <div className="flex gap-4 items-center w-[45%] justify-end">

        {/* SEARCH BAR */}
        <input
          className="
            w-[70%] h-[45px] 
            rounded-3xl px-4 
            bg-white/20 
            text-white 
            placeholder-white/70 
            backdrop-blur-md 
            border border-white/30 
            focus:ring-2 focus:ring-purple-300 
            outline-none 
            transition
          "
          placeholder="Search products..."
          onChange={(e) => setQuery(e.target.value)}
        />

        {/* CART ICON */}
        <Link to="/cart">
          <div
            className="
              relative cursor-pointer 
              hover:scale-110 
              transition-all duration-200
            "
          >
            <AiOutlineShoppingCart className="text-4xl text-white" />

            {/* CART BADGE */}
            <div
              className="
                h-5 w-5 
                rounded-full 
                bg-white 
                text-purple-700 font-bold 
                flex items-center justify-center 
                text-xs 
                absolute -top-2 -right-2 
                shadow-[0_0_10px_rgba(255,255,255,0.8)]
              "
            >
              {totalItem}
            </div>
          </div>
        </Link>
      </div>
    </nav>
  );
}

export default memo(Navbar);
