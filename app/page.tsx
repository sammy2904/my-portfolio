'use client';

import { useEffect, useState } from 'react';



export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{ role: 'ai', content: "Hi! I'm Samrudhi's AI. Ask me about her work!" }]);

  // --- ADD THIS KNOWLEDGE BASE HERE ---
  const myKnowledgeBase: any = {
    "projects": "Samrudhi has built an Expense Tracker, a Customer Onboarding MVP, and a Bru Coffee site. [cite: 13]",
    "skills": "She is skilled in React, Next.js, Node.js, and MongoDB. [cite: 14]",
    "who": "I am the AI Persona of Samrudhi Misal, a Computer Science student. [cite: 12, 27]",
    "default": "I'm not sure about that, but you can ask about Samrudhi's skills or projects!"
  };

  const handleSimpleSend = () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', content: input };
    const lowInput = input.toLowerCase();
    
    // Simple AI keyword matching
    let aiReply = myKnowledgeBase["default"];
    if (lowInput.includes("project")) aiReply = myKnowledgeBase["projects"];
    else if (lowInput.includes("skill")) aiReply = myKnowledgeBase["skills"];
    else if (lowInput.includes("who") || lowInput.includes("about")) aiReply = myKnowledgeBase["who"];

    setMessages([...messages, userMsg, { role: 'ai', content: aiReply }]);
    setInput('');
  };

  // ... rest of your code (useEffect, etc.)
  // We start with your actual projects so the UI is perfect immediately

  const [projects, setProjects] = useState([

    {

      id: 1,

      title: "Expense Tracker",

      stack: "React, Node.js, MongoDB",

      description: "A full-stack application for tracking daily expenses with category-wise filtering and visual budget analysis."

    },

    {

      id: 2,

      title: "Customer Onboarding MVP",

      stack: "React, Node.js, Express",

      description: "A user-friendly MVP designed to streamline the customer onboarding process with a smooth UI and automated backend workflow.",

      link: "https://github.com/sammy2904/customer-onboarding-mvp"

    },

    {

      id: 3,

      title: "Bru Coffee",

      stack: "HTML, CSS",

      description: "A visually aesthetic static website for a coffee brand, focusing on high-quality UI design and responsive layouts."

    }

  ]);



  useEffect(() => {

    // This attempts to fetch fresh data from your backend 

    fetch('http://localhost:5000/api/projects')

      .then((res) => res.json())

      .then((data) => {

        if (data && data.length > 0) setProjects(data);

      })

      .catch((err) => console.log("Backend not active yet, using local data."));

  }, []);



  return (

    <main className="bg-black text-white min-h-screen space-y-32 pb-20">



      {/* HERO SECTION  */}

      <section className="min-h-screen flex flex-col justify-center text-center px-4">

        <h1 className="text-5xl md:text-6xl font-bold">

          Hi, I'm <span className="text-blue-400">Samrudhi Misal</span>

        </h1>

        <p className="mt-4 text-xl text-gray-300">

          Full-Stack Developer | Frontend + Backend + AI Integration

        </p>

        <p className="mt-2 text-lg text-gray-400 max-w-2xl mx-auto">

          I build web apps using <span className="font-semibold text-blue-300">React, Node.js, Express, REST APIs, MongoDB</span>

        </p>

        <a href="#projects" className="mt-8 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full w-fit mx-auto transition-all shadow-lg shadow-blue-900/20">

          See My Work

        </a>

      </section>



      {/* ABOUT SECTION */}

      <section id="about" className="max-w-3xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold mb-8">

          About <span className="text-blue-400">Me</span>

        </h2>

        <p className="text-lg text-gray-300 leading-relaxed">

          I am a Computer Science student and a passionate developer who enjoys building

          practical and user-focused projects. I focus on clean UI, smooth user experience,

          and scalable backend logic. I am exploring how AI can be integrated into web apps

          to make them smarter and more interactive.

        </p>

      </section>



      {/* SKILLS SECTION */}

      <section id="skills" className="max-w-5xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">

          My <span className="text-blue-400">Skills</span>

        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 hover:border-blue-500/50 transition-all">

            <h3 className="text-xl font-bold text-blue-300 mb-4">Frontend </h3>

            <p className="text-gray-400">React.js, Next.js, Tailwind CSS, JavaScript</p>

          </div>

          <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 hover:border-blue-500/50 transition-all">

            <h3 className="text-xl font-bold text-blue-300 mb-4">Backend</h3>

            <p className="text-gray-400">Node.js, Express.js, REST APIs</p>

          </div>

          <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 hover:border-blue-500/50 transition-all">

            <h3 className="text-xl font-bold text-blue-300 mb-4">Databases</h3>

            <p className="text-gray-400">MongoDB, SQL Basics, Git/GitHub</p>

          </div>

        </div>

      </section>



      {/* PROJECTS SECTION  */}

      <section id="projects" className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">

          Featured <span className="text-blue-400">Projects</span>

        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">

          {projects.map((project: any) => (

            <div

              key={project.id}

              className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800 flex flex-col hover:border-blue-400 hover:scale-[1.02] transition-all duration-300 shadow-xl"

            >

              <h3 className="text-2xl font-bold mb-4 text-blue-300">{project.title}</h3>

              <p className="text-gray-400 mb-6 flex-grow leading-relaxed">{project.description}</p>

              <div className="mt-auto">

                <p className="text-blue-400/60 text-sm font-medium mb-4">Stack: {project.stack}</p>

                {project.link && (

                  <a href={project.link} target="_blank" className="inline-block bg-blue-600/10 text-blue-400 px-4 py-2 rounded-lg border border-blue-600/20 hover:bg-blue-600 hover:text-white transition-all text-sm">

                    View GitHub

                  </a>

                )}

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* 5. "WHY SHOULD YOU HIRE ME?" VIDEO SECTION  */}
      <section className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-8">Why <span className="text-blue-400">Hire Me?</span></h2>
        <div className="aspect-video bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
          <video controls className="w-full h-full object-cover">
            <source src="/intro-video.mp4" type="video/mp4" />
          </video>
        </div>
        <p className="mt-4 text-gray-400">Showcasing my mindset and communication skills.</p>
      </section>

      <div className="fixed bottom-6 left-6 z-50">
        {isChatOpen && (
          <div className="bg-gray-900 border border-gray-800 w-72 h-80 mb-4 rounded-xl flex flex-col shadow-2xl overflow-hidden">
            <div className="p-3 bg-blue-600 text-sm font-bold">Samrudhi's AI </div>
            <div className="flex-1 p-3 overflow-y-auto text-xs space-y-2">
              {messages.map((m, i) => (
                <div key={i} className={m.role === 'user' ? 'text-right' : 'text-left'}>
                  <p className={`inline-block p-2 rounded-lg ${m.role === 'user' ? 'bg-blue-700' : 'bg-gray-800'}`}>
                    {m.content}
                  </p>
                </div>
              ))}
            </div>
            <div className="p-2 border-t border-gray-800 flex gap-2">
              <input 
                className="bg-transparent text-xs flex-1 outline-none" 
                placeholder="Ask me something..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button onClick={handleSimpleSend} className="text-blue-400 text-xs font-bold text-sm">Send</button>
            </div>
          </div>
        )}
        <button onClick={() => setIsChatOpen(!isChatOpen)} className="bg-blue-600 p-4 rounded-full shadow-lg">
          💬
        </button>
      </div>

    </main> 
  );
}
//http://localhost:3000
