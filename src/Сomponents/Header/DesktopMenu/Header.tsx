import {useActiveSection} from "../../Shared/useActiveSection.ts";

import {
    HeaderNav,
    HeaderWrapper,
    HeaderNavItem,
    HeaderNavList,
    LogoWrapper
} from "./Header.styles.ts";
import {Container} from "../../Shared/Container.ts";
import {FlexWrapper} from "../../Shared/FlexWrapper.ts";
import {scrollToSection} from "../../Shared/ScrollToSections.ts";
import logo from "../../../assets/images/logo.svg"


const items = ["HOME", "PROJECTS", "SKILLS", "ABOUT ME", "CONTACTS"];

export default function Header(): JSX.Element {
    const active = useActiveSection();

    return (
        <HeaderWrapper>
            <Container>
                <FlexWrapper $direction="row">
                    <LogoWrapper>
                        <img src={logo} alt="logo" width={50} height={50}/>
                    </LogoWrapper>
                    <HeaderNav>
                    <HeaderNavList>
                            {items.map((item) => (
                                <li key={item}>
                                    <HeaderNavItem
                                        $active={active === item}
                                        aria-current={active === item ? "location" : undefined}
                                        onClick={() => scrollToSection(item.toLowerCase())}
                                    >
                                        {item === "CONTACTS" ? "CONTACT" : item}
                                    </HeaderNavItem>
                                </li>
                            ))}
                        </HeaderNavList>
                    </HeaderNav>
                </FlexWrapper>
            </Container>
        </HeaderWrapper>
    );
}
