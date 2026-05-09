import React from 'react'
import logo2 from "../assets/cake.jpeg"

const FirstSection = () => {
    return (
        <div className='firstsection'>
            <div className='flex'>
                <div className='fx'>
                    <h1 className='pro'>
                        OUR PRODUCTS
                    </h1>
                    <p className='p'>Our products are carefully crafted to deliver both quality and satisfaction.  From beautifully designed cakes to freshly prepared snacks and refreshing natural juices, every item is made using high-quality ingredients and strict hygiene standards. We are committed to providing delicious, well-presented treats that suit every occasion—whether it’s a celebration, a casual gathering, or a personal indulgence. We offer a delightful selection of premium cakes, freshly prepared snacks, and natural juices, all made with quality ingredients and a passion for excellence. Every product is crafted to deliver freshness, great taste, and a memorable experience.</p>
                    <button className='butt'>Order Now &rarr;</button>
                </div>
                <div>
                    <img className='img2' src={logo2} alt="" />
                </div>
            </div>

        </div>
    )
}

export default FirstSection