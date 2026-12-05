import {ProjectSection, ProjectsGrid, ProjectsTitle} from "./Projects.styles.ts";
import {Container} from "../Shared/Container.ts";
import {FlexWrapper} from "../Shared/FlexWrapper.ts";
import {Card} from "../Shared/Card/Card.tsx";
import FilmTheatreImage from "../../assets/images/FilmTheatrePortfolio.webp";
import GoldenMustangImage from "../../assets/images/GoldenMustangStudio.webp";
import WoodlandKreaturesImage from "../../assets/images/WoodlandKreatures.webp";
import {MotionFade as Fade} from "../Shared/MotionFade.tsx";

const projects = [
    {
        image: GoldenMustangImage,
        title: "Golden Mustang Studio",
        highlight: "A tattoo studio site with a curated gallery, live availability, and booking managed through a private dashboard and Telegram.",
        caseStudy: {
            challenge: "Show Grace Darling’s gothic tattoo work and make it easy to request a consultation or a session.",
            work: "Designed the responsive site and zoomable gallery, built the booking API and studio dashboard, and integrated Telegram notifications.",
            result: "Clients can check available times and send a request. The studio manages its schedule and requests in one place."
        },
        description: "A custom full-stack website for Golden Mustang Studio. The responsive gallery shows tattoo work at full size with zoom and keyboard navigation. Clients can see live availability and request a session or consultation. A private dashboard manages the studio’s calendar and requests, with Telegram notifications and appointment reminders.",
        techStack: "React, TypeScript, styled-components, Vite, Node.js, SQLite, Telegram Bot API, Cloudflare Turnstile, Nginx.",
        liveUrl: "https://goldenmustangstudio.com/",
        codeUrl: "https://github.com/Hopenessa/tattoo-studio-fullstack-demo",
        liveLabel: "Live Website",
        codeLabel: "View Demo Code",
        codeNote: "Links to the demo repository."
    },
    {
        image: WoodlandKreaturesImage,
        title: "Woodland Kreatures",
        highlight: "An illustrated woodland portfolio for handmade art dolls, with animated fireflies and a gallery of eight creatures.",
        caseStudy: {
            challenge: "Give Sandy Darling's handmade art dolls a distinctive home and make it easy to browse the collection or get in touch.",
            work: "Designed the illustrated forest and firefly animation, then built a featured desktop gallery, manual browsing on mobile, and a keyboard-friendly photo viewer.",
            result: "Visitors can reveal all eight works, see each photograph uncropped, and find separate paths to the Etsy shop and custom inquiries."
        },
        description: "A custom portfolio for Sandy Darling's handmade art dolls. An illustrated night forest with animated fireflies leads into three featured works on desktop and a manually browsable gallery on mobile. Visitors can reveal all eight works, view uncropped photographs with keyboard controls, shop available pieces on Etsy, or email Sandy about a custom creature.",
        techStack: "React, TypeScript, styled-components, Vite.",
        liveUrl: "https://hopenessa.github.io/Woodland_Kreatures/",
        codeUrl: "https://github.com/Hopenessa/Woodland_Kreatures"
    },
    {
        image: FilmTheatreImage,
        title: "Film & Theatre Portfolio",
        highlight: "A cinematic director and writer portfolio with film showcases and a comfortable, adjustable PDF script reader.",
        caseStudy: {
            challenge: "Present film and theatre work alongside scripts that visitors can read directly on the website.",
            work: "Created the graphite-and-gold design, responsive film showcase, and PDF reader with zoom and reading adjustments.",
            result: "A portfolio combining films and screenplays, with keyboard navigation, screen reader support, and SEO metadata."
        },
        description: "A portfolio for a film and theatre director and writer, designed and built from scratch with a cinematic graphite-and-gold palette. Features a responsive layout, an interactive film showcase, and a PDF script reader with fullscreen viewing, zoom, and reading adjustments. Includes subtle animations, keyboard navigation, screen reader support, and SEO metadata.",
        techStack: "React, TypeScript, styled-components, Vite, PDF.js.",
        liveUrl: "https://hopenessa.github.io/grace_films_portfolio/",
        codeUrl: "https://github.com/Hopenessa/grace_films_portfolio"
    },

];


export default function Projects(): JSX.Element {
    return (
        <ProjectSection id="projects">
            <Container>
                <FlexWrapper $direction="column">
                    <ProjectsTitle>Projects</ProjectsTitle>
                    <ProjectsGrid>
                        {projects.map((project, index) => (
                            <Fade key={project.title} duration={700} triggerOnce>
                                <Card {...project} featured={index === 0} />
                            </Fade>
                        ))}
                    </ProjectsGrid>
                </FlexWrapper>
            </Container>
        </ProjectSection>
    );
}
