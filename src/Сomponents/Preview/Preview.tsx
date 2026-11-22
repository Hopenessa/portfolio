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
import { Fade } from "react-awesome-reveal";


export default function Preview(): JSX.Element {
    return (
        <PreviewSection id="home">
            <Frame id="Frame" viewBox="0 0 1894 74" svgColor="#07070f" isLookUp={false} flippedHorizontal={true}
                   Top="-1px" marginTop="70px"/>
            <Container>
                <FlexWrapper $direction="row">
                    <PreviewContainer>
                        <TextSection>
                            <Fade direction={"down"} triggerOnce={true}>
                            <PreviewLabel>
                                <p>WEB DEVELOPER</p>
                                <Typewriter
                                    options={{
                                        cursor: ""
                                    }}

                                    onInit={(typewriter) => {
                                        typewriter.typeString('WEB DEVELOPER').start();

                                    }}
                                />
                            </PreviewLabel>
                            <PreviewName>Hopenessa</PreviewName>
                            <PreviewText>
                                Custom websites for creatives, independent professionals, and small businesses. Original design and responsive development to showcase your work and help clients get in touch.
                            </PreviewText>
                            <PreviewActions>
                                <LinkButton href="#projects" onClick={(event) => {event.preventDefault(); scrollToSection("projects");}}>View projects</LinkButton>
                                <LinkButton href="#contacts" $secondary onClick={(event) => {event.preventDefault(); scrollToSection("contacts");}}>Contact me</LinkButton>
                            </PreviewActions>
                            </Fade>
                        </TextSection>
                        <Fade direction={"down"} triggerOnce={true}>
                        <PreviewImage src={Avatar} alt="profile"/>
                        </Fade>
                    </PreviewContainer>
                </FlexWrapper>
            </Container>


            <Frame id="Frame" viewBox="0 0 1894 74" svgColor="#07070f" isLookUp={true} flippedHorizontal={true}
                   Bottom="-1px"/>
        </PreviewSection>
    );
}
