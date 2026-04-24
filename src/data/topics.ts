export type Topic = {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
};

export const topics: Topic[] = [
  { id: "html", title: "HTML", category: "Frontend", shortDescription: "The standard markup language for Web pages." },
  { id: "css", title: "CSS", category: "Frontend", shortDescription: "The language we use to style an HTML document." },
  { id: "javascript", title: "JavaScript", category: "Languages", shortDescription: "The programming language of the Web." },
  { id: "sql", title: "SQL", category: "Database", shortDescription: "Standard language for storing, manipulating and retrieving data in databases." },
  { id: "python", title: "Python", category: "Languages", shortDescription: "A popular programming language used for web dev, data science, and more." },
  { id: "java", title: "Java", category: "Languages", shortDescription: "A high-level, class-based, object-oriented programming language." },
  { id: "php", title: "PHP", category: "Backend", shortDescription: "A widely-used, open source scripting language suited for web development." },
  { id: "how-to", title: "How To", category: "Guides", shortDescription: "Step-by-step guides for common tasks and implementations." },
  { id: "w3-css", title: "W3.CSS", category: "Frontend", shortDescription: "A modern, responsive, mobile first CSS framework." },
  { id: "c", title: "C", category: "Languages", shortDescription: "A powerful general-purpose programming language." },
  { id: "cpp", title: "C++", category: "Languages", shortDescription: "A cross-platform language that can be used to create high-performance applications." },
  { id: "csharp", title: "C#", category: "Languages", shortDescription: "A modern, object-oriented, and type-safe programming language." },
  { id: "bootstrap", title: "Bootstrap", category: "Frontend", shortDescription: "The most popular HTML, CSS, and JS library in the world." },
  { id: "react", title: "React", category: "Frontend", shortDescription: "A JavaScript library for building user interfaces." },
  { id: "mysql", title: "MySQL", category: "Database", shortDescription: "The world's most popular open source relational database." },
  { id: "jquery", title: "jQuery", category: "Frontend", shortDescription: "A fast, small, and feature-rich JavaScript library." },
  { id: "excel", title: "Excel", category: "Tools", shortDescription: "Learn how to use Microsoft Excel for data analysis and more." },
  { id: "xml", title: "XML", category: "Data", shortDescription: "eXtensible Markup Language for storing and transporting data." },
  { id: "django", title: "Django", category: "Backend", shortDescription: "A high-level Python Web framework." },
  { id: "numpy", title: "NumPy", category: "Data Science", shortDescription: "The fundamental package for scientific computing with Python." },
  { id: "pandas", title: "Pandas", category: "Data Science", shortDescription: "Fast, powerful, flexible and easy to use open source data analysis tool." },
  { id: "nodejs", title: "Node.js", category: "Backend", shortDescription: "An asynchronous event-driven JavaScript runtime." },
  { id: "dsa", title: "DSA", category: "Core CS", shortDescription: "Data Structures and Algorithms for problem solving." },
  { id: "typescript", title: "TypeScript", category: "Languages", shortDescription: "A strongly typed programming language that builds on JavaScript." },
  { id: "angular", title: "Angular", category: "Frontend", shortDescription: "A platform for building mobile and desktop web applications." },
  { id: "angularjs", title: "AngularJS", category: "Frontend", shortDescription: "A structural framework for dynamic web apps (Legacy)." },
  { id: "git", title: "Git", category: "Tools", shortDescription: "A free and open source distributed version control system." },
  { id: "postgresql", title: "PostgreSQL", category: "Database", shortDescription: "The world's most advanced open source relational database." },
  { id: "mongodb", title: "MongoDB", category: "Database", shortDescription: "A document-based, distributed database built for modern app developers." },
  { id: "asp", title: "ASP", category: "Backend", shortDescription: "Active Server Pages - A framework for building web apps." },
  { id: "ai", title: "AI", category: "AI & ML", shortDescription: "Artificial Intelligence concepts and implementations." },
  { id: "r", title: "R", category: "Languages", shortDescription: "A language and environment for statistical computing and graphics." },
  { id: "go", title: "Go", category: "Languages", shortDescription: "An open source programming language supported by Google." },
  { id: "kotlin", title: "Kotlin", category: "Languages", shortDescription: "A modern programming language that makes developers happier." },
  { id: "swift", title: "Swift", category: "Languages", shortDescription: "A powerful and intuitive programming language for macOS, iOS." },
  { id: "sass", title: "Sass", category: "Frontend", shortDescription: "CSS with superpowers." },
  { id: "vue", title: "Vue", category: "Frontend", shortDescription: "The Progressive JavaScript Framework." },
  { id: "gen-ai", title: "Gen AI", category: "AI & ML", shortDescription: "Generative AI models, APIs, and prompt engineering." },
  { id: "scipy", title: "SciPy", category: "Data Science", shortDescription: "Open-source software for mathematics, science, and engineering." },
  { id: "aws", title: "AWS", category: "Cloud", shortDescription: "Amazon Web Services cloud computing platform." },
  { id: "cybersecurity", title: "Cybersecurity", category: "Security", shortDescription: "Principles and practices for protecting systems and networks." },
  { id: "data-science", title: "Data Science", category: "Data Science", shortDescription: "Extracting knowledge and insights from structured and unstructured data." },
  { id: "intro-to-programming", title: "Intro to Programming", category: "Guides", shortDescription: "The absolute basics of writing computer code." },
  { id: "intro-to-html-css", title: "Intro to HTML & CSS", category: "Guides", shortDescription: "Start here to learn how to build websites." },
  { id: "bash", title: "Bash", category: "Tools", shortDescription: "Unix shell and command language." },
  { id: "rust", title: "Rust", category: "Languages", shortDescription: "A language empowering everyone to build reliable and efficient software." },
  { id: "tools", title: "Tools", category: "Tools", shortDescription: "Various developer tools, extensions, and environments." }
];

// Helper to get categories
export const getCategories = () => {
  const categories = new Set(topics.map((t) => t.category));
  return Array.from(categories).sort();
};
