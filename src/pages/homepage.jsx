
import React from 'react'
import Header from '../components/header'
import FirstSection from '../components/FirstSection'
import SecondSection from '../components/SecondSection'
import ThirdSection from '../components/ThirdSection'
import Event from '../components/event'


const Homepage = () => {
    return (
        <div>
            <Header />
            <SecondSection />
            <FirstSection />
            <ThirdSection />
            <Event />

        </div>
    )
}

export default Homepage