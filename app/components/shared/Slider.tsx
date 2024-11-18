import React, { useState } from 'react';

const Slider = ({value, handleChange, min, max, step}) => {
  return (
    <div className="w-full">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          className="slider w-full"
          id="myRange"
          onChange={handleChange}
          style={{
            WebkitAppearance: 'none',
            appearance: 'none',
            height: '10px',
            borderRadius: '12px',
            background: '#F6F8F9',
            outline: 'none',
          }}
        />
        <style jsx>{`
          .slider::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 37px;
            height: 29px;
            border: 0;
            background: url('/assets/icons/slider_thumb.svg') no-repeat center;
            cursor: pointer;
            background-size: contain;
          }

          .slider::-moz-range-thumb {
            width: 37px;
            height: 29px;
            border: 0;
            background: url('/assets/icons/slider_thumb.svg') no-repeat center;
            cursor: pointer;
            background-size: contain;
          }
        `}</style>
    </div>
  );
};

export default Slider;
