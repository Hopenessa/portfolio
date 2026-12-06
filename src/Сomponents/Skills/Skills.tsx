import Services from "../Services/Services.tsx";
import {
    SkillsSection,
    SkillsRow,
    SkillsTitle, SkillGroup, SkillList, SkillItem, SkillLogo
} from "./Skills.styles.ts";

import {Icon} from "../sprites/Icon.tsx";
import {Container} from "../Shared/Container.ts";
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

const groups = [
    {
        title: "Front-end development",
        description: "I build reusable sections that work across screen sizes, with keyboard navigation in mind.",
        tools: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "styled-components", "Sass", "Bootstrap"],
    },
    {
        title: "Features & integrations",
        description: "I build booking systems and in-page PDF readers, and connect Telegram bots to websites so teams can handle routine admin tasks from chat.",
        tools: ["Node.js", "SQLite", "Telegram Bot API", "PDF.js"],
    },
    {
        title: "Design & development workflow",
        description: "I can work from a Figma design and keep changes organized so the site is easier to update later.",
        tools: ["Figma", "Git", "GitHub", "Vite", "VS Code", "WebStorm"],
    },
];

export default function Skills(): JSX.Element {
    return (
        <SkillsSection data-section="skills" aria-labelledby="skills-title">
            <Container>
                <SkillsTitle tabIndex={-1} data-section-focus id="skills-title">My skills</SkillsTitle>
                <SkillsRow>
                    {groups.map(group => (
                        <SkillGroup key={group.title}>
                            <div>
                                <h3>{group.title}</h3>
                                <p>{group.description}</p>
                            </div>
                            <SkillList>
                                {group.tools.map(label => {
                                    const icon = icons.find(item => item.label === label);
                                    const skill = additionalSkills.find(item => item.label === label);
                                    return (
                                        <SkillItem key={label}>
                                            {icon && <span aria-hidden="true"><Icon id={icon.id} width={18} height={18} viewBox={icon.viewBox} iconHover="none" iconColor="#FFFFFF" /></span>}
                                            {skill && <SkillLogo src={skill.image} alt="" width={18} height={18} />}
                                            {label}
                                        </SkillItem>
                                    );
                                })}
                            </SkillList>
                        </SkillGroup>
                    ))}
                </SkillsRow>
            </Container>
            <Services/>
        </SkillsSection>
    );
}
