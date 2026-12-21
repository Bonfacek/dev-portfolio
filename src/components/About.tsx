import React, { useEffect, useRef, useState } from "react"
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaJava, FaDocker, FaLinux, FaTerminal, FaAws, FaGitAlt, FaBootstrap } from "react-icons/fa"
import { SiRedux, SiNextdotjs, SiSpringboot, SiRedis, SiApachekafka, SiMysql, SiPostgresql, SiTypescript, SiNestjs, SiTailwindcss, SiGraphql, SiGithubactions } from "react-icons/si"

// Icon colors are dark enough to read on parchment
const frontendSkills = [
  { name: "HTML",       icon: <FaHtml5      className="text-orange-600" size={18} /> },
  { name: "CSS",        icon: <FaCss3Alt    className="text-blue-600"   size={18} /> },
  { name: "JavaScript", icon: <FaJs         className="text-yellow-600" size={18} /> },
  { name: "Redux",      icon: <SiRedux      className="text-purple-700" size={18} /> },
  { name: "React",      icon: <FaReact      className="text-cyan-700"   size={18} /> },
  { name: "Next.js",    icon: <SiNextdotjs  className="text-black"      size={18} /> },
]

frontendSkills.push(
  { name: "TypeScript", icon: <SiTypescript className="text-blue-700" size={18} /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-700" size={18} /> },
  { name: "Bootstrap", icon: <FaBootstrap className="text-purple-700" size={18} /> },
  { name: "React Native", icon: <FaReact className="text-blue-700" size={18} /> },
)

const backendSkills = [
  { name: "Java",        icon: <FaJava        className="text-red-700"   size={18} /> },
  { name: "Spring Boot", icon: <SiSpringboot  className="text-green-700" size={18} /> },
  { name: "Redis",       icon: <SiRedis       className="text-red-600"   size={18} /> },
  { name: "Kafka",       icon: <SiApachekafka className="text-black"     size={18} /> },
]

backendSkills.push(
  { name: "NestJS", icon: <SiNestjs className="text-red-700" size={18} /> },
  { name: "GraphQL", icon: <SiGraphql className="text-pink-700" size={18} /> },
)

const dbSkills = [
  { name: "MySQL",      icon: <SiMysql      className="text-blue-700"   size={18} /> },
  { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-800"   size={18} /> },
]

const cloudSkills = [
  { name: "Docker", icon: <FaDocker className="text-blue-700" size={18} /> },
  { name: "AWS S3", icon: <FaAws className="text-black" size={18} /> },
  { name: "Git", icon: <FaGitAlt className="text-orange-700" size={18} /> },
  { name: "GitHub Actions", icon: <SiGithubactions className="text-blue-700" size={18} /> },
  { name: "Linux", icon: <FaLinux className="text-black" size={18} /> },
  { name: "Bash", icon: <FaTerminal className="text-gray-800" size={18} /> },
]

const testingSkills = [
  "Unit testing", "Integration testing", "End-to-end testing", "JUnit and Mockito",
  "Clean Architecture", "SOLID principles", "Design patterns", "Distributed systems",
].map((name) => ({ name }))

const experience = [
  { name: "Full Stack Developer", note: "Jawatech Engineering Solutions, Aug to Dec 2025. Cut GraphQL latency by about 40% with DataLoader." },
  { name: "Backend Engineer (contract)", note: "School Management System, Aug to Dec 2025. Kafka event streaming across 10+ microservices." },
  { name: "Web Developer Trainee", note: "Remote, Jan to Jul 2024. Portfolio site in React with a 95+ Lighthouse score." },
]

const education = [
  { name: "Self-taught software engineer", note: "2022 to present. Data structures, algorithms and system design." },
  { name: "Learning platforms", note: "freeCodeCamp, The Odin Project and Udemy." },
]

type Item = { name: string; icon?: React.ReactNode; note?: string; href?: string }

// Ragged left and right edges of the parchment
const tornEdges = `polygon(
  0% 0%, 100% 0%, 99% 12%, 100% 24%, 96% 26%, 99.5% 29%, 98.5% 45%, 100% 58%,
  99% 72%, 95.5% 74%, 99.5% 77%, 98.5% 90%, 100% 100%,
  0% 100%, 1% 86%, 0% 73%, 4% 71%, 0.5% 68%, 1.5% 52%, 0% 38%,
  1% 22%, 4.5% 20%, 0.5% 17%, 1.5% 8%
)`

function Knob({ side }: { side: "left" | "right" }) {
  return (
    <div
      className={`absolute top-1/2 -translate-y-1/2 flex items-center ${
        side === "left" ? "left-0" : "right-0 flex-row-reverse"
      }`}
    >
      {/* rounded tip, neck, brass ring, end disc */}
      <div className="w-4 h-6 rounded-full" style={{ background: "radial-gradient(circle at 35% 30%, #b9784a, #4a2410)" }} />
      <div className="w-1.5 h-3" style={{ background: "linear-gradient(#8a5230, #3d1d0c)" }} />
      <div className="w-1 h-7" style={{ background: "linear-gradient(#f5d27a, #8a6418)" }} />
      <div className="w-2 h-11 rounded-sm" style={{ background: "linear-gradient(#9a5c34, #4a2410 60%, #2b1408)" }} />
    </div>
  )
}

// Mixes the card color into white (light) or black (dark)
const mix = (color: string, amount: number, base = "#bdb4a0") =>
  `color-mix(in srgb, ${color} ${amount}%, ${base})`

function Roll({ color, turn, travel, title }: { color: string; turn: number; travel: number; title?: string }) {
  return (
    <div
      className="relative z-10"
      // the roll is fat when closed and slims as paper comes off it
      style={{ height: 68 - turn * 24, transform: "translateZ(2px)" }}
    >
      <div className="absolute inset-0" style={{ filter: "saturate(0.55) brightness(0.85)" }}>
        <Knob side="left" />
        <Knob side="right" />
      </div>
      {/* the rolled paper: light in the middle, shaded top and bottom */}
      <div
        className="absolute inset-y-0"
        style={{
          left: 26,
          right: 26,
          borderRadius: "8px / 50%",
          background:
            `linear-gradient(to bottom, ${mix(color, 70, "black")} 0%, ${mix(color, 45)} 18%, ${mix(color, 25)} 36%, ${mix(color, 50)} 68%, ${mix(color, 65, "black")} 100%)`,
          boxShadow: "0 8px 12px rgba(0,0,0,0.55)",
        }}
      />
      {/* creases that move as the roll turns */}
      <div
        className="absolute inset-y-0"
        style={{
          left: 28,
          right: 28,
          background:
            "repeating-linear-gradient(to bottom, transparent 0 8px, rgba(0,0,0,0.22) 8px 10px, rgba(255,255,255,0.18) 10px 11px, transparent 11px 17px, rgba(0,0,0,0.1) 17px 23px)",
          backgroundPositionY: travel,
        }}
      />
      {title && (
        <h3
          className="absolute inset-0 flex items-center justify-center text-lg font-bold font-serif"
          style={{ color: mix(color, 25, "black") }}
        >
          {title}
        </h3>
      )}
    </div>
  )
}

function ScrollCard({
  title,
  skills,
  color,
  offset = 0,
}: {
  title: string
  skills: Item[]
  color: string
  offset?: number
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [vertical, setVertical] = useState(0) // how far the page has scrolled to the row
  const [centered, setCentered] = useState(0) // 1 in the middle of the row, 0 one place away
  const progress = vertical * centered // 0 = closed, 1 = open
  const paperRef = useRef<HTMLDivElement | null>(null)
  const [paperHeight, setPaperHeight] = useState(0)

  useEffect(() => {
    const paper = paperRef.current
    if (!paper) return
    const sizer = new ResizeObserver(() => setPaperHeight(paper.offsetHeight))
    sizer.observe(paper)
    return () => sizer.disconnect()
  }, [])

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVertical(1)
      setCentered(1)
      return
    }
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (!ref.current) return
        const vh = window.innerHeight
        const top = ref.current.getBoundingClientRect().top
        // starts opening at 100% of the screen height, fully open at 70%
        const p = (vh * (1 - offset) - top) / (vh * 0.3)
        const page = document.documentElement
        const atEnd = window.scrollY > 0 && vh + window.scrollY >= page.scrollHeight - 2
        setVertical(atEnd ? 1 : Math.min(1, Math.max(0, p)))

        const row = ref.current.closest("[data-row]")
        if (!row) return
        const card = ref.current.getBoundingClientRect()
        const box = row.getBoundingClientRect()
        const width = ref.current.offsetWidth
        // how many places this scroll is from the middle: 0, 1, 2, 3...
        const steps = Math.abs(card.left + card.width / 2 - box.left - box.width / 2) / (width + 24)
        // place of the last scroll that fits on screen (at least 2, so neighbours stay partly open)
        const edge = Math.max(2, Math.floor((box.width - width) / 2 / (width + 24)))
        setCentered(Math.max(0, 1 - steps / edge))
      })
    }
    update()
    window.addEventListener("scroll", update, true)
    window.addEventListener("resize", update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", update, true)
      window.removeEventListener("resize", update)
    }
  }, [offset])

  return (
    <div ref={ref} className="w-full" style={{ perspective: "900px", minHeight: paperHeight + 112 }}>
    <div
      className="w-full"
      style={{
        transformStyle: "preserve-3d",
        transform: `rotateX(${(1 - vertical) * 35}deg)`,
        transition: "transform 0.4s ease-out",
      }}
    >
      <Roll color={color} turn={progress} travel={-progress * paperHeight} title={title} />

      {/* the window grows with the scroll; the paper feeds out of the bottom roll */}
      <div
        className="relative overflow-hidden flex flex-col justify-end"
        style={{ height: progress * paperHeight, margin: "-6px 36px" }}
      >
        <div ref={paperRef} className="shrink-0">
          <div className="relative px-4 pt-8 pb-9">
            {/* paper sits on its own layer so the torn edges never cut the text */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: tornEdges,
                background: `
                  linear-gradient(to bottom, ${mix(color, 45, "transparent")}, transparent 36px, transparent calc(100% - 30px), ${mix(color, 35, "transparent")}),
                  linear-gradient(to right, ${mix(color, 30, "transparent")}, transparent 18%, transparent 82%, ${mix(color, 30, "transparent")}),
                  linear-gradient(135deg, transparent 48%, rgba(255,255,255,0.08) 50%, transparent 52%),
                  ${mix(color, 24)}
                `,
              }}
            />

            <div className="relative">
              <ul className={`grid gap-2.5 ${skills.some((s) => s.note) ? "grid-cols-1" : "grid-cols-2"}`}>
                {skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center gap-1.5 px-2 py-2.5 rounded-md border bg-white/20"
                    style={{ borderColor: mix(color, 40, "transparent") }}
                  >
                    {skill.icon}
                    <div className="text-gray-900 text-sm">
                      {skill.href ? (
                        <a href={skill.href} target="_blank" rel="noreferrer" className="font-semibold underline">
                          {skill.name}
                        </a>
                      ) : (
                        <span className="font-medium">{skill.name}</span>
                      )}
                      {skill.note && <p className="mt-1 text-xs leading-relaxed">{skill.note}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Roll color={color} turn={progress} travel={progress * paperHeight} />
    </div>
    </div>
  )
}

// One horizontal row; each scroll turns in 3D according to its distance from the middle
function ScrollRow({ children }: { children: React.ReactNode }) {
  const rowRef = useRef<HTMLDivElement | null>(null)
  const drag = useRef<{ x: number; left: number } | null>(null)

  useEffect(() => {
    const row = rowRef.current
    if (!row || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const turn = () => {
      const box = row.getBoundingClientRect()
      Array.from(row.children).forEach((slot) => {
        const r = slot.getBoundingClientRect()
        const reach = Math.max(r.width, box.width / 2 - r.width / 2)
        const d = Math.max(-1, Math.min(1, (r.left + r.width / 2 - box.left - box.width / 2) / reach))
        const card = slot.firstElementChild as HTMLElement
        card.style.transform = `translateZ(${-Math.abs(d) * 140}px) rotateY(${-d * 45}deg) scale(${1 - Math.abs(d) * 0.35})`
        card.style.opacity = String(1 - Math.abs(d) * 0.35)
      })
    }
    turn()
    row.addEventListener("scroll", turn, { passive: true })
    window.addEventListener("resize", turn)
    return () => {
      row.removeEventListener("scroll", turn)
      window.removeEventListener("resize", turn)
    }
  }, [])

  const release = () => {
    drag.current = null
    if (rowRef.current) rowRef.current.style.scrollSnapType = "x mandatory"
  }

  return (
    <div className="w-full">
      <div
        ref={rowRef}
        data-row
        tabIndex={0}
        aria-label="Skills and experience"
        className="flex items-start gap-6 overflow-x-auto pt-8 pb-2 cursor-grab active:cursor-grabbing select-none [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: "none", scrollSnapType: "x mandatory", paddingInline: "calc(50% - min(170px, 41vw))" }}
        // mouse drag; touch screens and trackpads already swipe natively
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || (e.target as HTMLElement).closest("a")) return
          drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft }
          e.currentTarget.style.scrollSnapType = "none"
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          if (drag.current) e.currentTarget.scrollLeft = drag.current.left - (e.clientX - drag.current.x)
        }}
        onPointerUp={release}
        onPointerCancel={release}
      >
        {children}
      </div>

    </div>
  )
}

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="min-h-0 flex flex-col items-center justify-start bg-gradient-to-r from-black via-emerald-950 to-black px-4 lg:px-10 py-5"
    >
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-emerald-400 mb-2">About Me</h2>
        <div className="flex items-center justify-center gap-2 mt-2">
          <div className="h-px w-16 bg-emerald-800" />
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <div className="h-px w-16 bg-emerald-800" />
        </div>
      </div>

      <div className="max-w-7xl w-full mb-16">
        <p className="text-white/70 text-lg leading-relaxed font-medium">
          I'm <span className="text-emerald-400 font-semibold">Karanis</span>, a
          backend-focused full stack software engineer with 3+ years of experience designing and
          delivering scalable, production-grade web applications and financial infrastructure. I work
          mainly with Java (Spring Boot), TypeScript (NestJS), PostgreSQL, Redis, Kafka, Docker and AWS,
          building microservices, event-driven systems and REST and GraphQL APIs. I care about clean
          architecture, SOLID principles and high-performance backend systems.
        </p>
      </div>

      <ScrollRow>
        {[
          { title: "Frontend",         skills: frontendSkills, color: "#5f7565" },
          { title: "Backend",          skills: backendSkills, color: "#716779" },
          { title: "Databases",        skills: dbSkills, color: "#8f7652" },
          { title: "Cloud & DevOps",   skills: cloudSkills, color: "#5e7280" },
          { title: "Testing & Design", skills: testingSkills, color: "#8a6660" },
          { title: "Experience",       skills: experience, color: "#5f7565" },
          { title: "Education",        skills: education, color: "#8f7652" },
        ].map((card) => (
          <div key={card.title} className="shrink-0 snap-center w-[min(340px,82vw)]" style={{ perspective: "900px" }}>
            <div>
              <ScrollCard {...card} />
            </div>
          </div>
        ))}
      </ScrollRow>
    </section>
  )
}

export default About