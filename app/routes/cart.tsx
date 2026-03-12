import React from "react";
import {
  CartContext,
  CartDispatchContext,
} from "../components/context/context";
import { Link, useNavigate } from "react-router";
import emptyCart from "../assets/empty-cart.png";
import { FiPlusCircle, FiMinusCircle } from "react-icons/fi";

interface CartItem {
  itemNum: number;
  burgerSrc: any;
  price: number;
  title: string;
  quantity: number;
}

const SHIPPING_CHARGE = 30;

const Cart: React.FC = () => {
  const navigate = useNavigate();
  const cartItems = React.useContext(CartContext);
  const dispatch = React.useContext(CartDispatchContext);

  const subTotal = cartItems?.reduce(
    (accumulator, item) => accumulator + item.price * item.quantity,
    0
  );

  const tax = subTotal ? 0.05 * subTotal : 0;

  const total = subTotal ? subTotal + tax + SHIPPING_CHARGE : 0;

  const handleUpdateCart = (cartItem: CartItem, type: string) => {
    const state = {
      itemNum: cartItem.itemNum,
      burgerSrc: cartItem.burgerSrc,
      price: cartItem.price,
      title: cartItem.title,
      quantity: cartItem.quantity,
    };
    dispatch({ type: type, payload: state });
  };

  const handleCheckout = () => {
    navigate("/shipping");
  };

  return (
    <>
      {cartItems?.length === 0 ? (
        <div className="cart-empty">
          <img src={emptyCart} alt="empty cart" />
          <h2>
            Your cart is empty.{" "}
            <p>
              <Link to="/menu">Let's start adding!</Link>
            </p>
          </h2>
        </div>
      ) : (
        <div className="cart-page">
          <ul className="cart-page__item-wrapper">
            {cartItems?.map((cartItem) => {
              return (
                <li key={cartItem.title} className="cart-page__item">
                  <div className="cart-page__item--name-img">
                    <img
                      className="cart-page__item--img"
                      src={cartItem.burgerSrc}
                      alt=""
                    />
                    <span className="cart-page__item--name">
                      {cartItem.title}
                    </span>
                  </div>
                  <div className="cart-page__item--controls">
                    <button
                      onClick={() => handleUpdateCart(cartItem, "REMOVE_ITEM")}
                      className="cart-page__item--controls-btn"
                    >
                      <FiMinusCircle className="cart-page__item--controls-btn--icon" />
                    </button>
                    <span className="cart-page__item--controls-btn--qty">
                      {cartItem.quantity}
                    </span>
                    <button
                      onClick={() => handleUpdateCart(cartItem, "ADD_ITEM")}
                      className="cart-page__item--controls-btn"
                    >
                      <FiPlusCircle className="cart-page__item--controls-btn--icon" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="cart-page__calculation">
            <div className="cart-page__calculation--section">
              <h3 className="cart-page__calculation--section--heading">
                Sub Total
              </h3>
              <p className="cart-page__calculation--section--amt">
                Rs. {subTotal}
              </p>
            </div>
            <div className="cart-page__calculation--section">
              <h3 className="cart-page__calculation--section--heading">Tax</h3>
              <p className="cart-page__calculation--section--amt">Rs. {tax}</p>
            </div>
            <div className="cart-page__calculation--section">
              <h3 className="cart-page__calculation--section--heading">
                Shipping Charges
              </h3>
              <p className="cart-page__calculation--section--amt">
                Rs. {SHIPPING_CHARGE}
              </p>
            </div>
            <div className="cart-page__calculation--section">
              <h3 className="cart-page__calculation--section--heading">
                Total
              </h3>
              <p className="cart-page__calculation--section--amt">
                Rs. {total}
              </p>
            </div>
            <div className="cart-page__calculation--section cart-page__calculation--section--btn-wrapper">
              <button
                onClick={handleCheckout}
                className="cart-page__calculation--section-btn"
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;
