import styled from "styled-components";
import {Theme} from "../../styles/Theme";

export const GoTopButtonWrapper = styled.button`
    position: fixed;
    right: 30px;
    bottom: 30px;

    width: 60px;
    height: 60px;

    display: flex;
    align-items: center;
    justify-content: center;

    border: none;
    border-radius: 50%;

    background: #14141B;

    cursor: pointer;
    z-index: 1000;

    transition: transform 0.2s ease, background 0.2s ease;

    @media ${Theme.media.mobile} {
        display: none;
    }

    &:hover {
        transform: translateY(-2px);
        background: linear-gradient(45deg, #ff6200 50%, #ffcc00 100%)
    }
`;
