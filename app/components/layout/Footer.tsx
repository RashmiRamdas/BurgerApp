import { AiOutlineYoutube, AiOutlineInstagram } from "react-icons/ai";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__copyright">
        Copyright © BURGERS Corporation 2026 All rights reserved
      </div>
      <div className="footer__socials">
        <a
          className="footer__socials__links"
          target="_blank"
          href="https://www.youtube.com/"
          aria-label="Youtube"
        >
          <AiOutlineYoutube />
        </a>
        <a
          className="footer__socials__links"
          target="_blank"
          href="https://www.instagram.com/"
          aria-label="Instagram"
        >
          <AiOutlineInstagram />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
