import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart } = useContext(CartContext);

  return (
    <div>
      <h1>Cart Items</h1>

      {cart.length === 0 && <p>No items in cart</p>}

      {cart.map((item, index) => (
        <div
          key={index}
          style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}
        >
          <img src={item.thumbnail} alt={item.title} width="150" />
          <h3>{item.title}</h3>

          <p>${item.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Cart;
