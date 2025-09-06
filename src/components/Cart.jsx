import { useCart } from "../hooks/useCart";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Cart = () => {
  const { cart, removeItem, clearCart } = useCart();
  const { isLoggedIn } = useContext(AuthContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (!isLoggedIn) {
      alert("Please log in to checkout!");
      return;
    }
    alert("✅ Order placed successfully!");
    clearCart();
  };

  return (
    <div>
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? <p>Cart is empty</p> : null}
      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <p>
            {item.name} x {item.quantity} = ${item.price * item.quantity}
          </p>
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}
      {cart.length > 0 && (
        <>
          <h3>Total: ${total}</h3>
          <button onClick={handleCheckout}>Checkout</button>
          <button onClick={clearCart}>Clear Cart</button>
        </>
      )}
    </div>
  );
};

export default Cart;
