// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import nvidia from './assets/company_logo/nvidia.jpg'
import snoowball from './assets/company_logo/snoowball.jpg'
import tensorflow from './assets/tech_logo/tensorflow.jpg';
import opencv from './assets/tech_logo/opencv.jpg';
import cLogo from './assets/tech_logo/c.jpg';
import cssLogo from './assets/tech_logo/css.png'
import postmanLogo from './assets/tech_logo/postman.jpg'
import AbesitLogo from './assets/education_logo/Abesit.jpg'
import atalLogo from './assets/education_logo/atal adarsh.jpg'
import BaljyotiLogo from './assets/education_logo/Baljyoti.jpg'
import pandasLogo from './assets/tech_logo/pandas.png';
import numpyLogo from './assets/tech_logo/numpy.png';
import sqlLogo from './assets/tech_logo/sql.png';
import plotlyLogo from './assets/tech_logo/plotly.png';
import streamlitLogo from './assets/tech_logo/streamlit.png';
import mctLogo from './assets/company_logo/mct.png';
import preplyLogo from './assets/company_logo/preply.png';

export const SkillsInfo = [
  {
    title: 'Data & Automation',
    skills: [
      { name: 'Python', logo: pythonLogo },
      { name: 'Pandas', logo: pandasLogo },
      { name: 'NumPy', logo: numpyLogo },
      { name: 'SQL', logo: sqlLogo },
      { name: 'Plotly', logo: plotlyLogo },
      { name: 'Streamlit', logo: streamlitLogo },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'Reactjs', logo: reactjsLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', logo: nodejsLogo },
      { name: 'Express', logo: expressjsLogo },
      { name: 'MongoDB', logo: mongodbLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
    ],
  },
  {
    title: 'AI/ML',
    skills: [
      { name: 'Opencv', logo: opencv }, 
      { name: 'TensorFlow', logo: tensorflow }, 
    ],
  },
  {
    title: 'Version Control & Collaboration',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
    ],
  },
  {
    title: 'API Tools',
    skills: [
      { name: 'Postman', logo: postmanLogo },
    ],
  },
];

  export const experiences = [
  {
    id: 0,
    role: "Coding & DSA Mentor / Online Coding Tutor",
    company: "Preply & Connect 2 Learn",
    date: "March 2026 - Present",
    desc: "Independently manage live remote coding sessions, diagnosing technical gaps in real time and adapting explanations to each learner's background and pace. Design structured technical worksheets and documentation to simplify complex programming concepts for learners across skill levels.",
    img: preplyLogo,
    skills: [
      "Python",
      "SQL",
      "Java",
      "DSA",
      "Teaching",
      "Technical Writing",
    ],
  },
  {
    id: 1,
    role: "Software Testing Engineer Intern",
    company: "MCT India Infotech Pvt. Ltd.",
    date: "October 2025 - March 2026",
    desc: "Designed and executed manual test cases to troubleshoot and validate web application functionality across multiple releases. Documented bugs and tracked issue resolution in Jira, collaborating closely with developers to improve system reliability. Performed regression testing and contributed to process documentation that improved overall test coverage.",
    img: mctLogo,
    skills: [
      "Manual Testing",
      "Regression Testing",
      "Jira",
      "QA Documentation",
    ],
  },
  {
    id: 2,
    role: "Web Development Intern",
    company: "Snowball Media",
    date: "June 2025 - July 2025",
    desc: "Contributed to the design, development, and maintenance of web applications using MERN stack (MongoDB, Express.js, React.js, Node.js). Assisted in debugging, testing, and deploying project modules to ensure optimal functionality. Delivered front-end web application features for three clients, including an e-commerce platform, resulting in 20% faster page load times and a 15% increase in user engagement. Collaborated with senior developers and mentors to deliver impactful solutions and build a robust technical portfolio.",
    img: snoowball,
    skills: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
    ],
  },
  {
    id: 3,
    role: "GRIL TRAINEE",
    company: "NVIDIA",
    date: "November 2024",
    desc: "Developed an AI-powered system for real-time detection of PPE violations using Python and OpenCV. Designed and implemented vision-based speed monitoring systems. Enhanced Convolutional Neural Network (CNN) architectures, improving model accuracy, data quality, and processing speed.",
    img: nvidia,
    skills: [
      "Python",
      "OpenCV",
      "CNN",
    ],
  },
];
  
  export const education = [
    {
      id: 0,
      school: "ABES Institute of Technology",
      date: "2022 - 2026",
      grade: "CGPA: 8.234",
      desc: "", // Description not provided in resume crop
      degree: "Bachelor Of Technology Computer Science & Engineering",
      img: AbesitLogo,
    },
    {
      id: 1,
      school: "Atal Adarsh Bal Vidyalaya, New Delhi",
      date: "2021 - 2022",
      grade: "CBSE Marks: 88.6%",
      desc: "", // Description not provided in resume crop
      degree: "Intermediate",
      img: atalLogo,
    },
    {
      id: 2,
      school: "BalJyoti Public School, Ghaziabad",
      date: "2019 - 2020",
      grade: "CBSE Marks: 86.6%",
      desc: "", // Description not provided in resume crop
      degree: "High School",
      img: BaljyotiLogo,
    },
  ];
  
  export const projects = [
  {
    id: 0,
    title: "Business Sales Analytics Dashboard",
    description:
      "Built an end-to-end analytics pipeline that cleans messy, inconsistent sales data (mixed date formats, missing values, duplicates) and surfaces it through an interactive dashboard. Implemented real-time filtering by region and date range, revenue trend analysis, and top-product breakdowns using Plotly visualizations deployed on Streamlit Cloud.",
    tags: ["Python", "Pandas", "Streamlit", "Plotly"],
    github: "https://github.com/devanshSinghEng/business-sales-analytics-dashboard",
    webapp: "https://business-sales-dashboard-devansh.streamlit.app/",
  },
  {
    id: 1,
    title: "Sales Report Automation Tool",
    description:
      "Developed a script that automatically merges multiple inconsistent regional sales exports, standardizes formatting, and generates a consolidated multi-sheet Excel report with region, product, and customer summaries. Eliminated a manual, repetitive reporting task by automating data cleaning and aggregation end-to-end.",
    tags: ["Python", "Pandas", "OpenPyXL"],
    github: "https://github.com/devanshSinghEng/sales_report_automation",
    webapp: null,
  },
  {
    id: 2,
    title: "AI-Powered Resume Analyzer",
    description:
      "Built a web application that parses resumes and scores them against a job description using TF-IDF vectorization and cosine similarity, with keyword extraction and skill-gap analysis.",
    tags: ["Python", "Flask", "Scikit-learn", "NLP", "MySQL"],
    github: null,
    webapp: null,
  },
];
