import React, { useEffect, useState } from 'react'

function DigitalClock() {
    const [time, setTime] = useState(new Date())

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date())
        }, 1000)

        return () => clearInterval(interval)
    }, [])

    const formatTime = (time) => {
        const sec = time.getSeconds().toString().padStart(2, "0")
        const min = time.getMinutes().toString().padStart(2, "0")
        const hours = time.getHours().toString().padStart(2, "0")

        return `${hours}:${min}:${sec}`
    }

    return (
        <div className='container-div'>
            <h3 className='title'>
                Digital Clock
            </h3>
            <div className="text-5xl md:text-6xl font-mono font-bold text-slate-800 tracking-widest bg-gray-300 px-8 py-6 rounded-xl shadow-inner">
                {formatTime(time)}
            </div>
        </div>
    )
}

export default DigitalClock