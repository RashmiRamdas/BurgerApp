import React from "react";
import Popup from "~/components/general/Popup";

const Shipping: React.FC = () => {
  const [showPopup, setShowPopup] = React.useState(false);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    setShowPopup(true);
    // Reset form if needed
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="shipping-page">
      <h2 className="shipping-page__heading">SHIPPING DETAILS</h2>
      <form>
        <div className="shipping-page__field">
          <label className="shipping-page__field__label" htmlFor="hno">
            H No.
          </label>
          <input type="number" id="hno" name="hno" />
        </div>
        <div className="shipping-page__field">
          <label className="shipping-page__field__label" htmlFor="city">
            City
          </label>
          <input type="text" id="city" name="city" />
        </div>
        <div className="shipping-page__field">
          <label className="shipping-page__field__label" htmlFor="country">
            Country
          </label>
          <select id="country">
            <option value="india">India</option>
            <option value="us">US</option>
          </select>
        </div>
        <div className="shipping-page__field">
          <label className="shipping-page__field__label" htmlFor="state">
            State
          </label>
          <select id="state">
            <option value="india">Karnataka</option>
            <option value="us">Kerala</option>
          </select>
        </div>
        <div className="shipping-page__field">
          <label className="shipping-page__field__label" htmlFor="pin">
            Pin Code
          </label>
          <input type="number" id="pin" name="pin" />
        </div>
        <div className="shipping-page__field">
          <label className="shipping-page__field__label" htmlFor="phone">
            Phone Number
          </label>
          <input type="number" id="phone" name="phone" />
        </div>
        <div className="shipping-page__field shipping-page__field--submit">
          <button onClick={handleSubmit} type="submit" className="shipping-page__field--submit-btn">
            Confirm Order
          </button>
        </div>
      </form>

      {showPopup && (
        <Popup
          autoHide={false}
          message="Order Confirmed!"
          onClose={() => setShowPopup(false)}
        />
      )}
    </div>
  );
};

export default Shipping;
