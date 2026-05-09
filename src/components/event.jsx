import React from 'react';
import food from '../assets/khayra.jpeg'
import { NavLink } from 'react-bootstrap';

const Events = () => {
    return (
        <div className='event'>
        <div className="events-page">
            <h1>Our Events</h1>
            <p>Some events we have catered for</p>
            <div className="events-grid">
                <div className="event-card">
                    <img
                        src={food}
                        alt="Wedding"
                    />
                    <div className="event-info">
                        <h3>Mubaraq's Ocassion</h3>
                        <p><strong>Date:</strong> 25th of November 2025</p>
                        <p><strong>Location:</strong> Lagos</p>
                        <p><strong>Guests:</strong> 150 Guests</p>
                        <button className='view-btn'> <NavLink to="/navevent"> View Photos </NavLink></button>
                    </div>
                </div>
            </div>
        </div>
        </div>
    );
};

export default Events;