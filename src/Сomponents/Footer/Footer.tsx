import {Container} from "../Shared/Container.ts";
import {FooterSection, FooterContent, FooterIdentity, FooterName, FooterRole, Copyright, PrivacyLink} from "./Footer.styles.ts";

export default function Footer(): JSX.Element {
    return (
        <FooterSection>
            <Container>
                <FooterContent>
                    <FooterIdentity>
                        <FooterName>Hopenessa</FooterName>
                        <FooterRole>Frontend developer</FooterRole>
                    </FooterIdentity>
                    <PrivacyLink href="./privacy.html">Privacy Policy</PrivacyLink>
                    <Copyright>© {new Date().getFullYear()} Hopenessa</Copyright>
                </FooterContent>
            </Container>
        </FooterSection>
    );
}
