import styled from "styled-components";
import {Theme} from "../../styles/Theme.ts";

export const ContactsSection = styled.section`
    width: 100%;
    background: #07070f;
    padding-bottom: 40px;

    display: flex;
    
`;

export const ContactsTitle = styled.h2`
    margin: clamp(40px, 6vh, 60px) 0 clamp(30px, 4vh, 60px) 0;

    font-family: var(--font-family);
    font-weight: 600;
    font-size: var(--title-section);
    line-height: 1.2;
    color: #ffffff;
    text-shadow: 0 0 0.8rem #0a0e39;

    position: relative;

    display: inline-block;

    &::after {
        content: "";
        position: absolute;

        left: 50%;
        transform: translateX(-50%);
        bottom: -10px;

        width: 100px;
        height: 4px;

        border-radius: 2px;

        background: linear-gradient(90deg, #ff6200, #ffcc00);
    }

`;

export const FormWrapper = styled.form`
    width: 100%;
    max-width:700px;
    height: auto;
    display: flex;
    flex-direction:column;
    gap: 25px;
    padding-bottom: 20px;
    align-items: center;

    button:disabled {
        opacity: 0.65;
        cursor: wait;
        transform: none;
    }

    @media ${Theme.media.mobile} {
        input, textarea {
            scroll-margin-top: 112px;
        }
    }

    input:focus-visible, textarea:focus-visible, button:focus-visible {
        outline: 2px solid #ff9200;
        outline-offset: 3px;
    }
    
`;

export const FormGroup = styled.div`
    width: 100%;
`

export const FormLabel = styled.label`
    
    display: flex;
    align-items: center;

    font-family: var(--font-family);
    font-size: clamp(0.8rem, 2vw, 1rem);
    color: #ffffff;
    text-transform: uppercase;
    font-weight: 600;
    text-shadow: 0 0 0.5rem #0a0e39;
    line-height: clamp(2.4rem, 2vw, 3rem);
`;


export const Input = styled.input`

    height: 40px;
    width: 100%;

    border: 1px solid #777795;
    border-radius: 8px;

    padding: 0 0.5rem;

    background: #0D0E1B;

    color: white;
    outline: none;

    font-family: var(--font-family);
    font-size: clamp(1rem, 2vw, 1.2rem);

`;

export const Textarea = styled.textarea`
    min-height: clamp(150px, 25vh, 160px);
    width: 100%;

    border: 1px solid #777795;
    border-radius: 8px;

    padding: 0.5rem;

    background: #0D0E1B;
    color: white;
    resize: vertical;
    outline: none;

    font-family: var(--font-family);
    font-size: clamp(1rem, 2vw, 1.2rem);
`;

export const ContactsLinks = styled.ul`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 28px;
    padding: 0;
    margin: 0 0 32px;
    list-style: none;
`;

export const ContactsItem = styled.li`
    display: flex;
`;

export const ContactsLink = styled.a`
    display: flex;
    gap: 10px;
    min-height: 52px;
    padding: 6px 0;
    font-family: var(--font-family);
    font-size: var(--text-base);
    letter-spacing: 0.04em;
    color: rgba(255, 255, 255, 0.7);
    align-items: center;
    justify-content: center;

    text-decoration: none;
    transition: color 0.2s ease;
    svg { transition: color 0.2s ease, transform 0.3s ease; flex-shrink: 0; }
    &:hover, &:focus-visible {
        color: #ff9200;
        svg { color: #ff9200; transform: scale(1.08); }
    }

    &:focus-visible {
        outline: 2px solid #ff9200;
        outline-offset: 5px;
    }
`;

export const ContactsIntro = styled.p`
    font-family: var(--font-family-text);
    max-width: 700px;
    font-size: var(--text-body);
    margin-bottom: 30px;
    text-align: center;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.7);
`;

export const FormStatus = styled.p<{$isError: boolean}>`
    font-family: var(--font-family-text);
    width: 100%;
    text-align: center;
    line-height: 1.5;
    color: ${({$isError}) => $isError ? '#ffb4ab' : '#b5e8c3'};

    &:empty {
        display: none;
    }
`;

export const PrivacyNotice = styled.p`
    font-family: var(--font-family-text);
    font-size: 0.9rem;
    line-height: 1.6;
    text-align: center;
    color: #bfbfcc;
    a { color: #ffbf69; text-decoration: underline; text-underline-offset: 3px; }
`;

