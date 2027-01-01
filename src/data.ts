// Edit this file to update the site. Empty strings show as placeholders.
export const profile = {
  name: 'Md Sahin Alam',
  headline: 'Building Intelligent Solutions Through Code and Research.',
  intro: "I'm a Computer Science and Engineering student passionate about Artificial Intelligence, Machine Learning, Computer Vision, and Software Engineering. I enjoy building practical solutions, exploring emerging technologies, and solving real-world problems through research and development.",
  availability: 'Add your availability',
  location: 'Bangladesh',
  photo: '',               // e.g. '/photo.jpg' (put the file in /public)
  resume: '',              // e.g. '/resume.pdf'
  email: '',
  linkedin: '',
  githubUser: 'mdSahin101', // GitHub username
  cgpa: 'Add CGPA',
  graduation: 'Add expected graduation',
}
export const about = [
  'I am an undergraduate studying Computer Science and Engineering at BRAC University in Bangladesh. My interests sit where AI research meets software engineering: computer vision, deep learning, large language models, and the systems that make them usable.',
  'I like to break a problem into parts I can test, build a working version, and improve it from what I learn. I try to understand why a method works before relying on it.',
  'I am working toward a career as an AI/ML or software engineer and researcher, and I hope to pursue graduate studies in computer science.',
]
export const skills: Record<string, string[]> = {
  'Programming languages': ['Python', 'C', 'C++', 'Java', 'JavaScript'],
  'AI and machine learning': ['Machine Learning', 'Deep Learning', 'Computer Vision', 'CNN', 'Neural Networks', 'NLP'],
  'Frameworks and libraries': ['NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow / PyTorch', 'OpenCV'],
  'Web development': ['HTML', 'CSS', 'JavaScript', 'React', 'PHP'],
  'Database': ['MySQL'],
  'Tools': ['Git', 'GitHub', 'VS Code', 'Google Colab', 'Jupyter Notebook'],
}
export type Project = { name: string; summary: string; tech: string[]; details: string; image?: string; github?: string; demo?: string }
export const projects: Project[] = [
  { name: 'speakAI', summary: 'A web-based spoken English practice platform that helps users improve communication skills through interactive speaking practice.', tech: ['Python', 'FastAPI', 'MySQL', 'HTML', 'CSS', 'JavaScript'], details: 'Add the problem, your role, key features and what you learned.' },
  { name: 'BracUMatHUB', summary: 'An academic platform for BRAC University students to access study materials, calculate CGPA, track graduation progress and organize university activities.', tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'], details: 'Add the problem, your role, key features and what you learned.' },
  { name: 'SeismoSafe', summary: 'A project focused on earthquake risk assessment and building safety analysis.', tech: ['Add technologies'], details: 'Add your method, data sources, role and limitations.' },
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
// Add entries such as 'Role, Organization (2027): what you did'
export const experience: Record<string, string[]> = { Internship: [], Research: [], Teaching: [], Leadership: [], Volunteer: [] }
export const achievements: Record<string, string[]> = { 'Academic achievements': [], Scholarships: [], Certifications: [], Competitions: [], Awards: [], 'Academic recognition': [] }
export const featuredRepos: string[] = [] // repository names
