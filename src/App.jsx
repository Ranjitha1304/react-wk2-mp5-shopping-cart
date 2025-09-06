import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Login from "./components/Login";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import "./index.css";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="container">
          <h1>🛒 E-Commerce Cart</h1>
          <Login />
          <ProductList />
          <Cart />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
