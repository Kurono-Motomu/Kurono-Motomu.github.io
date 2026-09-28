export const Header = () => {
  return (
    <header className="hero-section">
      <div className="badge">
        <span className="badge-dot"></span>
        Portfolio Under Construction
      </div>

      <h1>
        <span className="hero-title-text">Hi, I'm Phumipat Wongdaw</span>
        <span className="hero-wave"> 👋</span>
      </h1>

      <p className="subtitle">
        A passionate Frontend Developer from Thailand focused on crafting responsive, clean, and modern web experiences.
      </p>

      <div className="skills-wrapper">
        <span className="skill-pill">React</span>
        <span className="skill-pill">Next.js</span>
        <span className="skill-pill">TypeScript</span>
        <span className="skill-pill">Tailwind CSS</span>
        <span className="skill-pill">JavaScript</span>
      </div>
    </header>
  );
};