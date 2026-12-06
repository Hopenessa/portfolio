

import styled from "styled-components";
import { Theme } from "../../../styles/Theme.ts";

type BurgerButtonProps = {
    $isOpen: boolean;
};

type MobileMenuPopupProps = {
    $isOpen: boolean;
};

export const MobileMenuWrapper = styled.div`
    position: relative;
    z-index: 1001;
    display: none;

    @media ${Theme.media.mobile} {
        display: flex;
        position: fixed;
        top: 10px;
        right: 10px;
    }
`;

export const BurgerButton = styled.button<BurgerButtonProps>`
    width: 60px;
    height: 60px;

    display: flex;
    align-items: center;
    justify-content: center;

    background: #07070f;
    border: none;
    border-radius: 10px;

    cursor: pointer;
    padding: 0;
`;

export const CloseButton = styled.button`
    position: absolute;
    top: 20px;
    right: 20px;

    width: 60px;
    height: 60px;

    display: flex;
    align-items: center;
    justify-content: center;

    background: #07070f;
    border: none;
    border-radius: 10px;

    cursor: pointer;
    padding: 0;
`;

export const MobileMenuPopup = styled.div<MobileMenuPopupProps>`
    position: fixed;
    top: 0;
    right: 0;

    width: min(280px, 100vw);
    height: 100dvh;
    overflow-y: auto;

    background: #07070f;
    box-shadow: -10px 0 30px rgba(0, 0, 0, 0.4);

    transform: ${({ $isOpen }) =>
            $isOpen ? "translateX(0)" : "translateX(100%)"};

    transition: transform 0.3s ease;

    padding: 120px 30px 40px;
`;

export const MobileNav = styled.nav`
    width: 100%;
`;

export const MobileNavList = styled.ul`
    display: flex;
    flex-direction: column;
    gap: 30px;

    list-style: none;
    margin: 0;
    padding: 0;
`;

export const MobileNavItem = styled.button<{ $active?: boolean }>`
    padding: 0;
    border: 0;
    background: transparent;
    line-height: inherit;
    position: relative;
    display: inline-block;
    transform-origin: left center;
    scale: ${({$active}) => $active ? 1.1 : 1};
    transition: scale 0.2s ease;

    &::after {
        content: "";
        position: absolute;
        left: 0;
        bottom: -6px;
        width: 28px;
        height: 3px;
        border-radius: 2px;
        background: linear-gradient(90deg, #ff6200, #ffcc00);
        opacity: ${({$active}) => $active ? 1 : 0};
        pointer-events: none;
        transition: opacity 0.2s ease;
    }
    font-family: var(--font-family);
    font-size: var(--text-base);
    font-weight: 600;
    text-transform: uppercase;

    color: white;
    cursor: pointer;
    
    ${({$active}) => {
        if ($active) {
            return `
      font-weight: 700;
      background: linear-gradient(90deg, #ff6200 0%, #ffcc00 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    `;
        }
        return "";
    }}
`;
