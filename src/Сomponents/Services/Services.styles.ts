import styled from "styled-components";

export const ServicesSection = styled.section`
    width: 100%;
    background: #07070f;
    --services-rail: clamp(12rem, 22%, 16rem);
    --services-column-gap: clamp(24px, 3.5vw, 60px);
    padding-top: clamp(40px, 5vw, 64px);
    font-family: var(--font-family);
`;

export const ServicesTitle = styled.h3`
    color: #ffffff;
    text-align: center;
    font-size: clamp(1.625rem, 3vw, 2.375rem);
    font-weight: 600;
    line-height: 1.25;
    letter-spacing: 0.04em;
    margin: 0 0 clamp(32px, 4vw, 48px);

    &::after {
        content: "";
        display: block;
        width: 64px;
        height: 3px;
        margin: 14px auto 0;
        border-radius: 2px;
        background: linear-gradient(90deg, #ff6200, #ffcc00);
    }
`;

export const ServiceGroup = styled.section`
    & + & {
        margin-top: clamp(32px, 5vw, 56px);
        padding-top: clamp(24px, 3.5vw, 36px);
    }

    @media (min-width: 721px) {
        & + & {
            padding-top: clamp(10px, 1.25vw, 16px);
        }
    }

    @media (min-width: 960px) {
        display: grid;
        grid-template-columns: var(--services-rail) minmax(0, 1fr);
        column-gap: var(--services-column-gap);
        align-items: start;

        & + & {
            margin-top: clamp(56px, 5.2vw, 76px);
            padding-top: 0;
        }
    }
`;

export const GroupTitle = styled.h4`
    font-family: var(--font-family);
    color: rgba(255, 255, 255, 0.6);
    font-size: clamp(1.625rem, 2.4vw, 2rem);
    font-weight: 600;
    line-height: 1.2;
    margin: 0 0 clamp(20px, 3vw, 28px);

    @media (min-width: 960px) {
        margin-bottom: 0;
        font-size: clamp(1.375rem, 2.05vw, 1.875rem);
        color: rgba(255, 255, 255, 0.76);
    }
`;

export const ServicesGrid = styled.ul`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 36px 40px;
    list-style: none;
    padding: 0;
    margin: 0;

    @media (max-width: 900px) {
        gap: 28px;
    }

    @media (max-width: 720px), (min-width: 960px) {
        grid-template-columns: minmax(0, 1fr);
    }

    @media (min-width: 960px) {
        gap: clamp(16px, 1.8vw, 24px);
    }
`;

export const ServiceItem = styled.li`
    min-width: 0;

    @media (min-width: 960px) {
        display: grid;
        grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.65fr);
        column-gap: clamp(20px, 3vw, 46px);
        align-items: baseline;

        & > h5 {
            margin-bottom: 0;
            text-wrap: balance;
        }
    }
`;

export const ServiceTitle = styled.h5`
    font-size: var(--title-sub);
    font-weight: 600;
    line-height: 1.4;
    letter-spacing: 0.04em;
    color: #ffffff;
    margin-bottom: 12px;
`;

export const ServiceText = styled.p`
    font-family: var(--font-family-text);
    font-size: var(--text-body);
    font-weight: 400;
    line-height: var(--leading-body);
    letter-spacing: 0.02em;
    color: rgba(255, 255, 255, 0.7);
`;

export const ServicesNote = styled(ServiceText)`
    text-align: start;
    font-size: var(--text-base);
    color: rgba(255, 255, 255, 0.65);
    margin: clamp(24px, 3vw, 36px) 0 0;
    max-width: 62ch;

    @media (min-width: 960px) {
        margin-inline-start: calc(var(--services-rail) + var(--services-column-gap));
    }
`;
