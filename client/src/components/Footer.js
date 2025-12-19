import React from "react";
import "./Footer.css";
import {
  FaPaw,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaHeart,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-bottom">
          <p>
            Made with <FaHeart className="heart-icon" /> for pets and their
            future families
          </p>
          <p>
            &copy; {new Date().getFullYear()} PetAdopt. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
