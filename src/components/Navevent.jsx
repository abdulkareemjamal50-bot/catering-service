import React from 'react'
import Carousel from "react-bootstrap/Carousel";
import pic1 from "../assets/pic1.jpeg"
import pic2 from "../assets/pic2.jpeg"
import pic3 from "../assets/pic3.jpeg"
import pic4 from "../assets/pic4.jpeg"
import pic5 from "../assets/pic5.jpeg"
import pic6 from "../assets/pic6.jpeg"
import pic7 from "../assets/pic7.jpeg"
import pic8 from "../assets/pic8.jpeg"
import pic9 from "../assets/pic9.jpeg"
import pic10 from "../assets/pic10.jpeg"
import pic11 from "../assets/pic11.jpeg"
import pic12 from "../assets/pic12.jpeg"

const Navevent = () => {
    return (
        <div>
            <h1 className="caro-h1">Pictures Gallery From Mubaraq's Occassion</h1>
            <Carousel>
                <Carousel.Item>
                    <div className="caro-images">
                        <img src={pic1} alt="cake" />
                    </div>
                </Carousel.Item>
                <Carousel.Item>
                    <div className="caro-images">
                        <img src={pic10} alt="snack" />
                    </div>
                </Carousel.Item>
                <Carousel.Item>
                    <div className="caro-images">
                        <img src={pic11} alt="snack" />
                    </div>
                </Carousel.Item>
                <Carousel.Item>
                    <div className="caro-images">
                        <img src={pic2} alt="snack" />
                    </div>
                </Carousel.Item>
                <Carousel.Item>
                    <div className="caro-images">
                        <img src={pic3} alt="juice" />
                    </div>
                </Carousel.Item>
                <Carousel.Item>
                    <div className="caro-images">
                        <img src={pic4} alt="juice" />
                    </div>
                </Carousel.Item>
                <Carousel.Item>
                    <div className="caro-images">
                        <img src={pic5} alt="bread" />
                    </div>
                </Carousel.Item>
                <Carousel.Item>
                    <div className="caro-images">
                        <img src={pic6} alt="cake" />
                    </div>
                </Carousel.Item>
                <Carousel.Item>
                    <div className="caro-images">
                        <img src={pic7} alt="snack" />
                    </div>
                </Carousel.Item>
                <Carousel.Item>
                    <div className="caro-images">
                        <img src={pic8} alt="snack" />
                    </div>
                </Carousel.Item>
                <Carousel.Item>
                    <div className="caro-images">
                        <img src={pic9} alt="bread" />
                    </div>
                </Carousel.Item>
                <Carousel.Item>
                    <div className="caro-images">
                        <img src={pic12} alt="snack" />
                    </div>
                </Carousel.Item>
                 <Carousel.Item>
                    <div className="thanks">
                    <h1>THANK YOU FOR WATCHING!!!</h1>
                    </div>
                </Carousel.Item>
            </Carousel >
             <div className="book-section">
                <h2>Book Your Own Event</h2>
                <p>Tell us about your event and we will cater for you</p>

                <form className="booking-form">
                    <input type="text" placeholder="Event Type (Wedding, Birthday...)" />
                    <input type="date" />
                    <input type="number" placeholder="How many guests?" />
                    <button className="submit-btn" type="submit">Send Request</button>
                </form>
            </div>
        </div >
    )
}

export default Navevent