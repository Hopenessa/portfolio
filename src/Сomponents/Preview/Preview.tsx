import Typewriter from 'typewriter-effect';
import {
    PreviewContainer,
    TextSection,
    PreviewLabel,
    PreviewName,
    PreviewText,
    PreviewImage,
    PreviewSection,
    LinkButton,
    PreviewActions,
} from "./Preview.styles.ts";
import Avatar from "../../assets/images/avatar.svg";
import {Frame} from "../sprites/Frame.tsx";
import {FlexWrapper} from "../Shared/FlexWrapper.ts";
import {Container} from "../Shared/Container.ts";
import {scrollToSection} from "../Shared/ScrollToSections.ts";
import {MotionFade as Fade} from "../Shared/MotionFade.tsx";
import {useReducedMotion} from "../Shared/useReducedMotion.ts";


export default function Preview(): JSX.Element {
    const reducedMotion = useReducedMotion();
    return (
        <PreviewSection id="home">
            <Frame id="Frame" viewBox="0 0 1894 74" svgColor="#07070f" isLookUp={false} flippedHorizontal={true}
                   Top="-1px" marginTop="70px"/>
            <Container>
                <FlexWrapper $direction="row">
                    <PreviewContainer>
                        <TextSection>
                            <Fade direction={"down"} triggerOnce={true}>
                            <PreviewLabel aria-label="Web developer">
                                <span aria-hidden="true">
                                {reducedMotion ? 'WEB DEVELOPER' : <Typewriter
                                    options={{
                                        cursor: ""
                                    }}

                                    onInit={(typewriter) => {
                                        typewriter.typeString('WEB DEVELOPER').start();

                                    }}
                                />}
                                </span>
                            </PreviewLabel>
                            <PreviewName>Hopenessa</PreviewName>
                            <PreviewText>
                                I design and build custom websites for creative professionals and small business owners — from distinctive portfolios to business websites with online booking. Thoughtful design, responsive development, and a clear way for clients to get in touch.
                            </PreviewText>
                            <PreviewActions>
                                <LinkButton href="#projects" onClick={(event) => {event.preventDefault(); scrollToSection("projects");}}>View projects</LinkButton>
                                <LinkButton href="#contacts" $secondary onClick={(event) => {event.preventDefault(); scrollToSection("contacts");}}>Contact me</LinkButton>
                            </PreviewActions>
                            </Fade>
                        </TextSection>
                        <Fade direction={"down"} triggerOnce={true}>
                        <PreviewImage src={Avatar} alt="Illustration of Nadezhda, Hopenessa"/>
                        </Fade>
                    </PreviewContainer>
                </FlexWrapper>
            </Container>


            <Frame id="Frame" viewBox="0 0 1894 74" svgColor="#07070f" isLookUp={true} flippedHorizontal={true}
                   Bottom="-1px"/>
        </PreviewSection>
    );
}
