import { useState, useCallback, useEffect, useRef } from "react";
import "./styles/Work.css";
import { MdArrowOutward } from "react-icons/md";

const projects = [
  {
    title: "Cartoonify Image",
    category: "Image-processing app that turns photos into cartoon-style images",
    tools: "Python, OpenCV, NumPy, Pillow",
    image: "/images/cartoonify.png",
    link: "",
    accent: "#a78bfa",
  },
  {
    title: "Defence Management System",
    category: "Responsive dashboard for managing defence-related records",
    tools: "HTML, CSS, SQL, Python",
    image: "/images/defence.png",
    link: "",
    accent: "#5eead4",
  },
];

const Work = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Intersection observer for staggered reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"));
          if (entry.isIntersecting) {
            setVisibleCards((prev) => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent, index: number) => {
      const card = cardRefs.current[index];
      if (!card) return;
      const rect = card.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    },
    []
  );

  return (
    <div className="work-section" id="work" ref={sectionRef}>
      <div className="work-container section-container">
        {/* Section Header */}
        <div className="work-header">
          <div className="work-header-line" />
          <h2>
            Featured <span>Projects</span>
          </h2>
          <p className="work-subtitle">
            Academic projects in image processing and database management.
          </p>
        </div>

        {/* Project Counter */}
        <div className="work-counter">
          <span className="work-counter-num">{projects.length}</span>
          <span className="work-counter-label">Projects</span>
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`gallery-card ${
                visibleCards.has(index) ? "gallery-card--visible" : ""
              } ${activeCard === index ? "gallery-card--active" : ""}`}
              data-index={index}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
              onMouseMove={(e) => handleMouseMove(e, index)}
              style={
                {
                  "--card-accent": project.accent,
                  "--delay": `${index * 0.08}s`,
                  "--mouse-x": `${mousePos.x}px`,
                  "--mouse-y": `${mousePos.y}px`,
                } as React.CSSProperties
              }
            >
              {/* Glow effect on hover */}
              <div className="gallery-card-glow" />

              {/* Project Number */}
              <div className="gallery-card-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              {/* Image */}
              <div className="gallery-card-image">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />
                <div className="gallery-card-image-overlay" />
              </div>

              {/* Content */}
              <div className="gallery-card-content">
                <h3 className="gallery-card-title">{project.title}</h3>
                <p className="gallery-card-category">{project.category}</p>

                {/* Tech pills */}
                <div className="gallery-card-tools">
                  {project.tools.split(", ").map((tool, i) => (
                    <span key={i} className="gallery-tool-pill">
                      {tool}
                    </span>
                  ))}
                </div>

                {/* Link */}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gallery-card-link"
                    data-cursor="disable"
                  >
                    <span>View Project</span>
                    <MdArrowOutward />
                  </a>
                )}
              </div>

              {/* Border accent line */}
              <div className="gallery-card-accent-line" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
