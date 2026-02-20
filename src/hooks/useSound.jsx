import { useCallback, useEffect, useRef } from "react";

const useSound = (src) => {
    const audioRef = useRef(null);

    useEffect(() => {
        audioRef.current = new Audio(src)
        audioRef.current.preload = "auto"

        return () => {
            if (audioRef.current) {
                audioRef.current.pause()
                audioRef.current = null
            }
        }
    }, [src])

    const playSound = useCallback(() => {
        if (!audioRef.current) return

        audioRef.current.currentTime = 0
        audioRef.current.play()
    },[])

    return playSound
};

export default useSound
