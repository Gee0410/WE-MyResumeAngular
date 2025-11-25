import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  template: `
<main>
    <section class="page-header">
        <div class="container">
            <h2>Get In Touch</h2>
            <p>Feel free to reach out for collaborations, opportunities, or just to say hello!</p>
        </div>
    </section>

    <section class="section">
        <div class="container">
            <div class="contact-grid">
                <div class="contact-info">
                    <h3>Let's Connect</h3>
                    <p class="contact-intro">
                        I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                        Whether you have a question or just want to connect, I'd love to hear from you.
                    </p>

                    <div class="contact-methods">
                        <div class="contact-item">
                            <div class="contact-icon">📧</div>
                            <div class="contact-details">
                                <h4>Email</h4>
                                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sinrou0410@gmail.com">sinrou0410&#64;gmail.com</a>
                            </div>
                        </div>

                        <div class="contact-item">
                            <div class="contact-icon">💻</div>
                            <div class="contact-details">
                                <h4>GitHub</h4>
                                <a href="https://github.com/Gee0410" target="_blank">github.com/Gee0410</a>
                            </div>
                        </div>

                        <div class="contact-item">
                            <div class="contact-icon">📍</div>
                            <div class="contact-details">
                                <h4>Location</h4>
                                <p>Available for remote opportunities</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="contact-card-wrapper">
                    <div class="contact-card">
                        <h3>Quick Message</h3>
                        <p>Prefer to send a message directly? Use the links above to connect via your preferred platform.</p>
                        <div class="social-links">
                            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sinrou0410@gmail.com" class="social-btn">Email Me</a>
                            <a href="https://github.com/Gee0410" target="_blank" class="social-btn">GitHub</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</main>

  `
})
export class ContactComponent {}
