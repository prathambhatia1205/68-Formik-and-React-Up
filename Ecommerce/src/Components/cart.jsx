import { useEffect, useState, useMemo, memo, useCallback } from "react";
import { getProduct } from "../Api";

// ---------------- MAIN COMPONENT ---------------- //

function CartMain({ cart, setCart }) {
  const [productList, setProductList] = useState([]);

  const cartIds = useMemo(() => Object.keys(cart), [cart]);

  useEffect(() => {
    if (cartIds.length === 0) {
      setProductList([]);
      return;
    }

    Promise.all(cartIds.map((id) => getProduct(id)))
      .then((data) => setProductList(data))
      .catch(() => console.log("Error fetching products"));
  }, [cartIds]);

  return (
    <div className="h-auto w-full bg-backgrey flex items-center justify-center py-10">
      <div className="w-[95%] md:w-[80%] bg-white flex flex-col items-center py-10">
        {cartIds.length > 0 ? (
          <>
            <CartItems
              cart={cart}
              setCart={setCart}
              productList={productList}
            />
            <CartCheckout cart={cart} productList={productList} />
          </>
        ) : (
          <span>Cart is empty</span>
        )}
      </div>
    </div>
  );
}

// ---------------- CART ITEMS LIST ---------------- //

function CartItems({ cart, setCart, productList }) {
  const handleDelete = useCallback(
    (removeId) => {
      setCart((prev) => {
        const updated = { ...prev };
        delete updated[removeId];
        localStorage.setItem("my-cart", JSON.stringify(updated));
        return updated;
      });
    },
    [setCart]
  );

  return (
    <div className="flex flex-col">
      <div className="h-[50px] bg-[#f7f7f7] lg:w-[65vw] w-[90vw] md:w-[70vw] flex items-center border-t border-l border-r border-[#c0c0c0]">
        <div className="h-full w-[60%] flex justify-center items-center">
          <span>Product</span>
        </div>
        <div className="h-full w-[35%] hidden sm:flex justify-between items-center">
          <span>Price</span>
          <span>Qty</span>
          <span>Total</span>
        </div>
      </div>

      {productList.map((item) => {
        if (!item) return null;
        return (
          <CartItemRow
            key={item.id}
            product={item}
            quantity={cart[item.id]}
            onDelete={handleDelete}
          />
        );
      })}

      <div className="h-[50px] bg-white lg:w-[65vw] md:w-[70vw] w-[90vw] flex items-center border border-[#c0c0c0] px-2 justify-between">
        <div className="flex gap-1 h-full">
          <input
            placeholder="Coupon Code"
            className="w-[150px] md:w-[200px] h-[80%] border border-[#c0c0c0] p-2"
          />
          <div className="w-[150px] md:w-[200px] h-[80%] bg-[#ff4848] text-white flex items-center justify-center">
            <span>Apply Coupon</span>
          </div>
        </div>
        <button className="w-[150px] md:w-[200px] h-[80%] bg-[#ff4848] text-white flex items-center justify-center">
          Update Cart
        </button>
      </div>
    </div>
  );
}

// ---------------- CART ITEM ROW ---------------- //

const CartItemRow = memo(({ product, quantity, onDelete }) => {
  return (
    <div className="h-[150px] sm:h-[60px] lg:w-[65vw] md:w-[70vw] w-[90vw] flex flex-col sm:flex-row items-center border-t border-l border-r border-[#c0c0c0]">
      <div className="h-full w-full sm:w-[60%] flex items-center justify-between px-5">
        <div
          className="rounded-full border border-[#c0c0c0] px-2 py-1 text-[0.6rem] cursor-pointer"
          onClick={() => onDelete(product.id)}
        >
          X
        </div>
        <div className="h-full flex items-center w-[90%] gap-5">
          <img src={product.thumbnail} alt="item" className="h-[75%] w-[50px]" />
          <span className="text-[#ff4848] font-semibold">{product.title}</span>
        </div>
      </div>

      <div className="h-full w-full sm:w-[35%] flex justify-around sm:justify-between items-center">
        <span className="font-semibold">${product.price}</span>

        <div className="h-[50%] w-[40px] rounded-xl border border-[#d2d2d2] flex items-center justify-center">
          <span>{quantity}</span>
        </div>

        <span className="font-semibold">
          ${(product.price * quantity).toFixed(2)}
        </span>
      </div>
    </div>
  );
});

// ---------------- CHECKOUT BOX ---------------- //

function CartCheckout({ cart, productList }) {
  const { total, discount } = useMemo(() => {
    let sum = 0;
    let discountAmount = 0;

    for (let id in cart) {
      const product = productList.find((p) => p.id === Number(id));
      if (!product) continue;

      const qty = cart[id];
      sum += product.price * qty;
      discountAmount += product.price * (product.discountPercentage / 100) * qty;
    }

    return {
      total: sum.toFixed(2),
      discount: discountAmount.toFixed(2),
    };
  }, [cart, productList]);

  return (
    <div className="h-[300px] w-[70vw] lg:w-[30vw] md:w-[40vw] sm:w-[70vw] mt-5 border border-[#c0c0c0] flex flex-col items-center">
      <div className="h-[20%] w-full border-b bg-[#f7f7f7] flex items-center pl-3">
        <span className="text-[1.2rem]">Cart Totals</span>
      </div>

      <div className="h-[50%] w-[75%]">
        <div className="h-[40%] border-b flex items-center justify-between">
          <span>Subtotal</span>
          <span className="font-semibold">${total}</span>
        </div>

        <div className="h-[40%] border-b flex items-center justify-between">
          <span>Discount</span>
          <span className="font-semibold">${discount}</span>
        </div>

        <div className="h-[40%] border-b flex items-center justify-between">
          <span>Total</span>
          <span className="font-semibold">
            ${(total - discount).toFixed(2)}
          </span>
        </div>
      </div>

      <button className="h-[20%] w-[85%] bg-[#ff4848] rounded-md mt-5">
        <span className="text-white">Proceed to Checkout</span>
      </button>
    </div>
  );
}

export default CartMain;
