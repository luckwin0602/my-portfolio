// index.js
export const servicesData = [
  {
    title: "Frontend Development",
    description:
      "Creating responsive, interactive, and user-friendly web interfaces using modern frontend technologies with a focus on clean design and seamless user experience.",
    items: [
      {
        title: "HTML",
        description: "(Building structured and semantic web page layouts using modern HTML5 elements.",
      },
      {
        title: "Java Script",
        description: "(Creating interactive web features and dynamic functionality to enhance user experience.)",
      },
      {
        title: "Responsive Design",
        description: "(Designing adaptable websites that provide seamless experiences across mobile, tablet, and desktop devices.)",
      },
    ],
  },
  {
    title: "Backend Development",
    description:
      "Developing efficient server-side applications, managing databases, and building secure APIs to power seamless web experiences.",
    items: [
      {
        title: "Python",
        description: "(Backend Development, Data Processing)",
      },
      {
        title: "Flask",
        description: "(Building lightweight web applications and REST APIs using the Flask framework.)",
      },
      {
        title: "Node.js",
        description: "(Building scalable server-side applications and REST APIs.)",
      },
    ],
  },
  {
    title: "AI & Integration",
    description:
      "Integrating AI technologies and APIs to build intelligent applications and enhance digital experiences.",
    items: [
      {
        title: "Generative AI",
        description: "(Exploring AI models to generate intelligent responses and automate tasks.)",
      },
      {
        title: "Groq API",
        description: "(Integrating Groq API to power AI-driven features with fast response generation.)",
      },
      {
        title: "AI Application Development",
        description: "(Building smart applications by combining AI models with modern web technologies.)",
      },
    ],
  },
  {
    title: "Data Science",
    description:
      "Exploring data-driven techniques to analyze information, discover meaningful insights, and solve real-world problems using data science concepts.",
    items: [
      {
        title: "Data Analysis",
        description: "(Analyzing datasets to identify patterns and insights.)",
      },
      {
        title: "Data Visualization",
        description: "(Presenting data using charts and graphs.)",
      },
      {
        title: "Data Preprocessing ",
        description: "(Cleaning and preparing data for analysis.)",
      },
    ],
  },
  {
    title: "Tools & Platforms",
    description:
      "Using modern development tools and platforms for coding, version control, and application deployment.",
    items: [
      {
        title: "Git & GitHub",
        description: "(Managing source code, tracking changes, and collaborating on development projects.)",
      },
      {
        title: "Netlify ",
        description: "(Deploying and hosting responsive frontend applications with ease.)",
      },
      {
        title: "Render",
        description: "(Deploying and hosting backend services and full-stack applications.)",
      },
    ],
  },
];
export const projects = [
  {
    id: 1,
    name: "Web Development - Agile Infotech",
    description:
      "Gained hands-on experience in web development by building a responsive landing page using HTML, CSS, and JavaScript. Improved my frontend development skills, explored responsive layouts, and learned practical debugging techniques.",
    href: "",
    image: "/assets/projects/Agile internship.png",
    bgImage: "/assets/backgrounds/blanket.jpg",
    frameworks: [
      { id: 1, name: "HTML" },
      { id: 2, name: "CSS" },
      { id: 3, name: "JavaScript" },
    ],
  },
  {
    id: 2,
    name: "Web Development Intern - JClick Solutions",
    description:
      "Gained practical exposure to web development, focusing on creating responsive layouts, developing frontend components, and improving website design and usability using modern web technologies.",
    href: "",
    image: "/assets/projects/J Click internship.png",
    bgImage: "/assets/backgrounds/curtains.jpg",
    frameworks: [
      { id: 1, name: "Frontend Development" },
      { id: 2, name: "JavaScript Programming" },
      { id: 3, name: "Website Development" },
      { id: 4, name: "Responsive Design" },
    ],
  },
  {
    id: 3,
    name: "AI Fullstack Development - Zyntics, Parvathipuram",
    description:
      "Gained hands-on experience in AI full-stack development by working with modern web technologies, integrating AI services, and developing responsive web applications. Improved practical skills in frontend development, backend integration, and application implementation.",
    href: "",
    image: "/assets/projects/zyntics internship.jpeg",
    bgImage: "/assets/backgrounds/map.jpg",
    frameworks: [
      { id: 1, name: "AI System Development" },
      { id: 2, name: "AI Integration" },
      { id: 3, name: "AI Workflow" },
      { id: 4, name: "Bootstrap" },
    ],
  },
  {
    id: 4,
    name: "Data Science - Edutantr,Banglore",
    description:
      "Gained practical knowledge in Data Science through hands-on training, exploring data analysis, data preprocessing, visualization, and machine learning concepts. Developed an understanding of how data-driven techniques are used to solve real-world problems.",
    href: "",
    image: "/assets/projects/edutantr internship .jpeg",
    bgImage: "/assets/backgrounds/poster.jpg",
    frameworks: [
      { id: 1, name: "Data Analysis" },
      { id: 2, name: "Exploratory Data Analysis (EDA)" },
      { id: 3, name: "Data Visualization" },
      { id: 4, name: "Machine Learning" },
    ],
  },  
];
export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/luckwin-rajisha-s/ " },
  { name: "GitHub", href: "https://github.com/luckwin0602" },
];

export const certificates = [
  {
    id: 1,
    name: "AI Agents with LLMs - JClick Solutions, Nagercoil",
    image: "/assets/certificates/agentic ai .jpeg",
    bgImage: "/assets/backgrounds/table.jpg",
    frameworks: [
      { id: 1, name: "Groq API Integration" },
      { id: 2, name: "Prompt Engineering" },
      { id: 3, name: "Large Language Models (LLMs)" },
      { id: 4, name: "AI-Powered Automation" },
    ],
  },
  {
    id: 2,
    name: "Data Science - Edutantr, Banglore",
    image: "/assets/certificates/edutantr internship2.jpeg",
    bgImage: "/assets/backgrounds/blanket.jpg",
    frameworks: [
      { id: 1, name: "Data Analysis" },
      { id: 2, name: "Exploratory Data Analysis (EDA)" },
      { id: 3, name: "Data Visualization" },
      { id: 4, name: "Machine Learning" },
    ],
  },
  {
    id: 2,
    name: "Cyber Security - Smark Solutions",
    image: "/assets/certificates/smark solutions.jpeg",
    bgImage: "/assets/backgrounds/blanket.jpg",
    frameworks: [
      { id: 1, name: "Data Analysis" },
      { id: 2, name: "Exploratory Data Analysis (EDA)" },
      { id: 3, name: "Data Visualization" },
      { id: 4, name: "Machine Learning" },
    ],
  },
];

export const featuredProjects = [
  {
    id: 1,
    name: "Career Aura AI",
    description:
      "An AI-powered resume analyzer that evaluates resumes and provides ATS scores and job matching.",
    technologies: ["React", "Flask", "Groq API"],
    liveLink: "https://careeraura-ai.netlify.app",
    githubLink: "https://github.com/luckwin0602/careeriq-ai.git",
  },
  {
    id: 2,
    name: "AI PDF Assistant",
    description:
      "An AI-powered PDF assistant that helps users upload documents, ask questions, and get intelligent answers from PDF content.",
    technologies: ["Python", "Flask", "Groq API"],
    liveLink: "https://ai-pdf-assistant.netlify.app",
    githubLink: "https://github.com/luckwin0602/AI-PDF-Assistant.git",
  },
{
  id: 3,
  name: "Golden Fish Pickle",
  description:
    "A responsive e-commerce website designed to showcase Golden Fish Pickle products with an attractive interface and user-friendly browsing experience.",
  technologies: ["HTML", "JavaScript", "CSS"],
  liveLink: "https://goldenfishpickle.netlify.app",
  githubLink: "https://github.com/luckwin0602/Fish-Pickle.git",
},
];