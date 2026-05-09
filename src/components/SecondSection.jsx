import React from 'react';
import img1 from "../assets/wedcake.webp"
import img2 from "../assets/snack.jpg"
import img3 from "../assets/juice2.jpeg"

function SecondSection() {
  return (
    <div>
    <div className="promo-container">
         <h2 className='cakes'>
                Order Cakes, Snacks and juice. <br /> 
                When you want and how you want!!!
            </h2>
      <div className="cards-wrapper">

        <div className="card">
          <div className="card-content">
            <h1 className="number">01</h1>
            <h2 className="title">World-class Cakes is Back!</h2>
            <p className="description">You want different varieties of Cakes.</p>
          </div>
          
          <img 
            src={img1}
            alt="Cakes" 
            className="card-image"
          />
          
          <div className="card-footer">
            <button className="btn order-btn">ORDER NOW</button>
          </div>
        </div>


        <div className="card">
          <div className="card-content">
            <h1 className="number">02</h1>
            <h2 className="title">Available snacks</h2>
            <p className="description">a taste of joy in every bites.</p>
          </div>
          
          <img 
            src={img2}
            alt="Gift" 
            className="card-image"
          />
          
          <div className="card-footer">
            <button className="btn order-btn">ORDER NOW</button>
          </div>
        </div>

        <div className="card">
          <div className="card-content">
            <h1 className="number">03</h1>
            <h2 className="title">Chilled sweet Cocktails</h2>
            <p className="description">Talk to us.</p>
          </div>
          
          <img 
            src={img3}
            alt="Buffet" 
            className="card-image"
          />
          
          <div className="card-footer">
            <button className="btn order-btn">0RDER NOW</button>
          </div>
        </div>

      </div>
    </div>
    </div>
  );
}

export default SecondSection;