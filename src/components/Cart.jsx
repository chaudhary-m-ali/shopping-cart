import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  removeFromCart,
  updateTempQuantity,
  applyTempUpdates,
} from "../features/shoppingcart/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    items: cartitems = [],
    tempitems = [],
    totalPrice,
  } = useSelector((state) => state.cart || {});
  useSelector((state) => console.log(state.cart));
  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id));
  };
  const handleUpdateQuantity = (id, quantity) => {
    dispatch(updateTempQuantity({ id, quantity }));
  };
  const handleApplyUpdate = (id) => {
    // tempitems.forEach((tempitem) => {
    //   dispatch(applyTempUpdates(tempitem.id));
    // });
    dispatch(applyTempUpdates(id));
  };
  return (
    <div className="wrapper">
      <div className="cart-page-container">
        {cartitems.length === 0 ? (
          <div className="cart-empty">
            <h3>Your cart is empty</h3>
            <button onClick={() => navigate("/")}>Back to Home</button>
          </div>
        ) : (
          <div className="cart-container">
            <h2>Your Cart</h2>
            {cartitems.map((item, idx) => (
              <div key={idx} className="cart-item">
                <img src={item.image} alt={item.title} />
                <div className="cart-item-details">
                  <h3>{item.title}</h3>
                  <p>Price: ${(item.price || 0).toFixed(2)}</p>
                  <div>
                    <input
                      type="number"
                      min="1"
                      value={
                        tempitems.find((tempitem) => tempitem.id === item.id)
                          ?.quantity || item.quantity
                      }
                      onChange={(e) =>
                        handleUpdateQuantity(item.id, parseInt(e.target.value))
                      }
                    />
                    <button onClick={() => handleApplyUpdate(item.id)}>
                      update
                    </button>
                    <button onClick={() => handleRemoveItem(item.id)}>
                      remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <div className="cart-total">
              <p>Total:${(totalPrice || 0).toFixed(2)}</p>
            </div>
            <button
              className="back-button"
              onClick={() => {
                navigate("/");
              }}
            >
              Back to Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
