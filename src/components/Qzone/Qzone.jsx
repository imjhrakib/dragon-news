import React from "react";
import classImage from "../../assets/class.png";
import playGroundImage from "../../assets/playground.png";
import swimmingImage from "../../assets/swimming.png";
const Qzone = () => {
  return (
    <div className="bg-base-200 p-5">
      <h2 className="font-bold mb-6">Qzone</h2>
      <div>
        <img src={classImage} alt="" />
        <img src={playGroundImage} alt="" />
        <img src={swimmingImage} alt="" />
      </div>
    </div>
  );
};

export default Qzone;
