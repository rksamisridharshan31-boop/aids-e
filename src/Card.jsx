import { useState } from "react";
import "./style.css";

const colours = [
  "#d3d3d3", "#14532d", "#dc2626",
  "#f97316", "#84cc16", "#d6c7b2",
  "#38bdf8", "#6d28d9", "#ef4444"
];

const Card = () => {
  const [selectedColour, setSelectedColour] = useState(colours[7]);

  return (
    <div className="card">

      <div
        className="product-image"
        style={{ background: selectedColour }}
      >
        IMAGE PRODUCTS
      </div>

      <div className="card-content">
        <div className="at">@@@@@</div>

        <h2>Name Products Card</h2>

        <p className="description">
          This is a short product description.
          Write the main features of your product here.
        </p>

        <p className="options-title">PRODUCT OPTIONS</p>

        <div className="colours">
          {colours.map((colour) => (
            <button
              key={colour}
              className={colour === selectedColour ? "colour active" : "colour"}
              style={{ background: colour }}
              onClick={() => setSelectedColour(colour)}
            />
          ))}
        </div>

        <div className="price">$1000</div>

        <button className="buy-button">BUY NOW</button>
      </div>

    </div>
  );
};

export default Card;