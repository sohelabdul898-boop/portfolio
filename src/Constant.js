import blog from "./assets/project/Blog.webp";
import bootstrap from "./assets/skillinfo/boo.png"
import college from "./assets/education/college.png";
import css from "./assets/skillinfo/css.webp";
import expressjs from "./assets/skillinfo/expressjs.jpg";
import gitLogo from "./assets/skillinfo/git-logo.png";
import githubLogo from "./assets/skillinfo/github-logo.webp";
import html from "./assets/skillinfo/html.jpg";
import js from "./assets/skillinfo/js.png";
import mongodb from "./assets/skillinfo/mogodb.png";
import netlify from "./assets/skillinfo/netlify.jpg";
import nodejs from "./assets/skillinfo/nodejs-2.png";
import react from "./assets/skillinfo/react logo.png";
import redux from "./assets/skillinfo/Redux.png";
import school from "./assets/education/school.jpg";
import tailwindcss from "./assets/skillinfo/tailwindcss.webp";
import typescript from "./assets/skillinfo/Typescript.webp";
import vercelLogo from "./assets/skillinfo/vercel-logo.webp";
import vscodeLogo from "./assets/skillinfo/vscodelogo.jpg";
import toodo from "./assets/project/toodo.png";
import wheather from "./assets/project/wheatherimg.png";
import colleges from "./assets/education/colleges.jpg"

export const skillinfo = [
    {
        title: 'Frontend',
        skills: [
            { name: "HTML", logo: html },
            { name: "Css", logo: css },
            { name: "Java script", logo: js },
            { name: "React js", logo: react },
            { name: "Tailwind Css", logo: tailwindcss },
            { name: "Redux", logo: redux },
            { name: "Bootstrape", logo: bootstrap },

        ]
    },
    {
        title: "Backend",
        skills: [
            { name: "node js", logo: nodejs },
            { name: "express js", logo: expressjs },
            { name: "mogodb", logo: mongodb },
        ]
    },
    {
        title: "Language",
        skills: [
            { name: "JavaScript", logo: js },
            { name: "TypeScript", logo: typescript }
        ]
    },
    {
        title: "Tools",
        skills: [
            { name: "vs code", logo: vscodeLogo },
            { name: "git", logo: gitLogo },
            { name: "github", logo: githubLogo },
            { name: "netelify", logo: netlify },
            { name: "vercele", logo: vercelLogo },
        ]
    }
];
export const Education = [
    {
        id: 0,
        img: school,
        school: "Saoner Public School",
        date: "April 2021 -  march 2022",
        grade: "84.50%",
        desc: "I completed my class 10 education from Saoner Public School, Saoner District Nagpur, under the SSC board, where I studied Science with Computer",
        degree: "SSC(X) Science and Computer",
    },
    {
        id: 1,
        img: colleges,
        school: "Bhalerao junior Science college",
        date: "june 2022 -  march 2024",
        grade: "66.80%",
        desc: "I completed my class 12 education from Bhalerao junior Science college , under the HSC board, where I studied Physics, Chemistry, and Mathematics (PCM)",
        degree: "HSC(XII) PCMB",
    },
    {
        id: 2,
        img: college,
        school: "Jhulelal Instiute of Technology",
        date: "sept 2024 - june 2028",
        grade: "7.89 cgpa and and Iam 3rd year",
        desc: "I am currently in 3rd year B-tech Computer Science from (JIT) Nagpur.Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Data Structures and Algorithms to diving into Web Development and Database Management Systems, I gained practical insights into the world of software development. My time at  JIT College allowed me to work on projects that applied theoretical concepts to real-world problems ",
        degree: "(B-Tech),Bachelor-technolgy,(Computer Science)"

    }
];
export const project = [
    {
        id: 0,
        title: "Blog App",
        description: "A app that can upload your image also write your description also there is the login and logout features and user friendly",
        img: blog,
        tags: ["Html", "Tailwind css", "js", "React js ", "Appwrite as the backend service", "API", "Redux Toolkit"],
        github: "https://github.com/sohelabdul898-boop/js-project/tree/main/new%20js/project14",
    },
    {
        id: 1,
        title: "Wheather App",
        description: "A App That Can check your current wheather",
        img: wheather,
        tags: ["HTML", "Tailwind", "JavaScript", "ReactJs", "API"],
        github: "",
    },
    {
        id: 2,
        title: "TODO LIST",
        description: "Its is The Basic Application That You Have To Add Dialy Task ",
        img: toodo,
        tags: ["ReactJs", "Js", "Redux Toolkit"],
        github: "https://github.com/sohelabdul898-boop/js-project/tree/main/new%20js/project12/src"
    },
    {
        id: 3,
        title: "AI Resume Builder",
        description: "Lets build your first resume for the job ",
        img: "",
        tags: ["ReactJs", "Js", "Redux Toolkit", "StrapiBackend"],
        github: ""
    }
];
