import { createGlobalStyle } from 'styled-components'
export const GlobalStyle = createGlobalStyle`
    *,
    *::before,
    *::after {
        box-sizing: border-box;
    }

    html {
        font-size: 100%;
    }

    section[data-section] { scroll-margin-top: 90px; }

    .skip-link {
        font: inherit;
        cursor: pointer;
        position: fixed;
        top: 12px;
        left: 12px;
        z-index: 2000;
        padding: 12px 20px;
        background: #07070f;
        color: #ffffff;
        border: 2px solid #ff9200;
        transform: translateY(-200%);
    }
    .skip-link:focus { transform: translateY(0); }
    #main-content:focus { outline: none; }

    @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
            animation: none !important;
            transition: none !important;
            scroll-behavior: auto !important;
        }
        a:hover, button:hover, svg:hover, a:hover svg,
        a:focus-visible svg {
            transform: none !important;
        }
    }

    a:focus-visible, button:focus-visible {
        outline: 2px solid #ff9200;
        outline-offset: 4px;
    }
    

    body {
        margin: 0;
        padding: 0;
        background: #07070f;
        color: #fff;
        font-family: var(--font-family);
        font-size: var(--text-base);
        font-weight: 400;
        line-height: var(--leading-body);
    }

    a {
        text-decoration: none;
        color: inherit;
    }
    
    h1, h2, h3, h4, h5, h6, p, span {
        margin: 0;
        padding: 0;
    }

    button, input, textarea {
        font-family: inherit;
    }

    &::placeholder {
        font-family: var(--font-family);
        font-size: var(--text-base);
        color: rgba(255, 255, 255, 0.5);
    }
`;
