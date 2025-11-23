import React, { useState, useEffect } from 'react';



const Calc = () => {

    const [clock, setClock] = useState({
        timeString:'',
        hour: { x: 0, y: 0 },
        minute: { x: 0, y: 0 },
    });

    const updateTime= ()=>{
        const now = new Date();
        const h = now.getHours();
        const m = now.getMinutes();

        const h12 = h%12;

        const thetaHour = Math.PI / 2- (Math.PI / 6) * h;
        const xHour = Math.round(Math.cos(thetaHour) * 1000) / 1000;
        const yHour = Math.round(Math.sin(thetaHour) * 1000) / 1000;
        
        const thetaMinute = Math.PI / 2 - (Math.PI / 30) * m;
        const xMinute = Math.round(Math.cos(thetaMinute)*1000) / 1000;
        const yMinute = Math.round(Math.sin(thetaMinute)*1000) / 1000;
        

        setClock({
            timeString: `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`,
            hour: { x: xHour, y: yHour },
            minute: { x: xMinute, y: yMinute },
        });
    };

    useEffect(()=>{
        updateTime();
        const interval = setInterval(updateTime, 60000);
        return ()=> clearInterval(interval);
    }, []);

    return (
        <div>
           <p>Now it is: {clock.timeString}</p>
           <p>Hour coordinates (x/y): {clock.hour.x}/{clock.hour.y}</p>
           <p>Minutes coordinates (x/y): {clock.minute.x}/{clock.minute.y}</p>
        </div>
    );
}

export default Calc;
