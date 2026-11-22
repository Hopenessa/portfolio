import {Container} from "../Shared/Container.ts";
import {ServicesSection, ServicesTitle, ServicesGrid, ServiceItem, ServiceTitle, ServiceText} from "./Services.styles.ts";

const services = [
    {
        title: "Responsive websites",
        description: "Websites that look good and work smoothly on phones, tablets, and desktops.",
    },
    {
        title: "Custom web design",
        description: "Original designs built around your work, personality, and business.",
    },
    {
        title: "Interactive experiences",
        description: "Galleries, image viewers, and document readers that help visitors explore your content.",
    },
    {
        title: "Booking & integrations",
        description: "Online booking, appointment management, and Telegram notifications.",
    },
    {
        title: "Accessible interfaces",
        description: "Clear navigation, keyboard support, and screen reader considerations.",
    },
    {
        title: "SEO essentials",
        description: "Page titles, descriptions, and structured content to help search engines understand your website.",
    },
];

export default function Services(): JSX.Element {
    return (
        <ServicesSection aria-labelledby="services-title">
            <Container>
                <ServicesTitle id="services-title">What I can build for you</ServicesTitle>
                <ServicesGrid>
                    {services.map(service => (
                        <ServiceItem key={service.title}>
                            <ServiceTitle>{service.title}</ServiceTitle>
                            <ServiceText>{service.description}</ServiceText>
                        </ServiceItem>
                    ))}
                </ServicesGrid>
            </Container>
        </ServicesSection>
    );
}
