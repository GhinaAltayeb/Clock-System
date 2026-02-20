import React, { useEffect, useState } from 'react'
import ButtonComp from './ButtonComp'
import useSound from '@/hooks/useSound'
import soundFile from "@/assets/sounds/sound.mp3"

function Alarm() {
    const [alarmTime, setAlarmTime] = useState('')
    const [alarmActive, setAlarmActive] = useState(false);
    const playSound = useSound(soundFile)

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            const currentTime =
                now.getHours().toString().padStart(2, "0") +
                ":" +
                now.getMinutes().toString().padStart(2, "0");

            if (alarmActive && currentTime === alarmTime) {
                playSound();
                alert("🔔 Alarm Ringing!");
                setAlarmActive(false);
                setAlarmTime('')
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [alarmTime, alarmActive, playSound]);

    return (
        <div className="container-div">
            <h3 className="title">
                🔔 Alarm
            </h3>
            <div className="flex flex-col items-center gap-5">
                <input
                    type="time"
                    value={alarmTime}
                    onChange={(e) => setAlarmTime(e.target.value)}
                    className="alarm-time-input"
                />
                <ButtonComp
                    title="Set Alarm"
                    onclick={() => setAlarmActive(true)}
                    className={alarmActive
                        ? "bg-green-500 text-white"
                        : "bg-blue-500 text-white"
                    } />
            </div>
            {alarmActive && (
                <p className="text-center text-sm text-gray-500 mt-4">
                    Alarm is set for {alarmTime}
                </p>
            )}
        </div>
    )
}

export default Alarm