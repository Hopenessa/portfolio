import styled from "styled-components";

export const ServicesSection = styled.section`
    width: 100%;
    background: #07070f;
    padding: 16px 0 clamp(48px, 6vw, 80px);
    font-family: Montserrat, sans-serif;
`;

export const ServicesTitle = styled.h2`
    color: #ffffff;
    text-align: center;
    font-size: clamp(1.75rem, 3.5vw, 2.5rem);
    font-weight: 600;
    line-height: 1.25;
    letter-spacing: 0.04em;
    margin: 0 0 clamp(32px, 4vw, 48px);
`;

export const ServicesGrid = styled.ul`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 36px 40px;
    list-style: none;
    padding: 0;
    margin: 0;

    @media (max-width: 900px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 28px;
    }

    @media (max-width: 600px) {
        grid-template-columns: minmax(0, 1fr);
    }
`;

export const ServiceItem = styled.li`
    min-width: 0;
    &::before {
        content: "";
        display: block;
        width: 36px;
        height: 3px;
        margin-bottom: 16px;
        border-radius: 2px;
        background: linear-gradient(90deg, #ff6200, #ffcc00);
    }
`;

export const ServiceTitle = styled.h3`
    font-size: 1.25rem;
    font-weight: 600;
    line-height: 1.4;
    letter-spacing: 0.04em;
    color: #ffffff;
    margin-bottom: 12px;
`;

export const ServiceText = styled.p`
    font-size: 1.1rem;
    font-weight: 400;
    line-height: 1.65;
    letter-spacing: 0.02em;
    color: rgba(255, 255, 255, 0.7);
`;
