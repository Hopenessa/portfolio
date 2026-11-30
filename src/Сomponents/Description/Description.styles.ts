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

        background: rgba(0, 0, 0, 0.3);
        
        z-index: 1;
    }
`;

export const ContentWrapper = styled.div`
    width: 100%;
    max-width: 800px;
    margin: 0 auto;
`;

export const DescriptionTitle = styled.h2`
    font-family: Montserrat, sans-serif;
    font-weight: 600;
    font-size: clamp(3rem, 5vw, 4.5rem);
    line-height: 1.1;
    letter-spacing: 0.04em;

    background: linear-gradient(90deg, #ff6200 0%, #ffcc00 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;


    text-align: center;

    margin-bottom: clamp(30px, 3vw, 40px);
`;

export const DescriptionText = styled.p`
    white-space: pre-line;
   
    max-width: 800px;
    font-family: Montserrat, sans-serif;
    font-weight: 400;
    font-size:1.3rem;
    line-height: 1.3;
    letter-spacing: 0.04em;
    color: #ffffff;

    text-align: center;

    @media ${Theme.media.mobile} {
        font-size: 1.1rem;
    }
    
`;
