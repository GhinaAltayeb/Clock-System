import React, { useCallback, useEffect, useRef, useState } from 'react'
import ButtonComp from './ButtonComp'
import useSound from '@/hooks/useSound';
import soundFile from "@/assets/sounds/sound.mp3"

function CountDownCounter() {
    const [minutes, setMinutes] = useState('')
    const [seconds, setSeconds] = useState('')
    const [timeLeft, setTimeLeft] = useState(null);
    const [isActive, setIsActive] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const intervalRef = useRef(null);
    const playSound = useSound(soundFile)

    const totalSeconds = (parseInt(minutes) || 0) * 60 + (parseInt(seconds) || 0)

    const reset = useCallback(() => {
        setIsActive(false)
        setIsPaused(false)
        setTimeLeft(null)
        setMinutes('')
        setSeconds('')
        if (intervalRef.current) {
            clearInterval(intervalRef.current)
        }
    }, [])

    useEffect(() => {
        if (isActive && !isPaused && timeLeft > 0) {
            intervalRef.current = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        clearInterval(intervalRef.current)
                        setIsActive(false)
                        playSound();
                        alert('⏰ Time\'s up!')
                        reset()
                        return 0
                    }
                    else return prev - 1
                })
            }, 1000)
        }

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current)
        }

    }, [isActive, isPaused, timeLeft, reset, playSound])

    const start = useCallback(() => {
        setTimeLeft(totalSeconds)
        setIsActive(true)
        setIsPaused(false)
    }, [totalSeconds])

    const pause = useCallback(() => {
        setIsPaused(true)
        if (intervalRef.current) {
            clearInterval(intervalRef.current)
        }
    }, [])

    const resume = useCallback(() => {
        setIsPaused(false)
    }, [])



    const formatTimeLeft = () => {
        if (timeLeft === null) return '00:00'
        const min = Math.floor(timeLeft / 60)
        const sec = timeLeft % 60
        return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`
    }

    return (
        <div className="container-div">
            <h3 className='title'>Countdown Timer</h3>

            <div className="flex justify-center gap-4 mb-6">

                <input
                    type="number"
                    placeholder='Minutes'
                    value={minutes}
                    onChange={(e) => setMinutes(e.target.value)}
                    disabled={isActive}
                />

                <input
                    type='number'
                    placeholder='Seconds'
                    value={seconds}
                    onChange={(e) => setSeconds(e.target.value)}
                    disabled={isActive}
                />
            </div>

            <div className="timer-display text-center mb-6">
                <h3 className="text-4xl font-mono font-bold text-slate-800 bg-gray-300  px-6 py-4 rounded-xl tracking-widest shadow-inner">
                    {formatTimeLeft()}
                </h3>
            </div>

            <div className="flex justify-center gap-3">
                <ButtonComp title="Start" onclick={() => start()} className="bg-blue-500" disabled={isActive} />
                {isPaused ? (
                    <ButtonComp title="Resume" onclick={() => resume()} className="bg-yellow-400" disabled={!isPaused} />
                ) : (
                    <ButtonComp title="Pause" onclick={() => pause()} className="bg-yellow-400" disabled={isPaused} />
                )}

                <ButtonComp title="Reset" onclick={() => reset()} className="bg-red-500" />
            </div>
        </div>
    )
}

export default CountDownCounter