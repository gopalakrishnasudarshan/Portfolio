"use client";

import Image from "next/image";
import { useState } from "react";
import {
  FaJava,
  FaPython,
  FaAws,
  FaDocker,
  FaGitAlt,
  FaFilePdf,
  FaJenkins,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import {
  SiSpringboot,
  SiSpring,
  SiLangchain,
  SiApachekafka,
  SiRabbitmq,
  SiRedis,
  SiKubernetes,
  SiGitlab,
  SiGrafana,
  SiPrometheus,
  SiApachemaven,
  SiGradle,
  SiAngular,
  SiNextdotjs,
  SiJavascript,
  SiTypescript,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiFastapi,
  SiIntellijidea,
  SiPycharm,
  SiPostman,
  SiSwagger,
  SiJira,
  SiConfluence,
  SiJunit5,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

type Project = {
  title: string;
  description: string;
  tech: string;
  tags: string[];
  github: string;
};

type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  tech?: string;
};

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#resume", label: "Resume" },
  { href: "#contact", label: "Contact" },
];

const jobs: Job[] = [
  {
    company: "Firmway GmbH",
    role: "Working Student, Backend Developer",
    period: "June 2026 – Present",
    location: "Frankfurt am Main, Germany",
    points: [
      "Reduced the cost per run of an LLM-based supplier-mapping pipeline. Built a Java filter that drops candidates without evidence before paid lookups and AI calls. Changed the Python AI gateway to run a second-model check only on rejected candidates.",
      "Developed the company-matching logic in Java and Spring Boot that recognizes the same company under different names across trade, news and LinkedIn data.",
      "Developed a Java 21 library that estimates outage duration, frequency and financial loss for supply-chain risks by country and supplier site.",
    ],
    tech: "Java 21, Spring Boot, Python, PostgreSQL, Kubernetes, GitLab CI/CD, Grafana, Prometheus",
  },
  {
    company: "Fraunhofer IOSB-AST",
    role: "Master's Thesis Student (thesis in progress)",
    period: "July 2026 – Present",
    location: "Ilmenau, Germany",
    points: [
      "Developing a pipeline that generates and validates JSON-LD from differently structured REST APIs, so that energy-sector systems can exchange data in decentralized data spaces such as Gaia-X.",
      "Investigating how to handle ambiguous and inconsistent API structures, with the goal of reducing the integration time for new systems.",
    ],
  },
  {
    company: "Mphasis",
    role: "Software Engineer",
    period: "November 2020 – August 2023",
    location: "Bangalore, India",
    points: [
      "Developed and maintained REST APIs with Java and Spring Boot for a large logistics integration project, exchanging real-time shipment and tracking data between the systems of two merging companies.",
      "Designed a Spring Boot module that validates tracking IDs and converts their different formats into one standard.",
      "Worked with SQL databases for shipment and customer data and NoSQL databases for high-volume tracking data.",
      "Contributed to CI/CD pipelines and reviewed pull requests in Scrum teams.",
    ],
  },
];

export default function Home() {
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);

  const projects: Project[] = [
    {
      title: "Real-Time Payment & Fraud Detection Platform",
      description:
        "A payment platform of Spring Boot microservices that approves, reviews or blocks payments in real time, using rule-based checks and a scikit-learn risk model.",
      tech: "Java 17, Spring Boot, Spring Cloud, Apache Kafka, RabbitMQ, PostgreSQL, Python, FastAPI, Docker",
      tags: ["JavaSpring", "Python"],
      github:
        "https://github.com/gopalakrishnasudarshan/Payment-Platform",
    },
    {
      title: "Udemy Notes Generator",
      description:
        "A Spring Boot application that transforms lecture transcripts into structured study notes using AI, with a built-in conversational chat feature to ask follow-up questions about the generated notes.",
      tech: "Java 17, Spring Boot, Spring AI, LangChain4j, Groq API (LLaMA 3.1), HTML, CSS, JavaScript, Gradle",
      tags: ["JavaSpring"],
      github:
        "https://github.com/gopalakrishnasudarshan/Udemy-Notes-Generator",
    },
    {
      title: "Student Performance Analytics ETL Platform",
      description:
        "An end-to-end ETL and analytics pipeline that processes student performance data, exports analytical views to Elasticsearch, and visualizes insights in a Kibana dashboard.",
      tech: "Java, Spring Boot, PostgreSQL, Elasticsearch, Kibana, Docker",
      tags: ["JavaSpring"],
      github:
        "https://github.com/gopalakrishnasudarshan/Student-Performance-Analytics-ETL-Platform",
    },
    {
      title: "LOGARG – Logical Argumentation Platform",
      description:
        "A full-stack system for structured debates, featuring turn-based argumentation, recursive argument-tree visualization, and support for both real and mock API modes.",
      tech: "Angular, TypeScript, Spring Boot, MySQL, Bootstrap, RESTful API",
      tags: ["JavaSpring", "Angular"],
      github: "https://github.com/gopalakrishnasudarshan/Logical-Argumentation-UI",
    },
    {
      title: "Kafka-Inspired Event-Driven Bank Ledger",
      description:
        "A low-level, event-driven banking ledger built in pure Core Java, featuring TCP networking, append-only logs, sharded ledgers, offset-based consumption, and leader-replica replication with ACK=ALL guarantees.",
      tech: "Core Java, TCP Networking, Concurrency, Multithreading",
      tags: ["JavaSpring"],
      github:
        "https://github.com/gopalakrishnasudarshan/Kafka-Inspired-Event-Driven-Bank-Ledger-Core-Java",
    },
    {
      title: "Differentiable Inverse Rendering for Material Estimation",
      description:
        "A differentiable inverse rendering pipeline that optimizes material parameters of a 3D bunny model including base color, roughness, metallic, and texture maps, using custom optimization scripts and Mitsuba-based rendering.",
      tech: "Python, Mitsuba Renderer, Blender",
      tags: ["Python"],
      github:
        "https://github.com/gopalakrishnasudarshan/Differentiable-inverse-rendering-Material-estimation",
    },
  ];

  const categories = ["All", "Java & Spring Boot", "Angular", "Python"];

  const filteredProjects =
    filter === "All"
      ? projects
      : filter === "Java & Spring Boot"
        ? projects.filter((p) => p.tags.includes("JavaSpring"))
        : projects.filter((p) => p.tags.includes(filter));

  const skillSections = [
    {
      title: "Languages",
      items: [
        { label: "Java", icon: <FaJava /> },
        { label: "Python", icon: <FaPython /> },
        { label: "TypeScript", icon: <SiTypescript /> },
        { label: "JavaScript", icon: <SiJavascript /> },
        { label: "SQL", icon: null },
      ],
    },
    {
      title: "Backend",
      items: [
        { label: "Spring Boot", icon: <SiSpringboot /> },
        { label: "Spring Cloud", icon: <SiSpring /> },
        { label: "FastAPI", icon: <SiFastapi /> },
        { label: "REST APIs", icon: null },
        { label: "Microservices", icon: null },
      ],
    },
    {
      title: "Generative AI",
      items: [
        { label: "LLM Integration", icon: null },
        { label: "Spring AI", icon: <SiSpring /> },
        { label: "LangChain4j", icon: <SiLangchain /> },
        { label: "LLM Evaluation", icon: null },
        { label: "Langfuse", icon: null },
        { label: "Token Optimization", icon: null },
      ],
    },
    {
      title: "Databases & Messaging",
      items: [
        { label: "PostgreSQL", icon: <SiPostgresql /> },
        { label: "MySQL", icon: <SiMysql /> },
        { label: "MongoDB", icon: <SiMongodb /> },
        { label: "Redis", icon: <SiRedis /> },
        { label: "Kafka", icon: <SiApachekafka /> },
        { label: "RabbitMQ", icon: <SiRabbitmq /> },
      ],
    },
    {
      title: "Cloud & DevOps",
      items: [
        { label: "Docker", icon: <FaDocker /> },
        { label: "Kubernetes", icon: <SiKubernetes /> },
        { label: "AWS (EC2, S3)", icon: <FaAws /> },
        { label: "GitLab CI/CD", icon: <SiGitlab /> },
        { label: "Jenkins", icon: <FaJenkins /> },
        { label: "Maven", icon: <SiApachemaven /> },
        { label: "Gradle", icon: <SiGradle /> },
        { label: "Grafana", icon: <SiGrafana /> },
        { label: "Prometheus", icon: <SiPrometheus /> },
      ],
    },
    {
      title: "Frontend",
      items: [
        { label: "Angular", icon: <SiAngular /> },
        { label: "Next.js", icon: <SiNextdotjs /> },
      ],
    },
    {
      title: "Tools",
      items: [
        { label: "Git", icon: <FaGitAlt /> },
        { label: "IntelliJ IDEA", icon: <SiIntellijidea /> },
        { label: "PyCharm", icon: <SiPycharm /> },
        { label: "VS Code", icon: <VscVscode /> },
        { label: "Postman", icon: <SiPostman /> },
        { label: "Swagger", icon: <SiSwagger /> },
        { label: "JIRA", icon: <SiJira /> },
        { label: "Confluence", icon: <SiConfluence /> },
        { label: "ServiceNow", icon: null },
      ],
    },
    {
      title: "Testing",
      items: [
        { label: "JUnit 5", icon: <SiJunit5 /> },
        { label: "AssertJ", icon: null },
        { label: "Mockito", icon: null },
      ],
    },
  ];

  return (
    <main className="min-h-screen flex flex-col bg-background text-foreground">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

        {/* Navbar */}
        <nav className="flex items-center py-6 sticky top-0 bg-background/80 backdrop-blur-md z-50">
          <div className="hidden sm:flex gap-6 text-sm ml-auto">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:opacity-70">
                {link.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="sm:hidden ml-auto p-3 -m-3 text-xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
          {menuOpen && (
            <div
              id="mobile-menu"
              className="sm:hidden absolute top-full inset-x-0 bg-background border border-foreground/20 rounded-lg shadow-xl p-2"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-3 text-base hover:opacity-70"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </nav>

        {/* Hero */}
        <section
          id="hero"
          className="py-20 flex flex-col-reverse lg:flex-row items-center gap-12 fade-in"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Hi, I am Sudarshan
            </h2>
            <p className="text-lg sm:text-xl max-w-xl mb-6 opacity-90">
              A backend developer working with Java, Spring Boot and Python.
            </p>
          </div>
          <div className="flex-1 flex justify-center">
            <Image
              src="/sudarshan.jpg"
              alt="Sudarshan Gopalakrishna"
              width={640}
              height={640}
              sizes="224px"
              preload
              className="w-48 h-48 sm:w-56 sm:h-56 rounded-full object-cover border border-foreground/20 shadow-xl shadow-foreground/10"
            />
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-20 fade-in" style={{ animationDelay: "0.3s" }}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-center">
            About Me
          </h2>
          <div className="max-w-3xl mx-auto text-center text-lg opacity-90">
            <p>
              I am a working student backend developer at Firmway in Frankfurt and
              worked as a software engineer at Mphasis from 2020 to 2023. I am
              completing a Master&apos;s in Computer Science for Digital Media at
              Bauhaus-Universität Weimar and writing my thesis at Fraunhofer IOSB-AST.
              I am looking for a full-time backend role around Frankfurt.
            </p>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="py-20 fade-in" style={{ animationDelay: "0.2s" }}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-center">
            Experience
          </h2>
          <div className="space-y-6">
            {jobs.map((job) => (
              <div
                key={job.company}
                className="border border-foreground/20 rounded-lg p-4 sm:p-6"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 mb-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold">{job.company}</h3>
                    <p className="text-sm">{job.role}</p>
                  </div>
                  <div className="text-sm opacity-70 sm:text-right shrink-0">
                    <p>{job.period}</p>
                    <p>{job.location}</p>
                  </div>
                </div>
                <ul className="list-disc pl-5 space-y-2 text-sm opacity-80">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {job.tech && (
                  <p className="text-sm font-medium mt-4">Tech environment: {job.tech}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section
          id="projects"
          className="py-20 fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-center">
            Projects
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10">
            <aside className="hidden sm:block w-40 shrink-0">
              <h3 className="font-semibold mb-4">Filter by Tech</h3>
              <ul className="space-y-2 text-sm">
                {categories.map((cat) => (
                  <li
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`cursor-pointer hover:opacity-70 ${filter === cat ? "font-bold underline" : ""}`}
                  >
                    {cat}
                  </li>
                ))}
              </ul>
            </aside>
            <div className="flex-1">
              <div className="sm:hidden mb-6 w-full">
                <div className="flex gap-2 overflow-x-auto whitespace-nowrap pb-2 -mx-1 px-1">
                  {categories.map((cat) => {
                    const active = filter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setFilter(cat)}
                        className={`shrink-0 px-3 py-2 rounded-md text-sm border transition-all ${active
                          ? "border-foreground/60 font-semibold"
                          : "border-foreground/25 hover:border-foreground/40"
                          }`}
                        aria-pressed={active}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="grid gap-5 sm:gap-8 sm:grid-cols-2">
                {filteredProjects.map((p, i) => (
                  <div
                    key={i}
                    className="border border-foreground/20 rounded-lg p-4 sm:p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    <h3 className="text-lg sm:text-xl font-semibold mb-2">{p.title}</h3>
                    <p className="text-sm opacity-80 mb-4">{p.description}</p>
                    <p className="text-sm font-medium mb-4">Tech: {p.tech}</p>
                    <div className="flex gap-4">
                      <a
                        href={p.github}
                        className="text-sm underline hover:opacity-70"
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-20 fade-in" style={{ animationDelay: "0.4s" }}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-center">
            Skills
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillSections.map((section) => (
              <div
                key={section.title}
                className="border border-foreground/15 rounded-xl p-5"
              >
                <h3 className="font-semibold uppercase tracking-wide text-xs opacity-50 mb-4">
                  {section.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {section.items.map((item) => (
                    <span
                      key={item.label}
                      className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-md border border-foreground/15 hover:border-foreground/40 transition-colors"
                    >
                      {item.icon && <span className="text-base">{item.icon}</span>}
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Resume */}
        <section id="resume" className="py-20 fade-in" style={{ animationDelay: "0.35s" }}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-center">
            Resume
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6 text-center">
            <a
              href="/resume-en.pdf"
              download
              className="px-6 py-3 border border-foreground/30 rounded-md hover:bg-foreground hover:text-background transition-all flex items-center justify-center gap-2"
            >
              <FaFilePdf /> English
            </a>
            <a
              href="/resume-de.pdf"
              download
              className="px-6 py-3 border border-foreground/30 rounded-md hover:bg-foreground hover:text-background transition-all flex items-center justify-center gap-2"
            >
              <FaFilePdf /> Deutsch
            </a>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20 fade-in" style={{ animationDelay: "0.5s" }}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-center">
            Contact
          </h2>
          <div className="max-w-xl mx-auto text-center space-y-6">
            <p className="text-lg opacity-90">
              Feel free to reach out if you would like to collaborate, discuss an
              opportunity, or just say hello.
            </p>
            <div className="space-y-4">
              <a
                href="mailto:sudarshangopalakrishna@gmail.com"
                className="block text-lg underline hover:opacity-70"
              >
                sudarshangopalakrishna@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/sudarshan-gopalakrishna/"
                target="_blank"
                rel="noreferrer"
                className="block text-lg underline hover:opacity-70"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/gopalakrishnasudarshan/"
                target="_blank"
                rel="noreferrer"
                className="block text-lg underline hover:opacity-70"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-10 text-center text-sm opacity-60 border-t border-foreground/10 mt-20">
          © Sudarshan — Built with Next.js & Tailwind CSS
        </footer>

      </div>
    </main>
  );
}
