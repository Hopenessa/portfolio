import styled from "styled-components";
import backgroundImg from "../../assets/images/backgroundPreview.svg";
import {Theme} from "../../styles/Theme.ts";

export const PreviewSection = styled.section`
    width: 100%;
    min-height: 100vh;

    position: relative;

    background-image: url(${backgroundImg});
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;

    display: flex;
    justify-content: center;
    align-items: center;
    & > * {
        z-index: 2;
    }

    &::after {
        content: "";
        position: absolute;
        inset: 0;

        background:
            radial-gradient(ellipse at 28% 50%, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.58) 28%, rgba(0, 0, 0, 0) 70%),
            rgba(0, 0, 0, 0.15);
        pointer-events: none;

        z-index: 1;
    }

    @media (max-width: 768px) {
        &::after {
            background:
                radial-gradient(ellipse at 50% 80%, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0.6) 32%, rgba(0, 0, 0, 0) 78%),
                rgba(0, 0, 0, 0.15);
        }
    }
`;


export const PreviewContainer = styled.div`
    width: 100%;

    display: flex;
    justify-content: space-between;
    align-items: center;

    gap: 40px;

    
    
    @media (max-width: 768px) {
        flex-direction: column-reverse;
        justify-content: center;
        gap: 0;
        padding: 20px 0;
    }
`;

export const TextSection = styled.div`
    display: flex;
    flex-direction: column;
    gap: 25px;

    width: 100%;
    min-width: 0;

    flex: 1 1 300px;

    @media (max-width: 768px) {
        align-items: center;
    }
`;

export const PreviewLabel = styled.h1`
    font-family: Tinos, "Times New Roman", serif;
    font-weight: 400;
    font-size: clamp(1.3rem, 2vw, 3.5rem);
    color: #ffffff;
    line-height: 100%;
`;

export const PreviewName = styled.span`
    font-family: var(--font-family);
    font-weight: 600;
    font-size: clamp(2.5rem, 5vw, 4.5rem);
    line-height: 100%;

    background: linear-gradient(90deg, #ff6200 0%, #ffcc00 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
`;

export const PreviewText = styled.p`
    font-family: var(--font-family-text);
    font-weight: 600;
    font-size: var(--text-lead);
    line-height: var(--leading-body);
    letter-spacing: 0.01em;
    color: #ffffff;
    [data-preview-copy="mobile"] { display: none; }

    @media ${Theme.media.mobile} {
        font-size: var(--text-body);

        [data-preview-copy="wide"] { display: none; }
        [data-preview-copy="mobile"] { display: inline; }
    }
`;

export const PreviewImage = styled.img`
    max-width: 100%;
    width: clamp(400px, 30vw, 500px);
    height: auto;
    object-fit: cover;

    @media (max-width: 700px) {
        width: clamp(275px, 30vw, 400px);
    }
`;

export const PreviewActions = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin-top: 24px;
`;

export const PreviewButton = styled.button<{$secondary?: boolean}>`
    border: 0;
    line-height: inherit;
    text-transform: uppercase;
    font-family: var(--font-family-action);

    width: fit-content;
    height: 45px;

    text-decoration: none;

    color: #07070f;
    font-size: var(--text-base);
    font-weight: 700;

    background: linear-gradient(90deg, #ff6200 0%, #ffcc00 100%);

    display: flex;
    align-items: center;
    justify-content: center;

    border-radius: 8px;

    cursor: pointer;
    
    padding: 0 20px;

    box-shadow: 0 0 0 rgba(0, 0, 0, 0);
    transition: transform 0.2s ease, color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;

    ${({$secondary}) => $secondary && `
        background: transparent;
        color: #f2f2f5;
        border: 2px solid #f2f2f5;
        &:hover {
            color: #ff9200;
            border-color: #ff9200;
        }
    `}

    &:hover {
        transform: translateY(-2px);
        background: ${({$secondary}) => $secondary ? '#07070f' : 'linear-gradient(90deg, #ffcc00 0%, #ff6200 100%)'};
    }
`;


