
export const HERO = {
  title: "Hi, I'm Ms. Saravani Kalaivani",
  subtitle:
  'Development Officer | Software Engineering Student | Future IT Professional',
  description:
  'A passionate technology enthusiast dedicated to building innovative digital solutions and growing a successful career in the IT industry.',
  avatar: "/e1fbad54-6c0b-4084-a3f3-4cca9a38e52a.jpg"

};

export const ABOUT_PARAGRAPHS = [
'My name is Ms. Saravani Kalaivani.',
'I am from Kaluthavalai, Batticaloa District, Sri Lanka.',
'I have one brother and sisters in my family.',
'I am a graduate currently working as a Development Officer at the Batticaloa Best Zonal Education Office.',
'I am also pursuing a Software Engineering degree at The Open University of Sri Lanka.',
'My goal is to build a successful career in the Information Technology field by continuously learning and developing innovative software solutions.'];


export interface EducationItem {
  institution: string;
  program: string;
  status: string;
}

export const EDUCATION: EducationItem[] = [
{
  institution: 'The Open University of Sri Lanka',
  program: 'Software Engineering',
  status: 'Currently Studying'
},
{
  institution: 'University',
  program: 'Graduate',
  status: 'Completed'
}];


export interface ExperienceItem {
  position: string;
  organization: string;
  description: string;
}

export const EXPERIENCE: ExperienceItem[] = [
{
  position: 'Development Officer',
  organization: 'Batticaloa Best Zonal Education Office',
  description:
  'Working in educational administration while developing professional, communication, and organizational skills.'
}];


export interface SkillItem {
  name: string;
  level: number;
}

export const SKILLS: SkillItem[] = [
{ name: 'HTML', level: 90 },
{ name: 'CSS', level: 85 },
{ name: 'JavaScript', level: 80 },
{ name: 'React', level: 75 },
{ name: 'Next.js', level: 70 },
{ name: 'Tailwind CSS', level: 85 },
{ name: 'Software Engineering', level: 78 },
{ name: 'Problem Solving', level: 88 },
{ name: 'Communication', level: 92 },
{ name: 'Teamwork', level: 90 }];


export const CAREER_OBJECTIVE = {
  title: 'Career Objective',
  description:
  'To build a successful career in the IT industry by applying my software engineering knowledge, continuously improving my technical skills, and contributing to innovative software development projects.'
};

export const CONTACT = {
  email: 'your-email@example.com',
  phone: 'Your Phone Number',
  location: 'Kaluthavalai, Batticaloa, Sri Lanka',
  socials: {
    github: '',
    linkedin: '',
    facebook: ''
  }
};

export const NAV_LINKS = [
{ label: 'About', href: '#about' },
{ label: 'Education', href: '#education' },
{ label: 'Experience', href: '#experience' },
{ label: 'Skills', href: '#skills' },
{ label: 'Contact', href: '#contact' }];


export const FOOTER_TEXT = '© 2026 Ms. Saravani Kalaivani. All Rights Reserved.';