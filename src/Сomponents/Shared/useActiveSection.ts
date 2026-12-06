import {useEffect, useState} from "react";
import {navigationItems} from './navigation.ts';
import {getSection} from './ScrollToSections.ts';

export function useActiveSection() {
    const [active, setActive] = useState('home');

    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            const marker = Math.min(window.innerHeight * 0.3, 180);
            let current = 'home';
            for (const {id} of navigationItems) {
                const section = getSection(id);
                if (section && section.getBoundingClientRect().top <= marker) current = id;
            }
            if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = 'contacts';
            setActive(current);
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        update();
        window.addEventListener('scroll', schedule, {passive: true});
        window.addEventListener('resize', schedule);
        const observer = new ResizeObserver(schedule);
        observer.observe(document.body);
        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };
    }, []);

    return active;
}
