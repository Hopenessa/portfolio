import styled from "styled-components";

export const SkillsSection = styled.section`
    width: 100%;
    background: #07070f;

    display: flex;
    
    
`;

export const SkillsTitle = styled.h2`
    font-family: var(--font-family);
    font-weight: 600;
    font-size: var(--title-section);
    line-height: 120%;
    letter-spacing: 0.04em;

    color: #ffffff;

    text-align: center;
    margin: clamp(30px, 4vw, 50px) 0 48px;
    position: relative;

    &::after {
        content: "";
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        bottom: -15px;
        width: 100px;
        height: 4px;
        border-radius: 2px;
        background: linear-gradient(90deg, #ff6200, #ffcc00);
    }
`;

export const SkillsRow = styled.div`
    display: grid;
    width: 100%;
    max-width: 740px;
    margin: 0 auto;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 26px 14px;
    padding: 12px 0 48px;

    @media (max-width: 760px) {
        grid-template-columns: repeat(4, 1fr);
        justify-content: center;
    }

    @media (max-width: 500px) {
        grid-template-columns: repeat(3, 1fr);
        justify-content: center;
    }

    @media (max-width: 350px) {
        grid-template-columns: repeat(2, 1fr);
    }
`;

export const SkillItem = styled.div`
    font-family: var(--font-family);
    font-weight: 400;
    letter-spacing: 0.04em;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    text-align: center;
    font-size: var(--text-base);
    line-height: 1.5;
    color: rgba(255, 255, 255, 0.7);
    overflow-wrap: anywhere;
    svg { max-width: 100%; }
`;

export const SkillLogo = styled.img`
    display: block;
    width: 72px;
    height: 72px;
    max-width: 100%;
    object-fit: contain;
    filter: grayscale(1);
    opacity: 0.5;
`;




