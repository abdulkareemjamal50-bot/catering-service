import React from "react";
import cake1 from "../assets/cake1.jpeg"
import cake2 from "../assets/cake2.jpeg"
import cake3 from "../assets/cake3.jpeg"
import cake4 from "../assets/cake4.jpeg"
import cake5 from "../assets/wedcake.webp"

const CakeCategory = () => {
    return (
        <div className="cake-page">
            <div className="cake-header">
                <h1>Our Cakes</h1>
                <p>Freshly baked cakes for every special occasion</p>
            </div>

            <div className="featured-cake">
                <img src={cake5} alt="Featured Cake" />
                <div className="featured-text">
                    <h3>Wedding Cake</h3>
                    <p>₦25,000</p>
                    <p>
                        Rich, creamy and delicious  cake perfect for birthdays
                        and celebrations.
                    </p>
                    <button>Order Now</button>
                </div> 
                   
            </div>

            <div className="cake-grid">

                <div className="cake-card">
                    <img src={cake4} alt="" />
                    <h3>Vanilla Cake</h3>
                    <p>₦8,000</p>
                    <button>Order Now</button>
                </div>

                <div className="cake-card">
                    <img src={cake3} alt="" />
                    <h3>Red Velvet</h3>
                    <p>₦10,000</p>
                    <button>Order Now</button>
                </div>

                <div className="cake-card">
                    <img src={cake1} alt="" />
                    <h3>Strawberry Cake</h3>
                    <p>₦9,000</p>
                    <button>Order Now</button>
                </div>

                <div className="cake-card">
                    <img src={cake2} alt="" />
                    <h2>Chocolate  Cake</h2>
                     <p>₦9,000</p>
                    <button>Order Now</button>
                </div>

            </div>

        </div>
    );
};

export default CakeCategory;