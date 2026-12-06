import styled from "styled-components";

export const ServicesSection = styled.section`
    width: 100%;
    background: #07070f;
    padding: 16px 0 clamp(48px, 6vw, 80px);
    font-family: var(--font-family);
`;

export const ServicesTitle = styled.h2`
    color: #ffffff;
    text-align: center;
    font-size: var(--title-section);
    font-weight: 600;
    line-height: 1.25;
    letter-spacing: 0.04em;
    margin: 0 0 clamp(32px, 4vw, 48px);

    &::after {
        content: "";
        display: block;
        width: 100px;
        height: 4px;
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
`;

export const GroupTitle = styled.h3`
    font-family: var(--font-family);
    color: rgba(255, 255, 255, 0.6);
    font-size: clamp(1.625rem, 2.4vw, 2rem);
    font-weight: 600;
    line-height: 1.2;
    margin: 0 0 clamp(20px, 3vw, 28px);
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

    @media (max-width: 720px) {
        grid-template-columns: minmax(0, 1fr);
    }
`;

export const ServiceItem = styled.li`
    min-width: 0;
`;

export const ServiceTitle = styled.h4`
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
    text-align: center;
    margin: clamp(32px, 5vw, 56px) 0 0;
    padding-top: clamp(20px, 3vw, 28px);
`;
