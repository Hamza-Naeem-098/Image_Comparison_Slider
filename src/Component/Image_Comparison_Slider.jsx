
import React, { useState } from "react";
import "./Image_Comparison_Slider.css"
import Image1 from "../assets/Image1.jpg"
 import Image2 from "../assets/Image2.jpg"


const Image_Comparison_Slider = () => {
  const [value, setValue] = useState(50);

  return (
    <div className="compare-container">
        <h1>Image Comparison Slider</h1>
      <div className="img-wrapper">
        <img
          src={Image1}
          alt="before"
          className="img-before"
        />

        <div
          className="img-after-wrapper"
          style={{ width: `${value}%` }}
        >
          <img
            src={Image2}
            alt="after"
            className="img-after"
          />
        </div>
          

        <input
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="slider"
        />
      </div>
    </div>
  );
};

export default Image_Comparison_Slider;
