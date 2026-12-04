import {useActiveSection} from "../../Shared/useActiveSection.ts";
import {navigationItems} from "../../Shared/navigation.ts";
import {useEffect, useRef, useState} from "react";
import {
    MobileMenuWrapper,
    BurgerButton,
    CloseButton,
    MobileMenuPopup,
    MobileNav,
    MobileNavList,
    MobileNavItem
} from "./BurgerHeader.styles.ts";

import {Icon} from "../../sprites/Icon.tsx";
import {scrollToSection} from "../../Shared/ScrollToSections.ts";


export default function BurgerHeader(): JSX.Element {
    const [menuIsOpen, setMenuIsOpen] = useState(false);
    const opener = useRef<HTMLButtonElement>(null);
    const closer = useRef<HTMLButtonElement>(null);

    const toggleMenu = () => {
        setMenuIsOpen(!menuIsOpen);
    };

    const closeMenu = () => {
        setMenuIsOpen(false);
        opener.current?.focus({preventScroll: true});
    };

    useEffect(() => {
        if (!menuIsOpen) return;
        closer.current?.focus({preventScroll: true});
        const desktop = window.matchMedia('(min-width: 701px)');
        const onResize = () => { if (desktop.matches) setMenuIsOpen(false); };
        desktop.addEventListener('change', onResize);
        return () => desktop.removeEventListener('change', onResize);
    }, [menuIsOpen]);

    const active = useActiveSection();


    return (
        <MobileMenuWrapper onKeyDown={event => {
            if (event.key === 'Escape' && menuIsOpen) {
                event.preventDefault();
                closeMenu();
            }
        }}>
            <BurgerButton
                $isOpen={menuIsOpen}
                onClick={toggleMenu}
                aria-label="Open navigation"
                aria-expanded={menuIsOpen}
                aria-controls="mobile-navigation"
                ref={opener}
                type="button"
            >
                <Icon
                    id="listSvg"
                    width={40}
                    height={40}
                    viewBox="0 0 16 16"
                    iconColor="white"
                    iconHover="none"
                />
            </BurgerButton>

            {menuIsOpen && <MobileMenuPopup $isOpen id="mobile-navigation">
                <CloseButton ref={closer} type="button" onClick={closeMenu} aria-label="Close navigation">
                    <Icon
                        id="xSvg"
                        width={40}
                        height={40}
                        viewBox="0 0 16 16"
                        iconColor="white"
                        iconHover="none"
                    />
                </CloseButton>

                <MobileNav aria-label="Mobile navigation">
                    <MobileNavList>
                        {navigationItems.map(({id, label}) => (
                            <li key={id}>
                            <MobileNavItem
                                href={`#${id}`}
                                $active={active === id}
                                aria-current={active === id ? "location" : undefined}
                                onClick={(event) => {
                                    event.preventDefault();
                                    if (scrollToSection(id)) {
                                        setMenuIsOpen(false);
                                    } else {
                                        closeMenu();
                                    }
                                }}
                            >
                                {label}
                            </MobileNavItem>
                            </li>
                        ))}
                    </MobileNavList>
                </MobileNav>
            </MobileMenuPopup>}
        </MobileMenuWrapper>
    );
}
