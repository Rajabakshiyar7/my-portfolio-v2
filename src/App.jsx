import { useEffect, useState } from 'react'
import './App.css'

const skills = [
  { name: 'HTML5', category: 'Structure' },
  { name: 'CSS3', category: 'Styling' },
  { name: 'JavaScript', category: 'Programming' },
  { name: 'React', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'MySQL', category: 'Database' },
]

const projects = [
  {
    number: '01',
    name: 'Employee Management System',
    category: 'WEB APPLICATION',
    description:
      'A platform for managing employees, departments, attendance, leave requests and salary records.',
    tech: ['React', 'JavaScript', 'MySQL'],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/Rajabakshiyar7/employee_management',
      },
    ],
  },
  {
    number: '02',
    name: 'Quotation Management',
    category: 'BUSINESS TOOL',
    description:
      'A quotation management system for handling customers, creating quotations and generating PDF documents.',
    tech: ['React', 'Node.js', 'MySQL'],
    links: [
      {
        label: 'Frontend',
        url: 'https://github.com/Rajabakshiyar7/webedge_solutions_Quotation_management',
      },
      {
        label: 'Backend',
        url: 'https://github.com/Rajabakshiyar7/webedge_solutions_Quotation_management_Backend',
      },
    ],
  },
  {
    number: '03',
    name: 'Foodie Hub',
    category: 'FOOD WEBSITE',
    description:
      'A food-focused web project built to explore frontend development and create an engaging browsing experience.',
    tech: ['React', 'JavaScript', 'CSS'],
    links: [
      {
        label: 'Frontend',
        url: 'https://github.com/Rajabakshiyar7/Foodie_hub-frontend',
      },
      {
        label: 'Backend',
        url: 'https://github.com/Rajabakshiyar7/Foodie_hub-Backend',
      },
    ],
  },
]

const smallProjects = [
  {
    name: 'Age Calculator',
    description: 'Calculate age from a date of birth.',
    url: 'https://github.com/Rajabakshiyar7/Age-calculator-project',
  },
]


function App() {
  const fullText = 'a fullstack developer.'
  const [typedText, setTypedText] = useState('')

useEffect(() => {
  let index = 0
  let deleting = false

  const typing = setInterval(() => {
    if (!deleting) {
      index++
      setTypedText(fullText.slice(0, index))

      if (index >= fullText.length) {
        deleting = true
      }
    } else {
      index--
      setTypedText(fullText.slice(0, index))

      if (index <= 0) {
        deleting = false
      }
    }
  }, 100)

  return () => clearInterval(typing)
}, [])

  return (

    <div className="portfolio">
      <header className="navbar">
        <a className="brand" href="#home">
          raja<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#work">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          className="nav-github"
          href="https://github.com/Rajabakshiyar7"
          target="_blank"
          rel="noreferrer"
        >
          GitHub <span>↗</span>
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-main">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="green-line"></span>
                HELLO, I'M RAJA BAKSHIYAR
              </p>

              
              <h1 className="hero-heading">
                <span className="heading-line">I am</span>
                  <span className="typing-line">
                    {typedText}
                   <span className="typing-cursor">|</span>
                 </span>
              </h1>

              <p className="hero-description">
                A developer in the making, learning full stack development
                and building things along the way.
              </p>

              <div className="hero-actions">
                <a href="#work" className="button-primary">
                  Explore my work <span>↗</span>
                </a>
                <a href="#about" className="text-link">
                  More about me <span>↓</span>
                </a>
              </div>
            </div>

            <div className="hero-aside">
              <div className="monogram">
                RB<span>.</span>
              </div>
              <p className="aside-caption">
                CURIOUS BY NATURE.
                <br />
                BUILT THROUGH PRACTICE.
              </p>
              <div className="aside-divider"></div>
              <p className="aside-note">
                Currently learning, experimenting and turning ideas into
                working projects.
              </p>
            </div>
          </div>

          <div className="hero-bottom">
            <span>DEVELOPER PORTFOLIO</span>
            <a href="#about">SCROLL TO EXPLORE ↓</a>
          </div>
        </section>

        <section className="about section-wrap" id="about">
          <div className="section-index">
            <span>01 / ABOUT</span>
            <span className="index-line"></span>
          </div>

          <div className="about-layout">
            <div className="section-title">
              <p className="eyebrow">A LITTLE INTRODUCTION</p>
              <h2 className="about-heading">
               <span>The person</span>
                <span>behind the <em>code.</em></span>
              </h2>

            </div>

            <div className="about-text">
              <p className="about-lead">
                I'm Raja Bakshiyar  a developer learning to build useful,
                thoughtful experiences for the web.
              </p>
              <p>
                My journey into development is driven by curiosity and
                hands on learning. I enjoy taking an idea, working through
                the challenges and turning it into something functional.
              </p>
              <p>
                I'm currently developing my skills across frontend and
                backend technologies, one project at a time.
              </p>

              <div className="education">
                <p className="eyebrow">EDUCATION</p>
                <div className="education-row">
                  <span>01</span>
                  <div>
                    <h3>National English School</h3>
                    <p>Completed 10th standard</p>
                  </div>
                </div>
                <div className="education-row">
                  <span>02</span>
                  <div>
                    <h3>The Oxford Polytechnic</h3>
                    <p>Diploma in Computer Science</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section-wrap" id="skills">
          <div className="section-index">
            <span>02 / TOOLKIT</span>
            <span className="index-line"></span>
          </div>

          <div className="section-title">
            <p className="eyebrow">TECHNOLOGIES</p>
            <h2>
              My current
              <br />
              <em>toolkit.</em>
            </h2>
            <p className="section-intro">
              Technologies I've been learning and using to bring my projects
              to life.
            </p>
          </div>

          <div className="skills-list">
            {skills.map((skill, index) => (
              <div className="skill-row" key={skill.name}>
                <span className="skill-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{skill.name}</h3>
                <span className="skill-category">{skill.category}</span>
                <span className="skill-symbol">↗</span>
              </div>
            ))}
          </div>
        </section>

        <section className="work section-wrap" id="work">
          <div className="section-index">
            <span>03 / SELECTED WORK</span>
            <span className="index-line"></span>
          </div>

          <div className="work-heading">
            <div className="section-title">
              <p className="eyebrow">A FEW THINGS I'VE BUILT</p>
              <h2>
                Selected
                <br />
                <em>projects.</em>
              </h2>
            </div>

            <a
              className="all-projects-link"
              href="https://github.com/Rajabakshiyar7?tab=repositories"
              target="_blank"
              rel="noreferrer"
            >
              View all repositories <span>↗</span>
            </a>
          </div>

          <div className="projects-list">
            {projects.map((project) => (
              <article className="project" key={project.number}>
                <div className="project-number">{project.number}</div>

                <div className="project-content">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-tech">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="extras section-wrap">
          <div className="section-index">
            <span>04 / MORE EXPERIMENTS</span>
            <span className="index-line"></span>
          </div>

          <div className="extras-heading">
            <div className="section-title">
              <p className="eyebrow">SMALLER BUILDS</p>
              <h2>
                Beyond the
                <br />
                <em>big projects.</em>
              </h2>
            </div>
            <p className="section-intro">
              Smaller projects and experiments that are part of my learning
              journey.
            </p>
          </div>

          <div className="small-projects">
            {smallProjects.map((project) => (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="small-project"
                key={project.name}
              >
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                </div>
                <span>↗</span>
              </a>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-inner">
            <p className="eyebrow">05 / GET IN TOUCH</p>

            <h2>
              Let's build
              <br />
              <em>something together.</em>
            </h2>

            <p>
              Interested in my work or have an opportunity?
              Feel free to reach out.
            </p>

            <div className="contact-details">
              <a href="mailto:shariffm412@gmail.com">
                <span>EMAIL</span>
                shariffm412@gmail.com ↗
              </a>

              <a href="tel:+917204936836">
                <span>PHONE</span>
                +91 72049 36836 ↗
              </a>

              <a
                href="https://github.com/Rajabakshiyar7"
                target="_blank"
                rel="noreferrer"
              >
                <span>GITHUB</span>
                Rajabakshiyar7 ↗
              </a>
            </div>
          </div>

          <div className="contact-mark">
            RB<span>.</span>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          raja<span>.</span>
        </a>
        <p>Designed & built by Raja Bakshiyar</p>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  )
}

export default App
