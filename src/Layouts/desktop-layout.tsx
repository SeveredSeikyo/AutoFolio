import { AboutMe } from "./about-me";
import { ContactSection } from "./contact";
import { HomeSection } from "./home-section";
import { ProjectSection } from "./projects";
import { SkillSection } from "./skills";

export function DesktopLayout(){
    return(
        <>
            <HomeSection/>
            <AboutMe/>
            <ProjectSection/>
            <SkillSection/>
            <ContactSection/>
        </>
    )
}