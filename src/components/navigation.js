'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { LinkedinIcon } from '../widgets/linkedin';
import { GithubIcon } from '../widgets/github';
// import { LeetcodeIcon } from '../widgets/leetcode';
import { MediumIcon } from '../widgets/medium';
import { MailIcon } from '../widgets/mail';

const NAV_ITEMS = [
    { label: "About", id: "about" },
    { label: "Experience", id: "experience" },
    { label: "Projects", id: "projects" },
    { label: "Articles", id: "articles" },
    { label: "Open Source", id: "open-source" },
  ];

export default function Navigation() {

  // declaring a router to help navigate to different sections of the page
  const router = useRouter();

  const [activeId, setActiveId] = useState("about");
  // useEffect(() => {
  //   const hash = window.location.hash.replace('#', '');
  //   setActiveId(hash || "about");
  // }, []);

  /**
   * Navigate to a homepage section.
   * @param {string} id - The section element ID.
  */

  const handleNavigate = (id) => {
    // const container = document.querySelector('#content');
    // if (!container) return;
    const target = document.querySelector(`#${id}`);

    if (target) {
      target.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    } 
    else {
      router.push(`/#${id}`);
    }
  };

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.querySelector(`#${item.id}`));

    const observer = new IntersectionObserver(
      // (entries) => {
      //   const visible = entries
      //   .filter((entry) => entry.isIntersecting)
      //   .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      //   if (visible.length > 70) {
      //     setActiveId(visible[0].target.id);
      //   }
      // },
    (entries) => {
      const entry = entries.find(e => e.isIntersecting);
      if (entry) {
        setActiveId(entry.target.id);
      }
    },
      {
        root: null, // window scroll
        threshold: 0.2, // 20% of the section is visible
      }
    );

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  return (
    <div className="relative pointer-events-auto">
      {/* lg:fixed lg:left-[12%] xs:left-[80%] lg:right-[65%] */}
      <h1 className="text-4xl sm:text-5xl text-gray-300 font-bold tracking-tight">Almee Christian</h1>
      <h2 className="text-lg font-medium tracking-tight text-gray-300 mt-3 leading-normal sm:text-xl">Full Stack Engineer</h2>
      <p className="text-gray-400 mt-4 max-w-xs">
        Passionate about building scalable and efficient applications. I specialize in full-stack development with a focus on user experience and performance.
      </p>
      <br/>
      <nav className="hidden lg:inline space-y-6 text-sm font-bold uppercase tracking-widest">
        {NAV_ITEMS.map((item) => {
          const id = item.id;
          return (
            <a
              key={item.id}
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavigate(id);
                setActiveId(id);
              }}
              className="flex items-center group w-fit cursor-pointer"
            >
              <span className={`h-[1px] transition-all duration-300 
              ${activeId == id ? "w-16 bg-teal-400" : "w-6 bg-white group-hover:w-16 group-hover:bg-teal-400"}`}>
              </span>
              <span className={`text-xs font-bold ml-2 transition-all duration-300 
                ${activeId == id ? "ml-4 text-teal-400" : "group-hover:ml-4 group-hover:text-teal-400"}`}>
                {item.label}
              </span>
            </a>
          );
        })}
      </nav>
      <ul className="flex flex-row w-full space-x-6 md:justify-start mt-8 lg:mt-20 sm:flex-wrap">
        <li>
          <a
            href="https://www.linkedin.com/in/almee-christian-m/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex text-gray-400 hover:text-white transition-colors duration-300"
            aria-label="LinkedIn profile"
          >
            <LinkedinIcon className='w-5 h-5' />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-800 px-2 py-1 text-[10px] font-medium leading-none text-slate-100 opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              Connect with me on LinkedIn
            </span>
          </a>
        </li>
        <li>
          <a
            href="https://github.com/almee98"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex text-gray-400 hover:text-white transition-colors duration-300"
            aria-label="GitHub profile"
          >
            <GithubIcon className="w-5 h-5" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-800 px-2 py-1 text-[10px] font-medium leading-none text-slate-100 opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              Visit my GitHub
            </span>
          </a>
        </li>
        <li>
          <a
            href="mailto:almeechristian53@gmail.com"
            className="group relative inline-flex text-gray-400 hover:text-white transition-colors duration-300"
            aria-label='My e-mail address'
          >
            <MailIcon className="w-5 h-5" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-800 px-2 py-1 text-[10px] font-medium leading-none text-slate-100 opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              Email me
            </span>
          </a>
        </li>
        <li>
          <a
            href="https://medium.com/@almee6198"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex text-gray-400 hover:text-white transition-colors duration-300"
            aria-label="Medium profile"
          >
            <MediumIcon className="w-5 h-5" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-800 px-2 py-1 text-[10px] font-medium leading-none text-slate-100 opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              Read my articles
            </span>
          </a>
        </li>
        {/* <li>
          <a
            href="https://leetcode.com/almee/"
            target="https://leetcode.com/u/Almee98/"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-300"
            aria-label='Leetcode Profile'
          >
            <LeetcodeIcon className="w-5 h-5" />
          </a>
        </li> */}
      </ul>
      <p className="mt-4 text-sm">
        <a
          href="https://calendly.com/almeechristian53/coffee_chat_with_almee"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 transition-colors duration-300 hover:text-white"
        >
          Schedule a coffee chat with me
        </a>
      </p>
    </div>
  );
}
