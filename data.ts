// Edit this file to update the site. Empty strings show as placeholders.
export const profile = {
  name: 'Md Sahin Alam',
  headline: 'Building Intelligent Solutions Through Code and Research.',
  intro: "I'm a Computer Science and Engineering student passionate about Artificial Intelligence, Machine Learning, Computer Vision, and Software Engineering. I enjoy building practical solutions, exploring emerging technologies, and solving real-world problems through research and development.",
  availability: 'CSE student, 9th semester',
  location: 'Gulshan, Dhaka, Bangladesh',
  photo: '',               // e.g. '/photo.jpg' (put the file in /public)
  resume: '',              // e.g. '/resume.pdf'
  email: 'sahinalam01976@gmail.com',
  linkedin: '',
  githubUser: 'mdSahin101',          // username only
  cgpa: '',
  graduation: '2028',
  facebook: 'https://www.facebook.com/share/1FDFvoqDGZ/',
}
export const about = [
  'I am a 9th semester Computer Science and Engineering student at BRAC University, focused on Artificial Intelligence and Machine Learning, with an interest in microprocessors as well.',
  'I am focused and hardworking. I like to break a problem into small parts, build a working version and keep improving it. More than four years of tutoring has given me practice in explaining ideas clearly.',
  'My goal is to become an AI/ML Engineer, and to keep learning through research and graduate study in computer science.',
]
export const skills: Record<string, string[]> = {
  'Programming languages': ['Java', 'C', 'Python', 'C++', 'JavaScript'],
  'Web development': ['HTML (Intermediate)', 'CSS (Intermediate)', 'JavaScript (Intermediate)', 'React', 'PHP'],
  'Database': ['MySQL (Intermediate)'],
  'AI and ML focus areas': ['Machine Learning', 'Deep Learning', 'Computer Vision', 'CNN', 'Neural Networks', 'NLP'],
  'Libraries': ['NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow / PyTorch', 'OpenCV'],
  'Developer tools': ['Git', 'GitHub', 'VS Code', 'Google Colab', 'Jupyter Notebook'],
  'Office and design (Intermediate)': ['Microsoft Word', 'Excel', 'PowerPoint', 'Canva'],
}
export type Project = { name: string; summary: string; tech: string[]; details: string; image?: string; github?: string; demo?: string }
export const projects: Project[] = [
  { name: 'speakAI', summary: 'A web-based spoken English practice platform that helps users improve communication skills through interactive speaking practice.', tech: ['Python', 'FastAPI', 'MySQL', 'HTML', 'CSS', 'JavaScript'], details: 'Interactive speaking practice aimed at improving spoken English.' },
  { name: 'BracUMatHUB', summary: 'An academic platform for BRAC University students to access study materials, calculate CGPA, track graduation progress and organize university activities.', tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'], details: 'Features: study materials, CGPA calculator, graduation progress tracking and university activity organization.' },
  { name: 'SeismoSafe', summary: 'A project focused on earthquake risk assessment and building safety analysis.', tech: [], details: '' },
]
export const interests = ['Vision Transformers', 'Model Quantization', 'Integer-Only Inference', 'Medical Image Segmentation', 'TinyML', 'Efficient Deep Learning']
export const research = {
  ongoing: 'Efficient Quantization of Vision Transformers for Resource-Constrained Medical Image Segmentation',
  projects: [] as string[],
  publications: [] as string[],
  papers: [] as string[],
}
export const courses = ['Data Structures and Algorithms', 'Object-Oriented Programming', 'Database Systems', 'Artificial Intelligence', 'Machine Learning', 'Computer Networks', 'Operating Systems', 'Computer Architecture']
export const completed: string[] = [] // copy finished course names here
// Add entries such as 'Role, Organization (year): what you did'
export const experience: Record<string, string[]> = {
  Teaching: ['Private tutoring, 4+ years'],
  'Club activities': ['Event management', 'PR writing'],
}
export const achievements: Record<string, string[]> = {
  Scholarships: ['Board Scholarship (HSC)', 'Board Scholarship (SSC)'],
  Competitions: ['3rd position, school-level Math Olympiad', 'Participant, KUET CSE BitFest 4.0 Hackathon'],
}
export const schooling = [
  { name: 'Rajshahi College', info: 'HSC, 2021. GPA 5.00, Board Scholarship' },
  { name: 'Momena Ali Biggan School', info: 'SSC. GPA 5.00, Board Scholarship' },
]
export const featuredRepos: string[] = [] // repository names
