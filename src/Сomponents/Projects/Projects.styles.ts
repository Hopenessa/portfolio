import styled from "styled-components";

export const ProjectSection = styled.section`
    width: 100%;
    background: #07070f;

    display: flex;
    scroll-margin-top: 70px;
`;


export const ProjectsTitle = styled.h2`
    text-align: center;
    margin: clamp(30px, 4vw, 50px) 0;
    font-family: var(--font-family);
    font-weight: 600;
    letter-spacing: 0.04em;
    font-size: var(--title-section);
    line-height: 1.2;

    color: #ffffff;
    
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

export const ProjectsGrid = styled.div`
    display: grid;
    width: 100%;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    justify-content: center;
    gap: 30px;
    margin-bottom: 20px;

    & > :first-child {
        grid-column: 1 / -1;
    }

    @media (max-width: 1000px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media (max-width: 680px) {
        grid-template-columns: minmax(0, 450px);
    }
    
`;
