import { Droplet, ListChecks, Sprout, Wallet, Users, HeartPulse, ShieldCheck } from 'lucide-react'
export const me = { name: 'Tummuri Naga Charan', email: 'tummurinagacharan2006@gmail.com', phone: '+91 6304478498',
  github: 'https://github.com/NAGACHARANTUMMURI', linkedin: 'https://www.linkedin.com/in/naga-charan-t-497624283/' }
const repo = (n: string) => `${me.github}/${n}`
export const skills: [string, string[]][] = [
  ['Languages', ['Python', 'C++', 'C', 'Java', 'JavaScript']], ['Frontend', ['HTML5', 'CSS3', 'React.js', 'TypeScript']],
  ['Backend', ['FastAPI', 'REST API integration']], ['Database', ['MySQL', 'SQL', 'DBMS']],
  ['Tools and platforms', ['GitHub', 'VS Code', 'Kali Linux', 'Ubuntu', 'Red Hat', 'Oracle', 'Figma']],
  ['Core concepts', ['Data structures and algorithms', 'Object-oriented programming', 'Prompt engineering']]]
// add demo: 'https://…' to a project only after you have opened the deployed site
export const projects: { name: string; icon: typeof Droplet; url: string; demo?: string; tech: string[]; text: string; points: string[] }[] = [
  { name: 'Blood Bank Locator', icon: Droplet, url: repo('Blood-Bank-Locator-'), tech: ['React', 'Express', 'MongoDB', 'Leaflet'],
    text: 'A platform for connecting donors, hospitals and blood banks, in active development.', points: ['JWT authentication', 'Role-based routes', 'Data models for inventory, requests and dispatch'] },
  { name: 'TaskFlow', icon: ListChecks, url: repo('TaskFlow-Smart-To-Do-List-Manager'), tech: ['React', 'TypeScript', 'Tailwind CSS', 'LocalStorage'],
    text: 'A to-do manager that keeps tasks saved in the browser.', points: ['Add, edit and delete tasks', 'Search and status filters', 'Task counts'] },
  { name: 'Organic Farming Hub', icon: Sprout, url: repo('Organic-Farming-Hub'), tech: ['HTML5', 'CSS3', 'JavaScript'],
    text: 'An educational site on organic farming practices for farmers.', points: ['Farming guides', 'Six languages', 'Chat-style help'] },
  { name: 'FinTech Digital Wallet', icon: Wallet, url: repo('fintech-digital-wallet'), tech: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    text: 'A learning project for wallet accounts and transfers using demo balances only.', points: ['Peer-to-peer transfers', 'Authenticator-app 2FA', 'Risk alerts and analytics'] },
  { name: 'HireAI ATS', icon: Users, url: repo('HireAI-ATS-Platform'), tech: ['FastAPI', 'React', 'PostgreSQL', 'SQLAlchemy'],
    text: 'An applicant tracking MVP that ranks candidates by explainable skill overlap.', points: ['PDF, DOCX and TXT resume parsing', 'Candidate ranking', 'Interview scheduling'] },
  { name: 'Stress Management Bot', icon: HeartPulse, url: repo('STRESS-MANAGEMENT-BOT-'), tech: ['React', 'TypeScript', 'Chart.js'],
    text: 'A stress management app. The repository holds the project setup; application source is not yet published.', points: [] },
  { name: 'Secure Authentication Module', icon: ShieldCheck, url: repo('Secure-Authentication-Module-for-Operating-Systems'), tech: ['PHP', 'SQL', 'PHPMailer'],
    text: 'A login module that adds an emailed one-time password as a second check.', points: ['Password verification', 'Expiring OTP', 'Session login and logout'] }]
export const experience = [
  { org: 'Codec Technologies Pvt. Ltd.', role: 'Web Developer Intern', start: '2026-12-04', end: '2027-01-04', dates: '4 Dec 2026 to 4 Jan 2027', mode: 'Hybrid, Pan India', scope: '', proof: 'codec-internship' },
  { org: 'Zaalima Development Pvt. Ltd.', role: 'Web Development Intern', start: '2026-12-25', end: '2027-03-25', dates: '25 Dec 2026 to 25 Mar 2027', mode: 'Fully remote', proof: 'zaalima-internship',
    scope: 'Offer letter scope: responsive frontends, backend applications and REST APIs with Java, Spring Boot and MySQL or PostgreSQL.' }]
// 4th value: note shown until the file is added
export const certificates = [
  ['Software Engineer', 'HackerRank, 25 Nov 2026', 'hackerrank-software-engineer'], ['Responsive Web Design', 'freeCodeCamp', 'freecodecamp-responsive-web'],
  ['SQL (Basic)', 'HackerRank, 4 Aug 2026', 'hackerrank-sql'], ['CSS (Basic)', 'HackerRank, 25 Nov 2026', 'hackerrank-css'], ['DSA Using C++', 'Lovely Professional University', 'lpu-dsa-cpp'],
  ['Web Development Training', 'Codec Technologies', 'codec-training'], ['Internship Certificate', 'Codec Technologies', 'codec-internship', 'Available once issued, after the internship ends.'],
  ['Letter of Recommendation', 'Codec Technologies', 'codec-lor', 'Available once issued, after the internship ends.']]
export const education = [
  ['Lovely Professional University', 'B.Tech, Computer Science and Engineering. Punjab, India', 'August 2023 to present'],
  ['Tirumala Junior College', 'Intermediate, MPC. Andhra Pradesh', 'July 2021 to March 2023. 83.3%'], ['GRM Sir CV Raman EM Public School', 'Secondary school. Andhra Pradesh', 'June 2020 to May 2021. CGPA 9.8']]
// taken from the links in charan_resume.pdf
export const verify: Record<string, string> = { 'hackerrank-software-engineer': 'https://www.hackerrank.com/certificates/iframe/1d33475fd597', 'hackerrank-sql': 'https://www.hackerrank.com/certificates/iframe/0c27171ccd35', 'hackerrank-css': 'https://www.hackerrank.com/certificates/iframe/146c6ea7cc13',
  'freecodecamp-responsive-web': 'https://www.freecodecamp.org/certification/tummuri-naga-charan/responsive-web-design' }
// the date printed on the Codec certificates and letter; they stay hidden until then
export const codecIssued = '2027-01-04T00:00'
