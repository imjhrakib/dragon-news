import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaTwitterSquare,
} from "react-icons/fa";

const FIndUs = () => {
  return (
    <div>
      <h2 className="font-bold my-3">Find Us on</h2>
      <div className="join join-vertical w-full gap-2.5">
        <button className="btn join-item bg-base-100 justify-start">
          <FaFacebook className="mr-2"></FaFacebook>
          Facebook
        </button>
        <button className="btn join-item bg-base-100 justify-start">
          <FaTwitterSquare className="mr-2"></FaTwitterSquare>
          Twitter
        </button>
        <button className="btn join-item bg-base-100 justify-start">
          <FaInstagram className="mr-2"></FaInstagram>
          Instagram
        </button>
      </div>
    </div>
  );
};

export default FIndUs;
