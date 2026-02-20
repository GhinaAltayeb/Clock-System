import Alarm from '@/components/Alarm'
import CountDownCounter from '@/components/CountDownCounter'
import DigitalClock from '@/components/DigitalClock'
import React from 'react'

function ClockPage() {
    return (
        <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-300 py-12 px-4">
            <div className="grid md:grid-cols-3 gap-8">
                <DigitalClock />
                <CountDownCounter />
                <Alarm />
            </div>
        </div>
    )
}

export default ClockPage