import React from "react";

const OrderDetails: React.FC = () => {
  return (
    <div className="order-details-page">
      <h2 className="order-details-page-heading">ORDER DETAILS</h2>
      <div className="order-details-page-content">
        <h3>Shipping</h3>
        <p>Address...</p>
        <h3>Contact</h3>
        <p>Name</p>
        <p>Phone</p>
        <h3>Status</h3>
        <p>Order Processing</p>
        <p>Placed At</p>
        <p>Delivered At</p>
        <h3>Payment</h3>
        <p>Payment Method: COD</p>
        <h3>Amount</h3>
        <p>Items Total: </p>
        <p>Shipping Charges: </p>
        <p>Tax: </p>
        <p>Total Amount: </p>

        <h3>Ordered Items</h3>
        <ul className="order-details-page__ordered-items">
          {[1].map((item) => {
            return (
              <>
                <li className="order-details-page__ordered-items__item">
                  <span className="order-details-page__ordered-items__item__name">
                    Cheese Burger
                  </span>
                  <span className="order-details-page__ordered-items__item__price">
                    3*250
                  </span>
                </li>
                <li className="order-details-page__ordered-items__item">
                  <span className="order-details-page__ordered-items__item__name">
                    Cheese Burger BurgerBurger
                  </span>
                  <span className="order-details-page__ordered-items__item__price">
                    3*250
                  </span>
                </li>
                <li className="order-details-page__ordered-items__item">
                  <span className="order-details-page__ordered-items__item__name">
                    Cheese
                  </span>
                  <span className="order-details-page__ordered-items__item__price">
                    3*250
                  </span>
                </li>
              </>
            );
          })}
          <li className="order-details-page__ordered-items__item">
            <span className="order-details-page__ordered-items__item__name">Sub Total</span>
            <span className="order-details-page__ordered-items__item__price">1250</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default OrderDetails;
