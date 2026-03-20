import { useState, useEffect } from "react";

export default function useDevice() {
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const checkDevice = () => {
            const mobile =
                /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) ||
                window.innerWidth < 1024;

            setIsMobile(mobile);
        };
        checkDevice();
        window.addEventListener("resize", checkDevice);
        return () => {
            window.removeEventListener("resize", checkDevice);
        };
    }, []);
    return { isMobile };
}