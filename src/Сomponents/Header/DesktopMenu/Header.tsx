import {useActiveSection} from "../../Shared/useActiveSection.ts";
import {navigationItems} from "../../Shared/navigation.ts";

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



export default function Header(): JSX.Element {
    const active = useActiveSection();

    return (
        <HeaderWrapper>
            <Container>
                <FlexWrapper $direction="row">
                    <LogoWrapper>
                        <img src={logo} alt="Hopenessa" width={50} height={50}/>
                    </LogoWrapper>
                    <HeaderNav>
                    <HeaderNavList>
                            {navigationItems.map(({id, label}) => (
                                <li key={id}>
                                    <HeaderNavItem
                                        href={`#${id}`}
                                        $active={active === id}
                                        aria-current={active === id ? "location" : undefined}
                                        onClick={event => {event.preventDefault(); scrollToSection(id);}}
                                    >
                                        {label}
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
