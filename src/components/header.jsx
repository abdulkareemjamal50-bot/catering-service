import React from "react";
import Carousel from "react-bootstrap/Carousel";
import bgVideo from "../assets/cake.mp4";
import cake4 from "../assets/cake1.jpeg"
import cake5 from "../assets/cake2.jpeg"
import cake6 from "../assets/cake3.jpeg"
import cake7 from "../assets/cake4.jpeg"
import snack1 from "../assets/snack1.jpg"
import snack2 from "../assets/snack2.jpg"
import snack3 from "../assets/eggroll.webp"
import snack4 from "../assets/snack4.jpg"
import juice1 from "../assets/juice1.jpeg"
import juice2 from "../assets/juice2.jpeg"
import juice3 from "../assets/juice3.jpeg"
import juice4 from "../assets/juice4.jpeg"

const Header = () => { 
  return (
    <div>
      <header>
        <div className="video-container">
          <video autoPlay loop muted playsInline className="background-video">
            <source src={bgVideo} type="video/mp4" />
          </video>
        </div>
        <div className="carousel-section">
          <Carousel>

            <Carousel.Item>
              <h1 className="carousel-h1">Cakes</h1>
              <div className="carousel-images">
                <img src={cake4} alt="cake" />
                <img src={cake5} alt="snack" />
                <img src={cake6} alt="juice" />
                <img src={cake7} alt="juice" />
              </div>
            </Carousel.Item>

            <Carousel.Item>
              <h1 className="carousel-h1">Snacks</h1>
              <div className="carousel-images">
                <img src={snack1} alt="bread" />
                <img src={snack2} alt="cake" />
                <img src={snack3} alt="snack" />
                <img src={snack4} alt="snack" />
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <h1 className="carousel-h1">Cocktails</h1>
              <div className="carousel-images">
                <img src={juice1} alt="bread" />
                <img src={juice2} alt="cake" />
                <img src={juice3} alt="snack" />
                <img src={juice4} alt="snack" />
              </div>
            </Carousel.Item>
          </Carousel>
        </div>
      </header>
    </div>
  );
};

export default Header;
