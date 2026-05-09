import React from "react";


import cake from "../assets/abtus.jpeg";
import snack from "../assets/abtus2.jpeg";
import juice from "../assets/abtus3.jpeg";
import bread from "../assets/abtus4.jpeg";

const ImageGrid = () => {
  return (
    <div>
      <div>
        <div className='flex'>
          <div className='fx'>
            <h1 className='pro'>
              ABOUT US
            </h1>
            <p className='p'>Welcome to Khayr Bakehouse, where there's a taste of home  in every bite.
              With years of hands-on experience in the art of baking and catering, our founder has built a reputation for delivering exceptional quality, consistency, and taste. What started as a deep love for creating delicious treats has grown into a trusted bakehouse known for excellence and creativity.
              At Khayr Bakehouse, we specialize in a wide range of freshly made delights, including rich and beautifully crafted cakes, irresistible snacks, and refreshing handcrafted cocktails. Every product is made with attention to detail, premium ingredients, and a commitment to satisfying our customers.
              Our expertise goes beyond just baking — it’s about creating memorable experiences. Whether it’s a celebration, an event, or a simple craving, we take pride in delivering products that not only taste amazing but also look stunning.
              Over the years, our dedication, skill, and consistency have earned us the trust of our customers, making us a reliable choice for quality baked goods and catering services.</p>
          </div>
          <div className="grid-gallery">
            <div className="grid-item small">
              <img src={cake} alt="cake" />
            </div>

            <div className="grid-item big">
              <img src={snack} alt="snack" />
            </div>

            <div className="grid-item big">
              <img src={juice} alt="bread" />
            </div>

            <div className="grid-item small">
              <img src={bread} alt="juice" />
            </div>
          </div>
        </div>
      </div>
    </div>

  );
};

export default ImageGrid;