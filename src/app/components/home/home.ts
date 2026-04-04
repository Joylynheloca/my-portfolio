import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  template: `
    <div class="hero">
      <div class="hero-content">
        <h1 class="animate-fade-in">Hello, I'm Joylyn</h1>
        <p class="animate-slide-up">I am a BS Information Technology student and a Full-time Mom</p>
        <div class="cta animate-slide-up-delayed">
          <a href="#projects" class="primary-btn">View Projects</a>
          <a href="#contact" class="secondary-btn">Contact Me</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .hero {
      position: relative;
      text-align: center;
      padding: 150px 20px;
      border-radius: 15px;
      overflow: hidden;
      color: white;
      min-height: 400px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .hero-content {
      position: relative;
      z-index: 1;
      max-width: 800px;
    }

    h1 {
      font-size: 4rem;
      margin-bottom: 1.5rem;
      color: #ffffff;
      font-weight: 800;
      text-shadow: 0 4px 15px rgba(0,0,0,0.8), 0 0 20px rgba(52, 152, 219, 0.4);
      letter-spacing: 1px;
    }

    p {
      font-size: 1.6rem;
      color: #ffffff;
      font-weight: 600;
      max-width: 700px;
      margin: 0 auto 2.5rem;
      text-shadow: 0 2px 10px rgba(0,0,0,0.8);
      letter-spacing: 0.5px;
    }
    .cta {
      display: flex;
      justify-content: center;
      gap: 1rem;
    }
    .primary-btn {
      padding: 12px 30px;
      background-color: #ffffff;
      color: #000000;
      border: 2px solid #3498db;
      border-radius: 5px;
      font-size: 1rem;
      font-weight: bold;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      display: inline-block;
    }
    .primary-btn:hover {
      background-color: #3498db;
      color: white;
      transform: translateY(-3px);
      box-shadow: 0 5px 15px rgba(52, 152, 219, 0.3);
    }
    .secondary-btn {
      padding: 12px 30px;
      background-color: #ffffff;
      color: #000000;
      border: 2px solid #3498db;
      border-radius: 5px;
      font-size: 1rem;
      font-weight: bold;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      display: inline-block;
    }
    .secondary-btn:hover {
      background-color: #3498db;
      color: white;
      transform: translateY(-3px);
      box-shadow: 0 5px 15px rgba(52, 152, 219, 0.3);
    }

    /* Animations */
    .animate-fade-in {
      animation: fadeIn 1.2s ease-out forwards;
    }

    .animate-slide-up {
      animation: slideUp 1s ease-out forwards;
      opacity: 0;
    }

    .animate-slide-up-delayed {
      animation: slideUp 1s ease-out 0.5s forwards;
      opacity: 0;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `]
})
export class HomeComponent {}
