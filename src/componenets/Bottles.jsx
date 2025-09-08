import React, { use, useState } from "react";
import Bottle from "./Bottle";
import "./Bottle.css";

const Bottles = ({ bottlesPromised }) => {
  const [card, setCard] = useState([]);
  const bottles = use(bottlesPromised);
  const handleAddToCard = (bottle) => {
    const newCard = [...card, bottle];
    setCard(newCard);
  };
  return (
    <div>
      <h3>Bottles: {bottles.length}</h3>
      <p>Added to card: {card.length}</p>
      <div className="bottleCard">
        {bottles.map((bottle) => (
          <Bottle
            bottle={bottle}
            key={bottle.id}
            handleAddToCard={handleAddToCard}
          ></Bottle>
        ))}
      </div>
    </div>
  );
};

export default Bottles;
