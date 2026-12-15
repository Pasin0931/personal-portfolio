// All portfolio content lives here, so pages and the home counters stay in sync.

export type Medal = "gold" | "silver" | "bronze"

export const MEDAL_COLORS: Record<Medal, string> = {
    gold: "#EAB308",
    silver: "#A3A3A3",
    bronze: "#C2763A",
}

export type Award = {
    id: string
    project_name: string
    awa: string
    medal: Medal
    competition: string
    level: string
    location: string
    date: string
    content: string
    pics: string[]
}

export type Project = {
    id: string
    title: string
    image: string
    github: string
    live?: string
}

export const awards: Award[] = [
    {
        id: "1",
        project_name: "Smart Medicine Box (ITEX Version)",
        awa: "Gold Medal",
        medal: "gold",
        competition: "ITEX 2024 - 35th International Invention, Innovation & Technology Exhibition (WYIE)",
        level: "International",
        location: "Kuala Lumpur Convention Centre, Malaysia",
        date: "May 16-17, 2024",
        content: "Received the Gold Award at ITEX 2024 in the World Young Inventors Exhibition (WYIE) for the Smart Medicine Box project.",
        pics: ["/ite_x/1.jpg", "/ite_x/2.jpg", "/ite_x/3.png"],
    },
    {
        id: "2",
        project_name: "Smart Medicine Box (I-NEW GEN Version)",
        awa: "Silver Medal",
        medal: "silver",
        competition: "Thailand New Gen Inventors Award 2024 (I-NEW GEN)",
        level: "National",
        location: "BITEC Bangna, Thailand",
        date: "February 2-6, 2024",
        content: "Received the Silver Award at Thailand New Gen Inventors Award 2024 for the Smart Medicine Box project.",
        pics: ["/inew/1.jpg", "/inew/2.jpg", "/inew/3.png"],
    },
    {
        id: "3",
        project_name: "Semi-Automatic Confection Depositor (WRG version)",
        awa: "Gold Medal",
        medal: "gold",
        competition: "WRG Thailand Championship 2024",
        level: "National",
        location: "The Hub - Zeer Rangsit",
        date: "August 3-4, 2024",
        content: "Developed a semi-automatic confection depositor and received the Gold Award in the Innovative Robot category.",
        pics: ["/wrg/1.png", "/wrg/2.jpg", "/wrg/3.png"],
    },
    {
        id: "4",
        project_name: "Semi-Automatic Confection Depositor with Moisture Removal System (I-NEW GEN version)",
        awa: "1st place Trophy, and Gold Medal",
        medal: "gold",
        competition: "Thailand New Gen Inventors Award 2025 (I-NEW GEN)",
        level: "National",
        location: "BITEC Bangna, Thailand",
        date: "February 2-6, 2025",
        content: "An upgraded version of the previous project featuring an integrated moisture removal system to improve the quality and consistency of the confection production process.",
        pics: ["/voc/1.jpg", "/voc/2.jpg", "/voc/3.jpg"],
    },
    {
        id: "5",
        project_name: "หุ่นยนตร์ระดับกลาง สพฐ.",
        awa: "Gold Award (1st Runner-up)",
        medal: "gold",
        competition: "Student Arts and Crafts Competition No.71",
        level: "District",
        location: "Suankularb Wittayalai Rangsit School",
        date: "November 21-22, 2023",
        content: "Designed and programmed an autonomous robot for a randomized challenge, achieving 1st Runner-up.",
        pics: ["/class-r/1.jpg", "/class-r/2.jpg", "/class-r/3.png"],
    },
    {
        id: "6",
        project_name: "Object Sorting Robot",
        awa: "Bronze Medal (2nd Runner-up)",
        medal: "bronze",
        competition: "INNODEX Robotics Competition Thailand 2024",
        level: "National",
        location: "Thai-Nichi Institute of Technology",
        date: "August 30 - September 1, 2024",
        content: "Developed a ROS-based robot capable of separating three types of objects, earning the Bronze Award.",
        pics: ["/sorting/1.jpg", "/sorting/2.jpg", "/sorting/3.png"],
    },
    {
        id: "7",
        project_name: "Smart Medicine Box (MRC Version)",
        awa: "Award Plaque (2nd Runner-up)",
        medal: "bronze",
        competition: "Maker Robotics Charity (MRC) 2024",
        level: "National",
        location: "The Hub - Zeer Rangsit",
        date: "November 29 - December 1, 2024",
        content: "Presented the latest version of the Smart Medicine Box with enhanced functionality and received 2nd Runner-up.",
        pics: ["/mrc/a.png", "/mrc/b.jpg", "/mrc/c.png"],
    },
    {
        id: "8",
        project_name: "AGV maze robot",
        awa: "2nd Runner-up Trophy",
        medal: "bronze",
        competition: "Thailand Robot & Coding Challenge 2025",
        level: "National",
        location: "Kasetsart University",
        date: "May 11, 2025",
        content: "Assemble the robot given by the contest, then program the robot to solve the random maze pattern.",
        pics: ["/agv/1.jpg", "/agv/2.jpg", "/agv/3.jpg"],
    },
]

export const certificates = [
    {
        id: "1",
        src: "/certi/1.png",
        caption: 'Participate and Receive Gold Medal in "World Young Inventors Exhibition"',
    },
    {
        id: "2",
        src: "/certi/2.png",
        caption: 'Receive Certificate of Merit in "World Young Inventors Exhibition"',
    },
    {
        id: "3",
        src: "/certi/3.png",
        caption: "Received certificate by Citizen Innovation from Singapore.",
    },
    {
        id: "4",
        src: "/certi/4.png",
        caption: 'Participate and receive silver medal in "I-New Gen Award 2024"',
    },
    {
        id: "5",
        src: "/certi/5.png",
        caption: 'Participate and Receive Gold Medal in "WRG Thailand Championship 2024" in Innovative Robot',
    },
    {
        id: "6",
        src: "/certi/6.png",
        caption: 'Participate and Receive Gold award 1st Runner-up in "Student Arts and Crafts 2023" in Intermediate robot',
    },
    {
        id: "7",
        src: "/certi/7.png",
        caption: 'Participate and Receive Gold award 2nd Runner-up in "Maker Robotics Charity (MRC) 2024" in "Innovation Charity"',
    },
    {
        id: "8",
        src: "/certi/8.png",
        caption: 'Receive Certificate Of Accomplishment "Thymio R2T2 Mission to Mars (ASIA)"',
    },
    {
        id: "9",
        src: "/certi/9.png",
        caption: 'Receive Certificate Of Achievement "WRG Thailand Championship 2022"',
    },
    {
        id: "10",
        src: "/certi/10.png",
        caption: 'Participate in "Arduino Education Day Thailand 2023"',
    },
    {
        id: "11",
        src: "/certi/11.png",
        caption: 'Participate in "WRG Championship 2024" (International Round)',
    },
    {
        id: "12",
        src: "/certi/12.png",
        caption: 'Participate in "Arduino Education Day Thailand 2024" in "Beginner RMRC"',
    },
]

export const hardware_projects: Project[] = [
    {
        id: "1",
        title: "Rescue Robot",
        image: "/pojeks/rescue.jpg",
        github: "https://github.com/Pasin0931/ROS-Joystick-control",
    },
    {
        id: "2",
        title: "@home Robot",
        image: "/pojeks/athome.jpg",
        github: "https://github.com/Pasin0931/ROS-Joystick-control",
    },
    {
        id: "3",
        title: "หุ่นยนตร์ระดับกลาง สพฐ.",
        image: "/pojeks/midum.jpg",
        github: "https://github.com/Pasin0931/robot-code",
    },
    {
        id: "4",
        title: "Line Following robot",
        image: "/pojeks/line.jpg",
        github: "https://github.com/Pasin0931/robot-code",
    },
    {
        id: "5",
        title: "Semi Automatic Confectionary Depositor with Moisture Removal System",
        image: "/pojeks/smb.png",
        github: "https://github.com/Pasin0931/Semi-Automatic-Confectionary-Depositor-System",
    },
    {
        id: "6",
        title: "Smart Medicine Box",
        image: "/pojeks/med.jpg",
        github: "https://github.com/Pasin0931/Smart-Medicine-Box-ITEX",
    },
    {
        id: "7",
        title: "Sorting Robot",
        image: "/pojeks/sorting.jpg",
        github: "https://github.com/Combine1234/Sorting-Robot",
    },
]

export const software_projects: Project[] = [
    {
        id: "1",
        title: "Vetscanner",
        image: "/pojeks_sw/vetsc.png",
        github: "https://github.com/Pasin0931/vetscanner",
    },
    {
        id: "2",
        title: "ECO Reward",
        image: "/pojeks_sw/eco.png",
        github: "https://github.com/Pasin0931/EEC-Hackathon-Demo",
    },
    {
        id: "3",
        title: "SOS15 camp website (problems page)",
        image: "/pojeks_sw/sos.png",
        github: "https://github.com/PathadonAougsk/sos15-website",
        live: "https://sos15.vercel.app/",
    },
    {
        id: "4",
        title: "Book List",
        image: "/pojeks_sw/bl.png",
        github: "https://github.com/Pasin0931/Book-list",
    },
    {
        id: "5",
        title: "Year 1 Final project (Dark Impact)",
        image: "/pojeks_sw/di.png",
        github: "https://github.com/Pasin0931/Final_Project_y1sem2",
    },
    {
        id: "6",
        title: "Crypto Dashboard",
        image: "/pojeks_sw/crypto.png",
        github: "https://github.com/Pasin0931/crypto_dashboard",
    },
]

export const experiences = [
    {
        id: "1",
        period: "2023 - 2025",
        current: false,
        logo: "/rtm-logo.jpg",
        title: "Return to Monkey",
        role: "Tech team",
        content: "I became a co-founder and member of my high school's robotics club, where I primarily worked on hardware, electronics, and CAD design. Through this role, I further developed my technical skills by designing and building various robots and innovation projects alongside my team.",
        contributions: ["Mini Rescue robot", "@home prototype robot", "Sorting robot", "หุ่นยนตร์ระดับกลาง (สพฐ.)", "Line following robot"],
    },
    {
        id: "2",
        period: "Aug 2025 - Present",
        current: true,
        logo: "/kutech-logo.jpg",
        title: "KuTech",
        role: "Fullstack Developer",
        content: "I joined my university's technology club as a Full-Stack Developer, where I collaborate with cross-functional teams to develop web applications and software solutions.",
        contributions: ["WE KU (Aomsin team) - Fullstack (Ongoing)", "KU Tech x Nisit Deden (backend team) - Backend (Ongoing)"],
    },
    {
        id: "3",
        period: "June 2026 - Present",
        current: true,
        logo: "/idektep-logo.png",
        title: "iDekTep",
        role: "Trainer",
        content: "I'm working as a trainer at iDekTep, teaching robotics and programming to students by helping coaches conduct interactive workshops and guiding them through practical engineering projects.",
        contributions: [],
    },
]

export const skill_groups = [
    {
        title: "Programming Languages",
        skills: ["Python", "C++", "C", "Golang", "Java", "JavaScript"],
    },
    {
        title: "Software & AI",
        skills: ["Web Development", "AI & Machine Learning", "Computer Vision"],
    },
    {
        title: "Robotics & Hardware",
        skills: ["Robotics & Automation Systems", "Arduino Programming & IoT Development", "PCB Design", "CAD Design & 3D Printing", "Mechanical Skills"],
    },
    {
        title: "Tools & Platforms",
        skills: ["Git & GitHub", "Linux", "Docker", "GitHub Actions", "Onshape", "EasyEDA"],
    },
    {
        title: "Workflow",
        skills: ["Agile", "Scrum", "Waterfall"],
    },
    {
        title: "Soft Skills",
        skills: ["Active Learner", "Teamwork and Collaboration", "Problem Solving", "Adaptability and Flexibility", "Project Management (Leading Small-Scale Projects)", "Time Management"],
    },
]
