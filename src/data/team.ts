export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  email: string;
  /** Path in /public/team, for example "/team/deshan.jpg". Leave undefined for a stylised avatar. */
  photo?: string;
  linkedin: string;
  github: string;
};

export const team: TeamMember[] = [
  {
    name: "Deshan Chinthaka",
    role: "Software Engineer & Developer",
    bio: "Designs and builds the web apps, POS systems and websites, from database to the last animation.",
    email: "deshan@aurevialabs.example",
    photo: undefined,
    linkedin: "https://www.linkedin.com/",
    github: "https://github.com/",
  },
  {
    name: "Methul Silva",
    role: "QA Engineer & Business Analyst",
    bio: "Turns client ideas into clear requirements, then tests every feature until it is ready for real customers.",
    email: "methul@aurevialabs.example",
    photo: undefined,
    linkedin: "https://www.linkedin.com/",
    github: "https://github.com/",
  },
];
