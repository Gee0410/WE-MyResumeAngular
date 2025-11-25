import { Component } from '@angular/core';

@Component({
  selector: 'app-index',
  standalone: true,
  template: `
    <main>
      <section class="hero">
        <div class="container hero-content">
          <div class="profile-wrapper">
            <img src="img/Gee%20Sin%20Rou%20298556.jpg" alt="Profile Photo" class="profile-img">
            <div class="status-badge">Available for opportunities</div>
          </div>
          <h2 class="hero-title">Hello, I'm <span class="highlight">GEE SIN ROU</span></h2>
          <p class="hero-subtitle">Future Software Engineer | UX Enthusiast | Tech Explorer</p>
          <div class="cta-buttons">
            <a routerLink="contact" class="btn btn-primary">Get in Touch</a>
            <a href="#about" class="btn btn-secondary">Learn More</a>
          </div>
        </div>
      </section>

      <section id="about" class="section">
        <div class="container">
          <div class="section-header">
            <h3>About Me</h3>
            <div class="section-line"></div>
          </div>
          <p class="about-text">
            I am a passionate and motivated individual who loves designing, developing, and building creative solutions.
          </p>
        </div>
      </section>

      <section class="section section-alt">
        <div class="container">
          <div class="section-header">
            <h3>Technical Skills</h3>
            <div class="section-line"></div>
          </div>
          <div class="skills-grid">
            <div class="skill-card">
              <div class="skill-icon">💻</div>
              <h4>HTML & CSS</h4>
              <p>Building responsive and accessible web interfaces</p>
            </div>
            <div class="skill-card">
              <div class="skill-icon">☕</div>
              <h4>Java Programming</h4>
              <p>Object-oriented design and development</p>
            </div>
            <div class="skill-card">
              <div class="skill-icon">🤝</div>
              <h4>Team Collaboration</h4>
              <p>Agile workflows and version control</p>
            </div>
            <div class="skill-card">
              <div class="skill-icon">🎨</div>
              <h4>UI Design</h4>
              <p>User-centered design principles</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  `
})
export class IndexComponent {}
