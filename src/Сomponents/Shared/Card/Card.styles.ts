import styled, {css} from "styled-components";
import {Theme} from "../../../styles/Theme.ts";

export const CardSection = styled.div<{$featured?: boolean}>`
    scroll-margin-top: 90px;
    min-height: 0;
    height: 100%;

    background: #0D0E1B;
    backdrop-filter: blur(10px);

    display: flex;
    flex-direction: column;

    ${({$featured}) => $featured && css`
        min-height: 0;
        display: grid;
        grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
        align-items: stretch;

        & > a {
            min-width: 0;
            display: flex;
            align-items: center;
            background: #070707;
        }
        & > a img {
            height: auto;
            aspect-ratio: auto;
            object-fit: contain;
        }
        & > div { min-width: 0; }

        @media (min-width: 1101px) {
            & > div {
                padding: 22px 26px;
                justify-content: center;
            }
        }

        @media (max-width: 1100px) {
            grid-template-columns: minmax(0, 1fr);
        }
    `}

    overflow: hidden;

    border-radius: 2px;

    transition: transform 0.3s ease;

    &:hover {
        transform: translateY(-4px);
        transform-origin: center;
    }

    @media (prefers-reduced-motion: reduce) {
        &:hover { transform: none; }
    }

    @media ${Theme.media.mobile} {
        &:hover {
            transform: none;
        }
    }


`;

export const ImageLink = styled.a`
    display: block;
    flex-shrink: 0;
    text-decoration: none;
`;


export const CardImage = styled.img`
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
    object-fit: cover;
`;

export const CardBody = styled.div`
    padding: 20px;

    display: flex;
    flex-direction: column;
    
    flex: 1;
`;

export const CardTitle = styled.h3`
    
    font-family: var(--font-family);
    font-weight: 600;
    font-size: clamp(1.5rem, 2.2vw, 1.8rem);
    line-height: 1.3;
    letter-spacing: 0.04em;

    color: #ffffff;
    
    margin-bottom: 12px;
    
`;

export const CardText = styled.p`
    font-family: var(--font-family-text);
    white-space: pre-line;
    font-weight: 400;
    font-size: 1rem;
    line-height: 1.5;
    letter-spacing: 0.01em;

    color: rgba(255, 255, 255, 0.8);

`;

export const CardRole = styled.p`
    font-family: var(--font-family);
    font-weight: 400;
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.01em;
    line-height: 1.5;
    margin-bottom: 10px;
`;

export const CardHighlight = styled.p`
    font-family: var(--font-family-text);
    font-weight: 400;
    letter-spacing: 0.01em;
    font-size: 1rem;
    line-height: 1.5;
    color: #eeeef5;
    margin-bottom: 8px;
`;

export const ProjectDetails = styled.button`
    font-family: var(--font-family);
    font-weight: 400;
    font-size: var(--text-base);
    letter-spacing: 0.04em;
    line-height: 1.5;
    align-self: flex-start;
    border: 0;
    padding: 8px 0;
    background: linear-gradient(90deg, #ff6200, #ffcc00);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    color: #ff9200;
    cursor: pointer;
    margin-bottom: 8px;
    &:hover { text-decoration: underline; text-decoration-color: #ff9200; text-underline-offset: 5px; }
`;

export const ProjectDialog = styled.dialog`
    width: min(700px, calc(100% - 32px));
    max-height: calc(100dvh - 48px);
    margin: auto;
    padding: clamp(24px, 5vw, 40px);
    border: 1px solid rgba(255, 146, 0, 0.4);
    border-radius: 8px;
    background: #0d0e1b;
    color: #ffffff;
    overflow-y: auto;
    overscroll-behavior: contain;
    box-shadow: 0 20px 80px rgba(0, 0, 0, 0.5);
    &::backdrop { background: rgba(7, 7, 15, 0.85); }
`;

export const DialogHeader = styled.div`
    display: flex;
    align-items: flex-start;
    gap: 20px;
    justify-content: space-between;
    h3 { line-height: 1.3; }
`;

export const DialogClose = styled.button`
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    border: none;
    background: transparent;
    color: #ff9200;
    font-family: var(--font-family);
    font-size: 2rem;
    line-height: 1;
    cursor: pointer;
`;

export const StudyText = styled.p`
    font-family: var(--font-family-text);
    letter-spacing: 0.04em;
    margin-top: 16px;
    font-size: var(--text-base);
    line-height: 1.6;
    color: #c6c6d3;
    strong { display: block; color: #fff; margin-bottom: 4px; }
`;

export const CardLinks = styled.div`
    margin-top: auto;

    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    gap: 8px;
    justify-content: space-between;

    padding-top: 15px;
`;

export const CardLink = styled.a`
    display: flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;

    font-size: var(--text-small);
    background: linear-gradient(90deg, #ff6200, #ffcc00);

    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;

    background-clip: text;
    color: transparent;
    transition: opacity 0.2s ease;


    &:hover,
    &:focus-visible {
        text-decoration: underline;
        text-decoration-color: #ff9200;
        text-decoration-thickness: 2px;
        text-underline-offset: 4px;
    }
`;
