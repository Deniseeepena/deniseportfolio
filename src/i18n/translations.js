// Birthday: Aug 6, 2000 — age is computed on load so it stays up to date.
const getAge = () => {
  const today = new Date();
  let age = today.getFullYear() - 2000;
  if (today.getMonth() < 7 || (today.getMonth() === 7 && today.getDate() < 6)) age--;
  return age;
};
const age = getAge();

export const translations = {
  en: {
    nav: { about: "About", skills: "Skills", contact: "Contact", github: "GitHub" },
    hero: {
      heading: "Hi! I'm Denise",
      tagline: "Full-Stack Developer",
      chatBubble: "Welcome to my portfolio! 💛",
      aboutBtn: "About Me",
      githubBtn: "View GitHub",
    },
    about: {
      eyebrow: "About Me",
      title: "A little about my journey",
      p1: [
        { t: `I'm a ${age}-year-old ` },
        { t: "full-stack developer", h: true },
        { t: " based in Amsterdam, Netherlands, originally from the Philippines. I hold a Bachelor's degree in Hospitality Management, majoring in Institutional Management, and completed a Web Development bootcamp at " },
        { t: "Le Wagon", h: true },
        { t: ". I'm currently pursuing a Master's in International Business Management at Tio International Business School." },
      ],
      p2: [
        { t: "I'm passionate about building " },
        { t: "modern, user-friendly web applications", h: true },
        { t: ", and I'm continuously learning, creating, and expanding my skills through real-world projects." },
      ],
      eduEyebrow: "Education",
      eduTitle: "Where I've studied",
      statusProgress: "In Progress",
      statusDone: "Completed",
      education: [
        {
          title: "Master's in International Business Management",
          org: "Tio International Business School",
          desc: "Currently pursuing this degree to broaden my business and international management knowledge alongside my technical skills.",
        },
        {
          title: "Web Development Bootcamp",
          org: "Le Wagon",
          desc: "Intensive full-stack bootcamp covering HTML, CSS, Bootstrap, JavaScript, SQL, and Ruby on Rails — building and shipping real projects.",
        },
        {
          title: "Bachelor's Degree in Hospitality Management",
          org: "Major in Institutional Management",
          desc: "Built a strong foundation in management, organization, and people skills that now shape how I approach teamwork and problem-solving in tech.",
        },
      ],
    },
    skills: { eyebrow: "Skills", title: "What I learned in coding" },
    contact: {
      eyebrow: "Get In Touch",
      title: "Let's connect",
      desc: "I'm always open to connecting, collaborating, or chatting about web development. Reach out through GitHub, email, or phone.",
      emailBtn: "Email Me",
      phoneBtn: "Call Me",
      instagramLabel: "Instagram",
      emailTitle: "Email Me",
      phoneTitle: "Call Me",
      copy: "Copy",
      copied: "Copied!",
      sendEmail: "Send Email",
      callNow: "Call Now",
    },
    footer: { text: "Denise Leigh Peña. Built with React, Three.js & Framer Motion." },
  },
  nl: {
    nav: { about: "Over mij", skills: "Vaardigheden", contact: "Contact", github: "GitHub" },
    hero: {
      heading: "Hoi! Ik ben Denise",
      tagline: "Full-Stack Developer",
      chatBubble: "Welkom op mijn portfolio! 💛",
      aboutBtn: "Over mij",
      githubBtn: "Bekijk GitHub",
    },
    about: {
      eyebrow: "Over mij",
      title: "Een beetje over mijn reis",
      p1: [
        { t: `Ik ben een ${age}-jarige ` },
        { t: "full-stack developer", h: true },
        { t: ", gevestigd in Amsterdam, oorspronkelijk afkomstig uit de Filipijnen. Ik heb een bachelordiploma in Hospitality Management, met een specialisatie in Institutional Management, en heb een Web Development bootcamp afgerond bij " },
        { t: "Le Wagon", h: true },
        { t: ". Momenteel volg ik een master International Business Management aan de Tio International Business School." },
      ],
      p2: [
        { t: "Ik hou ervan om " },
        { t: "moderne, gebruiksvriendelijke webapplicaties", h: true },
        { t: " te bouwen en blijf voortdurend leren, creëren en mijn vaardigheden uitbreiden aan de hand van praktijkprojecten." },
      ],
      eduEyebrow: "Opleiding",
      eduTitle: "Waar ik heb gestudeerd",
      statusProgress: "Bezig",
      statusDone: "Afgerond",
      education: [
        {
          title: "Master International Business Management",
          org: "Tio International Business School",
          desc: "Ik volg momenteel deze opleiding om mijn kennis van business en internationaal management te verbreden, naast mijn technische vaardigheden.",
        },
        {
          title: "Web Development Bootcamp",
          org: "Le Wagon",
          desc: "Intensieve fullstack bootcamp met HTML, CSS, Bootstrap, JavaScript, SQL en Ruby on Rails — het bouwen en opleveren van echte projecten.",
        },
        {
          title: "Bachelor Hospitality Management",
          org: "Specialisatie Institutional Management",
          desc: "Legde een sterke basis in management, organisatie en sociale vaardigheden, die nu bepalen hoe ik samenwerk en problemen oplos in de tech-sector.",
        },
      ],
    },
    skills: { eyebrow: "Vaardigheden", title: "Wat ik heb geleerd in coderen" },
    contact: {
      eyebrow: "Neem Contact Op",
      title: "Laten we connecten",
      desc: "Ik sta altijd open voor nieuwe connecties, samenwerkingen of een gesprek over webontwikkeling. Neem contact op via GitHub, e-mail of telefoon.",
      emailBtn: "Mail Me",
      phoneBtn: "Bel Mij",
      instagramLabel: "Instagram",
      emailTitle: "Mail Mij",
      phoneTitle: "Bel Mij",
      copy: "Kopiëren",
      copied: "Gekopieerd!",
      sendEmail: "Verstuur E-mail",
      callNow: "Bel Nu",
    },
    footer: { text: "Denise Leigh Peña. Gebouwd met React, Three.js & Framer Motion." },
  },
};
