import styled from "styled-components";
import Image from "../../assets/images/backgroundContacts.svg";
import {Theme} from "../../styles/Theme";

export const DescriptionSection = styled.section`
    width: 100%;
    min-height: 90vh;
    padding: clamp(70px, 8vw, 120px) 0;

    display: flex;
    flex-direction: column;
    justify-content: center;
    
    background: url(${Image});
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    position: relative;
    & > * {
        z-index: 2;
    }

    &::after {
        content: "";
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.46);
        pointer-events: none;
        z-index: 1;
    }

`;

export const ContentWrapper = styled.div`
    width: 100%;
    max-width: 800px;
    margin: 0 auto;
`;

export const DescriptionTitle = styled.h2`
    width: fit-content;
    max-width: 100%;
    margin: 0 auto clamp(30px, 3vw, 40px);
    font-family: var(--font-family);
    font-weight: 600;
    font-size: clamp(2.25rem, 4.8vw, 4rem);
    line-height: 1.2;
    letter-spacing: 0.04em;

    background: linear-gradient(90deg, #ff6200 0%, #ffcc00 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;


    text-align: center;

`;

export const DescriptionText = styled.p`
    font-family: var(--font-family-text);
    white-space: pre-line;
   
    max-width: 800px;
    font-weight: 600;
    font-size: var(--text-lead);
    line-height: var(--leading-body);
    letter-spacing: 0.01em;
    color: #ffffff;
    -webkit-text-stroke: 0.6px rgba(7, 7, 15, 0.85);
    paint-order: stroke fill;

    text-align: center;

    @media ${Theme.media.mobile} {
        font-size: var(--text-body);
    }
    
`;
