import {
    DescriptionSection,
    DescriptionTitle,
    DescriptionText, ContentWrapper
} from "./Description.styles.ts";
import {Frame} from "../sprites/Frame.tsx";
import {Container} from "../Shared/Container.ts";
import {FlexWrapper} from "../Shared/FlexWrapper.ts";


export default function Description() {
    return (
        <DescriptionSection data-section="about-me">
            <Frame id="Frame" viewBox="0 0 1894 74" svgColor="#07070f" isLookUp={false} flippedHorizontal={true}
                   Top="-1px"/>
            <Container>

                <FlexWrapper $direction="column">
                    <ContentWrapper>
                            <DescriptionTitle tabIndex={-1} data-section-focus>About me</DescriptionTitle>
                            <DescriptionText>
                                Hi, I'm Nadezhda, a frontend developer based in Russia. Design is the part of building a website I look forward to most.
                                {"\n\n"}
                                I love trying a few different layouts, moving things around, and seeing how a change in type or spacing can make the whole page feel different. Sometimes that means adding a detail; sometimes the better idea is to take something out.
                                {"\n\n"}
                                For me, building a site is a creative process. My favorite moment is when a page stops feeling like a collection of sections and starts feeling like it belongs to the person it was made for.
                            </DescriptionText>
                    </ContentWrapper>

                </FlexWrapper>
                <Frame id="Frame" viewBox="0 0 1894 74" svgColor="#07070f" isLookUp={true} flippedHorizontal={false}
                       Bottom="-1px"/>
            </Container>

        </DescriptionSection>
    );
}
