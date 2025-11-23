import React, { useState, useEffect } from 'react';

const NormalizedTime = () => {
    return (
        <div className="border-2 border-black rounded-lg shadow-md p-4 mt-50">
            <h1 className='text-xl'>Description</h1>
            <p>This project calculates the positions of the hour and minute hand of a clock on a unit circle. <br/>
                It takes the current time from the system, converts the hour to a 12-hour format and computes the angle for each hand.       
            </p>

        </div>
    );
};

export default NormalizedTime;