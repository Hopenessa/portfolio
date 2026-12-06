import Typewriter from 'typewriter-effect';
import {
    PreviewContainer,
    TextSection,
    PreviewLabel,
    PreviewName,
    PreviewText,
    PreviewImage,
    PreviewSection,
    PreviewButton,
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
        <PreviewSection data-section="home">
            <Frame id="Frame" viewBox="0 0 1894 74" svgColor="#07070f" isLookUp={false} flippedHorizontal={true}
                   Top="-1px" marginTop="70px"/>
            <Container>
                <FlexWrapper $direction="row">
                    <PreviewContainer>
                        <TextSection>
                            <Fade direction={"down"} triggerOnce={true}>
                            <PreviewLabel aria-label="Web developer" tabIndex={-1} data-section-focus>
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
                                <span data-preview-copy="wide">I design and build custom websites for creative professionals and small business owners — from distinctive portfolios to business websites with online booking. Thoughtful design, responsive development, and a clear way for clients to get in touch.</span>
                                <span data-preview-copy="mobile">I design and build custom websites for independent professionals and small businesses. I make portfolios, small online shops, and websites that make booking easy.</span>
                            </PreviewText>
                            <PreviewActions>
                                <PreviewButton type="button" onClick={() => scrollToSection("projects")}>View projects</PreviewButton>
                                <PreviewButton type="button" $secondary onClick={() => scrollToSection("contacts")}>Contact me</PreviewButton>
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
