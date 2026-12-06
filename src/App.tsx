import Preview from "./Сomponents/Preview/Preview.tsx";
import Header from "./Сomponents/Header/DesktopMenu/Header.tsx";
import Description from "./Сomponents/Description/Description.tsx";
import Skills from "./Сomponents/Skills/Skills.tsx";
import Services from "./Сomponents/Services/Services.tsx";
import {GlobalStyle} from "./styles/GlobalStyles.ts";
import Footer from "./Сomponents/Footer/Footer.tsx";
import Contacts from "./Сomponents/Contacts/Contacts.tsx";
import Projects from "./Сomponents/Projects/Projects.tsx";
import BurgerHeader from "./Сomponents/Header/MobileMenu/BurgerHeader.tsx";
import GoTopButton from "./Сomponents/GoTopButton/GoTopButton.tsx";

function App() {
    return (
        <div className="App">
            <GlobalStyle />
            <button className="skip-link" type="button" onClick={() => {
                const main = document.getElementById("main-content");
                main?.focus({preventScroll: true});
                main?.scrollIntoView({behavior: "instant", block: "start"});
            }}>Skip to main content</button>
            <Header/>
            <BurgerHeader/>
            <main id="main-content" tabIndex={-1}>
            <Preview/>
            <Projects/>
            <Services/>
            <Skills/>
            <Description/>
            <Contacts/>
            </main>
            <Footer/>
            <GoTopButton/>
        </div>
    )
}

export default App




