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
        id: "project-golden-mustang",
        image: GoldenMustangImage,
        title: "Golden Mustang Studio",
        highlight: "Clients can request a tattoo session online. The studio can manage appointments from a private dashboard or through Telegram.",
        caseStudy: {
            challenge: "Show Grace Darling’s gothic tattoo work and make it easy to request a consultation or a session.",
            work: "Designed the responsive site and a zoomable, keyboard-friendly gallery. Built the booking API, a private dashboard, and a Telegram bot. Added Studio Updates with photo uploads, drafts, and links inside posts.",
            result: "Clients can request a session or consultation online. The studio manages its schedule in the dashboard and can confirm, reschedule, or cancel appointments in Telegram. The owner can also publish, edit, or hide studio news and promotions without a developer."
        },
        description: "Clients can go from browsing Grace Darling's tattoo work to requesting an appointment on the same site.",
        techStack: "React, TypeScript, styled-components, Vite, Node.js, SQLite, Telegram Bot API, Cloudflare Turnstile, Nginx.",
        liveUrl: "https://goldenmustangstudio.com/",
        codeUrl: "https://github.com/Hopenessa/tattoo-studio-fullstack-demo",
        liveLabel: "Live Website",
        codeLabel: "View Demo Code",
        codeNote: "Links to the demo repository."
    },
    {
        id: "project-woodland-kreatures",
        image: WoodlandKreaturesImage,
        title: "Woodland Kreatures",
        highlight: "A gallery for Sandy Darling’s handmade art dolls, set in an illustrated forest with animated fireflies and a photo viewer for the smallest details.",
        caseStudy: {
            challenge: "Give Sandy Darling's handmade art dolls a distinctive home and make it easy to browse the collection or get in touch.",
            work: "Designed the illustrated forest and firefly animation, then built a featured desktop gallery, manual browsing on mobile, and a keyboard-friendly photo viewer.",
            result: "Visitors can reveal all eight works, see each photograph uncropped, and find separate paths to the Etsy shop and custom inquiries."
        },
        description: "An illustrated field album for Sandy Darling's handmade woodland creatures.",
        techStack: "React, TypeScript, styled-components, Vite.",
        liveUrl: "https://hopenessa.github.io/Woodland_Kreatures/",
        codeUrl: "https://github.com/Hopenessa/Woodland_Kreatures"
    },
    {
        id: "project-film-theatre",
        image: FilmTheatreImage,
        title: "Film & Theatre Portfolio",
        highlight: "Watch Grace Darling’s films and read her screenplays on the same site, with zoom and fullscreen controls for the scripts.",
        caseStudy: {
            challenge: "Present film and theatre work alongside scripts that visitors can read directly on the website.",
            work: "Created the graphite-and-gold design, a responsive film showcase, and a PDF reader with fullscreen, zoom, and reading controls.",
            result: "A portfolio combining films and screenplays, with keyboard navigation, screen reader support, and SEO metadata."
        },
        description: "A portfolio that brings films and screenplays together in one place.",
        techStack: "React, TypeScript, styled-components, Vite, PDF.js.",
        liveUrl: "https://hopenessa.github.io/grace_films_portfolio/",
        codeUrl: "https://github.com/Hopenessa/grace_films_portfolio"
    },

];


export default function Projects(): JSX.Element {
    return (
        <ProjectSection data-section="projects">
            <Container>
                <FlexWrapper $direction="column">
                    <ProjectsTitle tabIndex={-1} data-section-focus>Projects</ProjectsTitle>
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
