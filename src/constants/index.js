import {
    mobile,
    backend,
    creator,
    web,
    javascript,
    typescript,
    html,
    css,
    reactjs,
    redux,
    tailwind,
    nodejs,
    mongodb,
    git,
    figma,
    docker,
    meta,
    starbucks,
    tesla,
    shopify,
    carrent,
    jobit,
    tripguide,
    threejs,
  } from "../assets";
  
  export const navLinks = [
    {
      id: "about",
      title: "About",
    },
    {
      id: "work",
      title: "Work",
    },
    {
      id: "contact",
      title: "Contact",
    },
  ];
  
  const services = [
    {
      title: "Blender Artist",
      icon: web,
    },
    {
      title: "3D Generalist",
      icon: mobile,
    },
    {
      title: "Game Designer/Artist",
      icon: backend,
    },
    {
      title: "Film Maker",
      icon: creator,
    },
  ];
  
  const technologies = [
    {
      name: "HTML 5",
      icon: html,
    },
    {
      name: "CSS 3",
      icon: css,
    },
    {
      name: "JavaScript",
      icon: javascript,
    },
    {
      name: "TypeScript",
      icon: typescript,
    },
    {
      name: "React JS",
      icon: reactjs,
    },
    {
      name: "Redux Toolkit",
      icon: redux,
    },
    {
      name: "Tailwind CSS",
      icon: tailwind,
    },
    {
      name: "Node JS",
      icon: nodejs,
    },
    {
      name: "MongoDB",
      icon: mongodb,
    },
    {
      name: "Three JS",
      icon: threejs,
    },
    {
      name: "git",
      icon: git,
    },
    {
      name: "figma",
      icon: figma,
    },
    {
      name: "docker",
      icon: docker,
    },
  ];
  
  const experiences = [
    {
      title: "Schooling",
      company_name: "ABSM",
      icon: starbucks,
      iconBg: "#383E56",
      date: "2011-2022",
      points: [
        "I began my schooling around 2010 and spent my early years discovering my interest in art and technology.",
        "During my high school years, I explored 3D design and game creation, which sparked my passion for interactive storytelling.",
        "After completing 12th in 2022 and taking a one-year break, I’m now in my 3rd year of university, focusing on 3D art and game design.",     ],
    },
    {
      title: "Undergraduate",
      company_name: "St. Joseph’s University",
      icon: tesla,
      iconBg: "#E6DEDD",
      date: "Jan 2021 - Feb 2022",
      points: [
        "Developing and maintaining web applications using React.js and other related technologies.",
        "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
        "Implementing responsive design and ensuring cross-browser compatibility.",
        "Participating in code reviews and providing constructive feedback to other developers.",
      ],
    },
    
  ];
  
  const testimonials = [
    {
      testimonial:
        "Pradeep has a strong eye for 3D animation and consistently brings creative ideas to life in his projects.",
      name: "Sara Lee",
      designation: "CFO",
      company: "Acme Co",
      image: "https://randomuser.me/api/portraits/women/4.jpg",
    },
    {
      testimonial:
        "His work in game design shows impressive understanding of interactive storytelling and visual dynamics.",
      name: "Chris Brown",
      designation: "COO",
      company: "DEF Corp",
      image: "https://randomuser.me/api/portraits/men/5.jpg",
    },
    {
      testimonial:
        "“He seamlessly combines technical skills and artistic vision to create engaging 3D environments and animations.",
      name: "Lisa Wang",
      designation: "CTO",
      company: "456 Enterprises",
      image: "https://randomuser.me/api/portraits/women/6.jpg",
    },
  ];
  
  const projects = [
    {
      name: "Obstacle game",
      description:
        "I created an obstacle game where players navigate challenges to reach the goal. The game focuses on testing timing, strategy, and precision while keeping the experience fun and engaging.",
      tags: [
        {
          name: "Unity",
          color: "blue-text-gradient",
        },
        {
          name: "Obstacle game",
          color: "green-text-gradient",
        },
        {
          name: "Game design",
          color: "pink-text-gradient",
        },
      ],
      image: carrent,
      source_code_link: "https://github.com/PradeepTheGreat",
    },
    {
      name: "AR with Blender",
      description:
        "I created a character and brought it to life using animation, then made it interactive through AR experiences. The project focuses on engaging users by blending animation with augmented reality in a fun and immersive way.",
      tags: [
        {
          name: "AugmentedReality",
          color: "blue-text-gradient",
        },
        {
          name: "3DAnimation",
          color: "green-text-gradient",
        },
        {
          name: "InteractiveDesign",
          color: "pink-text-gradient",
        },
      ],
      image: jobit,
      source_code_link: "https://github.com/PradeepTheGreat",
    },
    {
      name: "3D Character Modeling",
      description:
        "I created a detailed 3D model of Eevee from the movie WALL-E, focusing on capturing its unique features and personality. The project highlights modeling, texturing, and attention to detail to bring the character to life.",
      tags: [
        {
          name: "3DModeling",
          color: "blue-text-gradient",
        },
        {
          name: "CharacterDesign",
          color: "green-text-gradient",
        },
        {
          name: "Eevee",
          color: "pink-text-gradient",
        },
      ],
      image: tripguide,
      source_code_link: "https://github.com/PradeepTheGreat",
    },
  ];
  
  export { services, technologies, experiences, testimonials, projects };