'use client'


export function SkillSection(){

    const skills=[
        "HTML",
        "CSS3",
        "JS",
        "React",
        "NodeJs",
        "Git",
        "TypeScript",
        "MongoDB",
        "Next"
    ]

    return(
        <section id="#skills">
            <h1>Skills</h1>
            <ul>
                {skills.map(item => <li key={item}>{item}</li>)}
            </ul>
        </section>
    )
}