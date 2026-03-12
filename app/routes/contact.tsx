import { useState } from "react";
import Popup from "~/components/general/Popup";
import burger from "../assets/burger-menu.png"

const Contact = () => {
  const [showPopup, setShowPopup] = useState(false);
//   const curre

  const handleSubmit = (e: Event) => {
    e.preventDefault();
    setShowPopup(true);
    // Reset form if needed
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="contact-page">
      <h2 className="contact-page__heading">CONTACT US</h2>
      <img className="contact-page__img" src={burger} alt="" />
      <form className="contact-page__form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          aria-label="Enter name"
          placeholder="Enter name"
          className="contact-page__form__input"
        />
        <input
          type="text"
          name="email"
          aria-label="Enter email"
          placeholder="Enter email"
          className="contact-page__form__input"
        />
        <textarea
          rows={10}
          name="feedback"
          placeholder="Enter feedback"
          className="contact-page__form__textarea"
        />
        <div className="contact-page__form__submit">
          <button className="contact-page__form__submit-btn" type="submit">
            Submit
          </button>
        </div>
      </form>
      {showPopup && (
        <Popup 
        autoHide={false}
          message="Feedback submitted successfully!" 
          onClose={() => setShowPopup(false)}
        />
      )}
    </div>
  );
};

export default Contact;
