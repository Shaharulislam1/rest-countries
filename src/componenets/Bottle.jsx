import React from "react";
import './Bottle.css'
const Bottle = ({ bottle, handleAddToCard }) => {
    const {name, image, brand, material, price, size_ml}=bottle;
 
  return (
    <div className="card">
      <h3>{name}</h3>
      <img src={image} alt={bottle.name} width="110" />
     <div className="single">
        <div>
         <p>Brand: {brand}</p>
      <p>Size: {size_ml}ml</p>
     </div>
     <div>
        
         <p>Material: {material}</p>
      <p>Price: ${price}</p>
     </div>
     </div>
      <button onClick={()=> handleAddToCard(bottle)}>Buy Now</button>
    </div>
  );
};

export default Bottle;
