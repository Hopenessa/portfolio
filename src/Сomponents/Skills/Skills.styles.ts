import styled from "styled-components";

export const SkillsSection = styled.section`
    width: 100%;
    background: #07070f;
    padding: clamp(24px, 4vw, 52px) 0 clamp(42px, 6vw, 80px);
`;

export const SkillsTitle = styled.h2`
    font-family: var(--font-family);
    font-weight: 600;
    font-size: var(--title-section);
    line-height: 1.2;
    letter-spacing: 0.04em;
    color: #fff;
    text-align: center;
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

export const SkillsRow = styled.div`
    width: 100%;
    border-top: 1px solid #ffffff26;
`;

export const SkillGroup = styled.div`
    display: grid;
    grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr);
    gap: 12px clamp(20px, 5vw, 64px);
    align-items: start;
    padding: 20px 0;
    border-bottom: 1px solid #ffffff26;

    h3 {
        margin: 0 0 7px;
        color: #fff;
        font-size: var(--title-sub);
        line-height: 1.25;
    }

    p {
        margin: 0;
        max-width: 46ch;
        font-family: var(--font-family-text);
        font-size: var(--text-body);
        line-height: var(--leading-body);
        color: #ffffffbd;
    }

    @media (max-width: 680px) {
        grid-template-columns: minmax(0, 1fr);
    }
`;

export const SkillList = styled.ul`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    list-style: none;
    padding: 0;
    margin: 0;
`;

export const SkillItem = styled.li`
    display: inline-flex;
    align-items: center;
    min-width: 0;
    gap: 7px;
    padding: 6px 10px;
    border: 1px solid #ffffff26;
    color: #fff;
    font-family: var(--font-family-text);
    font-size: var(--text-base);
    line-height: 1.35;
    overflow-wrap: anywhere;

    span[aria-hidden] { display: flex; flex: none; }
`;

export const SkillLogo = styled.img`
    display: block;
    width: 18px;
    height: 18px;
    flex: none;
    object-fit: contain;
`;
