import { useEffect, useState } from "react";
import {
    GoTopButtonWrapper
} from "./GoTopButton.styles.ts";

import { Icon } from "../sprites/Icon.tsx";

export default function GoTopButton(): JSX.Element {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, {passive: true});

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? "instant" : "smooth"
        });
    };

    if (!isVisible) return <></>;

    return (
        <GoTopButtonWrapper type="button" onClick={scrollToTop} aria-label="Back to top">
            <Icon
                id="arrowUpSvg"
                width={28}
                height={28}
                viewBox="0 0 16 16"
                iconColor="#ffffff"
                iconHover="none"
            />
        </GoTopButtonWrapper>
    );
}
