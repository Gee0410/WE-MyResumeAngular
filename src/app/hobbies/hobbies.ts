import { Component } from '@angular/core';

@Component({
  selector: 'app-hobbies',
  standalone: true,
  template: `

<main>
    <section class="page-header">
        <div class="container">
            <h2>My Hobbies & Interests</h2>
            <p>Beyond coding, here's what fuels my creativity and passion</p>
        </div>
    </section>

    <section class="section">
        <div class="container">
            <div class="hobbies-grid">
                <div class="hobby-card">
                    <div class="hobby-image">📷</div>
                    <h3>Photography</h3>
                    <p>I enjoy capturing nature and human moments through my lens...</p>
                    <div class="hobby-tags">
                        <span class="tag">Nature</span>
                        <span class="tag">Portraits</span>
                        <span class="tag">Street</span>
                    </div>
                </div>

                <div class="hobby-card">
                    <div class="hobby-image">✈️</div>
                    <h3>Travel</h3>
                    <p>I love discovering new cultures and cuisines around the world...</p>
                    <div class="hobby-tags">
                        <span class="tag">Culture</span>
                        <span class="tag">Food</span>
                        <span class="tag">Adventure</span>
                    </div>
                </div>

                <div class="hobby-card">
                    <div class="hobby-image">🏸</div>
                    <h3>Sports</h3>
                    <p>I enjoy staying active through swimming, jogging, and playing badminton...</p>
                    <div class="hobby-tags">
                        <span class="tag">Swimming</span>
                        <span class="tag">Jogging</span>
                        <span class="tag">Badminton</span>
                    </div>
                </div>

                <div class="hobby-card">
                    <div class="hobby-image">💻</div>
                    <h3>Coding Projects</h3>
                    <p>I build small projects to learn new concepts and experiment with different technologies...</p>
                    <div class="hobby-tags">
                        <span class="tag">Web Dev</span>
                        <span class="tag">Learning</span>
                        <span class="tag">Innovation</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
</main>
  `,
})
export class HobbiesComponent {}
