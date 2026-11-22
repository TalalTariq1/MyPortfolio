export const projects = [
  {
    slug: 'stayscape',
    title: 'StayScape',
    cardDescription:
      'A full-stack hotel booking platform with JWT auth, role-based admin dashboard, hotel/room management, bookings, and reviews — built with the MERN stack.',
    fullDescription:
      'StayScape is a production-ready hotel booking web application that allows users to search, browse, and book hotels. It features a complete admin dashboard for managing hotel listings, viewing all platform bookings, and monitoring key business metrics built from scratch without any UI frameworks.\n\nFeatures include browsing listings across Pakistan, filtering by price and rating, viewing room options and amenities, and a fully responsive design. Registered users can enjoy secure JWT authentication, live price calculation, a personal dashboard for managing upcoming and past bookings, and the ability to leave reviews.\n\nThe platform includes a role-based Admin panel hidden from regular users, featuring an overview dashboard with live stats, the ability to add, edit, or soft-delete hotel listings, and full oversight of all platform bookings with guest and payment details.\n\nBuilt using the MERN stack (MongoDB, Express, React 19, Node.js), incorporating Context API for global state, Axios for API calls, and standard CSS for custom styling.',
    techTags: ['React 19', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Context API', 'Vercel', 'Render'],
    github: 'https://github.com/TalalTariq1/StayScape',
    live: 'https://stay-scape-zeta.vercel.app',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'StayScape — MERN stack hotel booking platform with JWT authentication and admin dashboard by Talal Tariq',
  },
  {
    slug: 'jobmatch-ai',
    title: 'JobMatch AI',
    cardDescription:
      'An AI-powered job application assistant that scores your CV against a job description and drafts a personalized, ATS-friendly outreach email sent via your own Gmail.',
    fullDescription:
      "An AI-powered job application assistant that analyzes a candidate's CV and GitHub profile against a job description, calculates a real skill-match score, and drafts a personalized, ATS-friendly outreach email — ready to send directly through the user's own Gmail account.\n\nIt pulls every public repo from a provided GitHub profile, using an LLM to summarize languages, project themes, and notable work. It extracts contact info, education, and skills from an uploaded PDF CV, and compares it to a pasted job description using a hybrid scoring engine. This engine combines deterministic keyword matching with an LLM reconciliation pass to catch generic JD phrasing, producing a real percentage score and detailed written analysis.\n\nFinally, the tool ranks the candidate's own projects by relevance to the specific job and drafts an ATS-friendly email. It sends the email directly through the user's connected Gmail account via OAuth2, logging the application to a personal history dashboard.\n\nBuilt using React 18, Vite, Framer Motion, and Firebase Auth on the frontend, with a FastAPI Python backend for LLM integration and parsing.",
    techTags: ['React 18', 'Vite', 'Framer Motion', 'React Router', 'Firebase Auth', 'FastAPI', 'Python', 'LLM Integration', 'OAuth2'],
    github: 'https://github.com/TalalTariq1/JobMatchAI',
    live: 'https://job-match-ai-lilac.vercel.app',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'JobMatch AI — FastAPI and React AI job application assistant for CV scoring and personalized outreach by Talal Tariq',
  },
  {
    slug: 'ai-assignment-solver',
    title: 'AI Assignment Solver',
    cardDescription:
      'Upload a .docx assignment and receive a professionally formatted Word document with AI-generated solutions in multiple programming languages within seconds.',
    fullDescription:
      'A full-stack AI application that transforms assignment documents into formatted programming solutions. Upload a .docx lab manual, and get a professional Word document with AI-generated code in seconds.\n\nThis project follows a Decoupled Full-Stack Architecture, separating the React UI from the heavy-lifting AI processing logic. The frontend manages the user form and file upload, utilizing a Secure Blob Download system to handle cross-origin file delivery reliably.\n\nThe backend engine is a microservice built with FastAPI and Python-Docx that parses the .docx binary data. It communicates with the Groq Llama-3.3-70B model, which is specifically tuned for high-speed technical code generation with zero conversational filler, specifically optimized for academic and laboratory tasks. The backend dynamically rebuilds a new Word document containing the solutions.',
    techTags: ['React', 'Vite', 'Tailwind CSS', 'FastAPI', 'Python', 'Groq API', 'Llama 3', 'Python-Docx', 'Railway', 'Vercel'],
    github: 'https://github.com/TalalTariq1/Frontend-ai-assignment-solver',
    live: 'https://assignment-solver-seven.vercel.app/',
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'AI Assignment Solver — FastAPI and Llama 3 document solver generating formatted programming solutions by Talal Tariq',
  },
  {
    slug: 'food-delivery-app',
    title: 'Food Delivery App',
    cardDescription:
      'A responsive food ordering web app with menu browsing, category filtering, cart management, and authentication screens — built with React and Vite.',
    fullDescription:
      'A modern food delivery web application built with React and Vite, featuring a clean UI and smooth user experience.\n\nThe application provides a seamless food ordering experience, allowing users to browse various food items and restaurants. It features category filtering, a shopping cart management system, and secure authentication screens.\n\nBuilt with React 18 and Vite for fast, optimized performance, it boasts a fully responsive and intuitive interface designed to work perfectly across all devices, from desktop to mobile screens.',
    techTags: ['React 18', 'Vite', 'JavaScript', 'Vercel'],
    github: 'https://github.com/TalalTariq1/Food-Delivery-App',
    live: 'https://food-delivery-app-six-cyan.vercel.app/',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Food Delivery App — Responsive React and Vite food ordering web application with menu filtering and cart management by Talal Tariq',
  },
]
