import { motion } from "motion/react";
import { Activity, Cloud, Container, Cpu, Database, GitBranch, GitMerge, Layers, Lock, MapPin, RefreshCw, Server, Shield, Terminal, TrendingDown, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { awards, education, experience, profile, skills } from "../data/portfolio";

const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 } };

export const Hero = () => (
  <section id="top" className="hero-section">
    <div className="hero-grid" />
    <div className="hero-orb hero-orb-one" /><div className="hero-orb hero-orb-two" />
    <motion.div {...reveal} className="hero-content">
      <div className="status-pill"><span /> Available for opportunities</div>
      <p className="hero-kicker">Cloud · DevOps · Platform Engineering</p>
      <h1><span>Abhijeet</span><strong>Singh</strong></h1>
      <p className="hero-summary">I design secure, scalable cloud infrastructure that reduces cost, improves reliability, and keeps releases moving.</p>
      <div className="hero-chips">
        <span><TrendingDown /> Cost Optimizer</span><span><Zap /> CI/CD Builder</span><span><Shield /> AWS Security</span><span><Activity /> High Availability</span>
      </div>
      <div className="hero-actions"><a href="#experience" className="button button-primary">View experience</a><a href="#contact" className="button button-secondary">Let’s connect</a></div>
    </motion.div>
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="hero-location"><MapPin size={14} /> {profile.location}</motion.div>
  </section>
);

export const About = () => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      let start = 0;
      const interval = window.setInterval(() => {
        start += 0.1;
        if (start >= 3.5) { setCount(3.5); window.clearInterval(interval); }
        else setCount(start);
      }, 40);
      observer.disconnect();
    }, { threshold: 0.35 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="section section-tinted">
      <div className="container-xl section-shell">
        <div className="row g-4 g-lg-5 align-items-center">
          <motion.div {...reveal} className="col-12 col-md-5 about-stat">
            <p className="eyebrow">Experience</p>
            <div className="experience-number">{count.toFixed(1)}<span>+</span></div>
            <p className="experience-label">Years in cloud operations</p>
            <div className="stat-grid">
              <div><strong>4</strong><span>Awards</span></div>
              <div><strong>18+</strong><span>AWS services</span></div>
              <div><strong>10+</strong><span>Tools</span></div>
              <div><strong>∞</strong><span>Uptime goal</span></div>
            </div>
          </motion.div>
          <motion.div {...reveal} className="col-12 col-md-7 about-copy">
            <p className="eyebrow">About me</p>
            <h2>Infrastructure should feel <em>invisible.</em></h2>
            <p>I started with curiosity about how applications run beyond the browser. That curiosity became a career focused on reliable platforms, thoughtful automation, and practical cloud cost management.</p>
            <p>Today I work across AWS, containers, CI/CD, security, monitoring, and disaster recovery—building systems that teams can trust.</p>
            <div className="tag-row">
              {["AWS Expert", "CI/CD Builder", "Cost Optimizer", "Security-First", "Container Native"].map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const Experience = () => {
  const icons = [Cloud, Container, TrendingDown, GitMerge, Layers, Shield, TrendingDown, Server];
  return <section id="experience" className="section"><div className="section-shell">
    <motion.div {...reveal} className="section-heading"><p className="eyebrow">Career</p><h2>Professional experience</h2></motion.div>
    <motion.article {...reveal} className="experience-card"><div className="experience-header"><div><p className="experience-role">{experience.role}</p><p>{experience.company} · Gurugram</p></div><div className="experience-period"><span />{experience.period}</div></div><div className="experience-body">
      {experience.bullets.map((bullet, index) => { const Icon = icons[index]; return <motion.div key={bullet} {...reveal} className="experience-bullet"><div><Icon size={15} /></div><p>{bullet}</p></motion.div>; })}
    </div></motion.article>
  </div></section>;
};

export const Skills = () => {
  const awsIcons = [Server, RefreshCw, Container, Layers, Database, Cloud, Shield, GitBranch];
  const toolIcons = [Container, SettingsIcon, GitBranch, GitBranch, Terminal, Terminal, Server, Server];
  function SettingsIcon(props: any) { return <Cpu {...props} />; }
  return <section id="skills" className="section section-tinted"><div className="section-shell"><motion.div {...reveal} className="section-heading"><p className="eyebrow">Capabilities</p><h2>Technical arsenal</h2></motion.div>
    {[{ title: "AWS ecosystem", items: skills.aws, icons: awsIcons }, { title: "DevOps & platforms", items: skills.tools, icons: toolIcons }].map((group) => <div className="skill-group" key={group.title}><p>{group.title}</p><div className="skill-grid">{group.items.map((skill, index) => { const Icon = group.icons[index % group.icons.length]; return <motion.div key={skill} {...reveal} className="skill-card"><Icon size={16} /><span>{skill}</span></motion.div>; })}</div></div>)}
  </div></section>;
};

export const Awards = () => (
  <section id="awards" className="section">
    <div className="container-xl section-shell">
      <motion.div {...reveal} className="section-heading">
        <p className="eyebrow">Recognition</p>
        <h2>Awarded impact</h2>
        <p>Recognition earned through four consecutive years of delivery.</p>
      </motion.div>
      <div className="row g-3 g-md-4">
        {awards.map((award, index) => (
          <div className="col-12 col-sm-6 col-lg-3" key={award.title}>
            <motion.article {...reveal} transition={{ delay: index * 0.08 }} className="award-card h-100">
              <span className="award-year">{award.year}</span>
              <div className="award-mark">◆</div>
              <h3>{award.title}</h3>
              <p>{award.detail}</p>
            </motion.article>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const EducationTraining = () => <section className="section section-tinted"><div className="section-shell split-section">
  <motion.div {...reveal}><p className="eyebrow">Education</p><h2 className="small-heading">Academic foundation</h2><div className="timeline">{education.map((item) => <article key={item.degree}><span>{item.year}</span><div><h3>{item.degree}</h3><p>{item.institution}</p></div></article>)}</div></motion.div>
  <motion.div {...reveal}><p className="eyebrow">Training</p><h2 className="small-heading">Continuous learning</h2><div className="training-list"><article><Cloud /><div><h3>Cloud & DevOps Engineering</h3><p>5-month hands-on professional program</p></div></article><article><Server /><div><h3>Amazon EC2 Fundamentals</h3><p>AWS Skill Builder · Self-paced</p></div></article></div></motion.div>
</div></section>;
