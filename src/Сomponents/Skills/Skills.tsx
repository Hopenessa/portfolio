import {
    SkillsSection,
    SkillsRow,
    SkillsTitle, SkillItem, SkillLogo
} from "./Skills.styles.ts";

import {Icon} from "../sprites/Icon.tsx";
import {Container} from "../Shared/Container.ts";
import {FlexWrapper} from "../Shared/FlexWrapper.ts";
import {MotionFade as Fade} from "../Shared/MotionFade.tsx";
import nodeLogo from '../../assets/images/nodedotjs.svg';
import sqliteLogo from '../../assets/images/sqlite.svg';
import telegramLogo from '../../assets/images/telegram.svg';
import viteLogo from '../../assets/images/vite.svg';
import pdfLogo from '../../assets/images/pdfjs.svg';
import webstormLogo from '../../assets/images/webstorm.svg';

const additionalSkills = [
    {label: 'Node.js', image: nodeLogo},
    {label: 'SQLite', image: sqliteLogo},
    {label: 'Telegram Bot API', image: telegramLogo},
    {label: 'Vite', image: viteLogo},
    {label: 'PDF.js', image: pdfLogo},
    {label: 'WebStorm', image: webstormLogo},
];

const icons = [
    { id: "html5Svg", label: "HTML", viewBox: "0 0 20 20" },
    { id: "css3Svg", label: "CSS", viewBox: "0 0 150 150" },
    { id: "javaScriptSvg", label: "JavaScript", viewBox: "0 0 512 512" },
    { id: "reactSvg", label: "React", viewBox: "0 0 150 150" },
    { id: "typeScriptSvg", label: "TypeScript", viewBox: "0 0 150 150" },
    { id: "styledComponentsSvg", label: "styled-components", viewBox: "0 0 150 150" },
    { id: "sassSvg", label: "Sass", viewBox: "0 -4 32 32" },
    { id: "gitSvg", label: "Git", viewBox: "0 0 150 150" },
    { id: "githubSvg", label: "GitHub", viewBox: "0 0 16 16" },
    { id: "bootstrapSvg", label: "Bootstrap", viewBox: "0 0 16 16" },
    { id: "vsCodeSvg", label: "VS Code", viewBox: "0 0 20 20" },
    { id: "figmaSvg", label: "Figma", viewBox: "0 0 32 32" },

];


export default function Skills(): JSX.Element {
    return (
        <SkillsSection id = "skills">
            <Container>
                <FlexWrapper $direction="column">
                    <SkillsTitle>My skills</SkillsTitle>
                    <Fade duration={900} triggerOnce fraction={0.5} style={{width: '100%'}}>
                        <SkillsRow>
                            {icons.map(icon => (
                                <SkillItem key={icon.id}>
                                    <span aria-hidden="true">
                                        <Icon id={icon.id} width={72} height={72} viewBox={icon.viewBox} iconHover="none" iconColor="#FFFFFF7F" />
                                    </span>
                                    <span>{icon.id === 'styledComponentsSvg' ? <>styled-<br />components</> : icon.label}</span>
                                </SkillItem>
                            ))}
                            {additionalSkills.map(skill => (
                                <SkillItem key={skill.label}>
                                    <SkillLogo src={skill.image} alt="" width={72} height={72} />
                                    <span>{skill.label}</span>
                                </SkillItem>
                            ))}
                        </SkillsRow>
                    </Fade>
                </FlexWrapper>
            </Container>
        </SkillsSection>
    );
}
