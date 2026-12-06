import styled from "styled-components";
import {Theme} from "../../../styles/Theme";

export const HeaderWrapper = styled.header`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;

    width: 100%;
    height: 70px;

    background: #07070f;
    box-shadow: 0 0 50px 10px #07070f;
    z-index: 1000;

    display: flex;

    @media ${Theme.media.mobile} {
        background: #07070f;
        box-shadow: none;
        z-index: 1;
        position: relative;
    }
`;

export const LogoWrapper = styled.div`
    position: absolute;
    left: 30px;
    top: 50%;
    transform: translateY(-50%);

    display: flex;
    align-items: center;
    justify-content: center;
    
`;

export const HeaderNav = styled.nav`
    width: 100%;
    @media ${Theme.media.mobile} {
        display: none;
    }
`;

export const HeaderNavList = styled.ul`
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;

    gap: clamp(30px, 5vw, 60px);
    list-style: none;
`;

export const HeaderNavItem = styled.button<{ $active?: boolean }>`
    padding: 0;
    border: 0;
    background: transparent;
    line-height: inherit;
    position: relative;
    font-weight: 600;
    font-size: 0.9375rem;
    cursor: pointer;
    text-transform: uppercase;
    font-family: var(--font-family);

    color: #ff9200;

    display: block;

    scale: ${({$active}) => $active ? 1.1 : 1};
    transition: color 0.2s ease, scale 0.2s ease;

    &::after {
        content: "";
        position: absolute;
        left: 50%;
        bottom: -6px;
        width: 28px;
        height: 3px;
        border-radius: 2px;
        background: linear-gradient(90deg, #ff6200, #ffcc00);
        transform: translateX(-50%);
        opacity: ${({$active}) => $active ? 1 : 0};
        pointer-events: none;
        transition: opacity 0.2s ease;
    }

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
    &:hover {
        color: #ffcc00;

    }
`;
