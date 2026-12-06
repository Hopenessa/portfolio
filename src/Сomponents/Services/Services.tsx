import {Container} from "../Shared/Container.ts";
import {
    ServicesSection, ServicesTitle, ServiceGroup, GroupTitle, ServicesGrid,
    ServiceItem, ServiceTitle, ServiceText, ServicesNote,
} from "./Services.styles.ts";

const serviceGroups = [
    {
        id: "services-build",
        title: "Website types",
        services: [
            {
                title: "Portfolios & business websites",
                description: "Portfolios for any profession, small business websites, and launch pages. I can design your site from scratch or build from a design you already have.",
            },
            {
                title: "Small online shops",
                description: "Give customers a place to browse products, add them to a cart, and check out from their phones.",
            },
            {
                title: "Booking & enquiry websites",
                description: "Let clients check availability, request a booking, or send an enquiry. Get a private workspace to manage what comes in.",
            },
        ],
    },
    {
        id: "services-add",
        title: "Optional features",
        services: [
            {
                title: "Interactive features",
                description: "Zoomable galleries, documents visitors can read on the page, and step-by-step forms that make longer requests easier to fill out.",
            },
            {
                title: "Dashboards & integrations",
                description: "Custom admin dashboards and Telegram bots that help your team handle everyday work, like reviewing requests or updating statuses, without opening the dashboard every time.",
            },
            {
                title: "Search setup & technical SEO",
                description: "I set up page titles, descriptions, and a sitemap, then use Google Search Console to check that Google can access the pages you want people to find.",
            },
        ],
    },
];

export default function Services(): JSX.Element {
    return (
        <ServicesSection data-section="services" aria-labelledby="services-title">
            <Container>
                <ServicesTitle tabIndex={-1} data-section-focus id="services-title">What I can build for you</ServicesTitle>
                {serviceGroups.map(group => (
                    <ServiceGroup key={group.id} aria-labelledby={group.id}>
                        <GroupTitle id={group.id}>{group.title}</GroupTitle>
                        <ServicesGrid>
                            {group.services.map(service => (
                                <ServiceItem key={service.title}>
                                    <ServiceTitle>{service.title}</ServiceTitle>
                                    <ServiceText>{service.description}</ServiceText>
                                </ServiceItem>
                            ))}
                        </ServicesGrid>
                    </ServiceGroup>
                ))}
                <ServicesNote>Across every build: layouts that adapt to different screens, clear navigation, and keyboard support.</ServicesNote>
            </Container>
        </ServicesSection>
    );
}
