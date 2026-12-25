export const projects = [
  {
    slug: 'docuquery',
    title: 'DocuQuery',
    cardDescription:
      'Full-stack RAG document intelligence platform with an instant zero-signup demo, in-browser PDF/TXT previews, and grounded source citations.',
    fullDescription:
      'DocuQuery is a full-stack, cloud-native Retrieval-Augmented Generation (RAG) knowledge base that turns uploaded documents into an interactive Q&A assistant. Visitors can try the platform immediately through an instant zero-signup Guest Demo, inspect source documents via a native in-browser PDF/TXT reader, and verify every response with grounded source citations.\n\nUnder the hood, the retrieval pipeline runs on Qdrant Cloud using 384-dimensional cosine similarity paired with server-side Qdrant Cloud Inference (all-MiniLM-L6-v2), eliminating heavy local embedding models to keep the backend memory footprint lightweight. Uploaded documents are split into 1000-character chunks with a 250-character overlap; at query time, the engine retrieves the top-4 semantic matches, expands adjacent neighbor chunks for richer surrounding context (capped at 8 deduplicated chunks sorted chronologically), and prompts Groq (openai/gpt-oss-120b, temperature=0) to generate deterministic, citation-backed answers.\n\nFor persistence and reliable inline document previews, the backend stores raw uploaded PDF/TXT bytes alongside extracted text in Neon Serverless PostgreSQL via SQLAlchemy. Admin document ingestion is protected by JWT authentication and role-based access control (RBAC) — complete with 1-click demo credentials — while public query endpoints are guarded by a 15 requests/hour sliding-window IP rate limiter.\n\nBuilt with React 19 and Vite on the frontend, powered by a Python FastAPI backend integrating LangChain, Qdrant Cloud, Neon PostgreSQL, and the Groq API.',
    techTags: ['React 19', 'Vite', 'Python', 'FastAPI', 'Neon PostgreSQL', 'SQLAlchemy', 'Qdrant Cloud', 'LangChain', 'Groq API', 'JWT'],
    github: null,
    live: 'https://docuqueryy.vercel.app/',
    image: '/images/docuquery-thumb.png',
    imageAlt: 'DocuQuery AI document intelligence interface showing in-browser document preview and grounded RAG Q&A with source citations',
  },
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
