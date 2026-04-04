import { Component, signal, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="contact-container">
      <h2>Contact Me</h2>
      <div class="contact-info">
        <div class="contact-details">
          <button class="edit-btn" (click)="toggleEdit()" [title]="isEditing() ? 'Save' : 'Edit Contact Info'">
            @if (isEditing()) {
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            } @else {
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
              </svg>
            }
          </button>
          
          @if (isEditing()) {
            <input [(ngModel)]="contactTitle" class="edit-input-title">
            <textarea [(ngModel)]="contactDesc" rows="3" class="edit-textarea"></textarea>
            <div class="edit-list">
              <div class="edit-item">
                <label>Email:</label>
                <input [(ngModel)]="contactEmail">
              </div>
              <div class="edit-item">
                <label>GitHub:</label>
                <input [(ngModel)]="contactGithub">
              </div>
              <div class="edit-item">
                <label>Location:</label>
                <input [(ngModel)]="contactLocation">
              </div>
            </div>
          } @else {
            <h3>{{ contactTitle() }}</h3>
            <p>{{ contactDesc() }}</p>
            <ul>
              <li><strong>Email:</strong> {{ contactEmail() }}</li>
              <li><strong>GitHub:</strong> {{ contactGithub() }}</li>
              <li><strong>Location:</strong> {{ contactLocation() }}</li>
            </ul>
          }
        </div>
        <form class="contact-form">
          <input type="text" placeholder="Joylyn H. Padas" required>
          <input type="email" placeholder="joylynpadas@gmail.com" required>
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .contact-container {
      padding: 60px 20px;
      max-width: 1000px;
      margin: 0 auto;
      background-color: transparent;
      color: #ffffff;
    }
    h2 {
      text-align: center;
      font-size: 2rem;
      color: #3498db;
      margin-bottom: 2rem;
    }
    .contact-info {
      display: flex;
      gap: 2rem;
      max-width: 900px;
      margin: 0 auto;
    }
    .contact-details {
      flex: 1;
      position: relative;
      background: #1e1e1e;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      border: 2px solid #3498db;
      color: #ffffff;
    }
    .edit-btn {
      position: absolute;
      top: 15px;
      right: 15px;
      background: none;
      border: none;
      color: #3498db;
      cursor: pointer;
      padding: 8px;
      border-radius: 50%;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10;
    }
    .edit-btn:hover {
      background-color: rgba(255, 255, 255, 0.1);
      color: #2980b9;
      transform: scale(1.1);
    }
    .edit-input-title {
      width: 100%;
      background: transparent;
      border: 1px dashed #3498db;
      color: #3498db;
      font-weight: bold;
      font-size: 1.2rem;
      margin-bottom: 0.8rem;
      padding: 5px;
    }
    .edit-textarea {
      width: 100%;
      background: transparent;
      border: 1px dashed #3498db;
      color: #e0e0e0;
      font-family: inherit;
      padding: 8px;
      border-radius: 8px;
      margin-bottom: 1rem;
      resize: vertical;
      font-size: 0.9rem;
    }
    .edit-list {
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
    }
    .edit-item {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .edit-item label {
      width: 70px;
      color: #3498db;
      font-weight: bold;
      font-size: 0.85rem;
    }
    .edit-item input {
      flex: 1;
      background: transparent;
      border: 1px dashed #3498db;
      color: #ffffff;
      padding: 4px;
      font-size: 0.85rem;
    }
    .contact-details h3 {
      margin-bottom: 1rem;
      color: #3498db;
      font-size: 1.3rem;
    }
    .contact-details p {
      margin-bottom: 1.2rem;
      line-height: 1.5;
      color: #e0e0e0;
      font-size: 0.95rem;
    }
    .contact-details ul {
      list-style: none;
      padding: 0;
    }
    .contact-details li {
      margin-bottom: 0.8rem;
      color: #ffffff;
      font-size: 0.95rem;
    }
    .contact-form {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 0.8rem;
    }
    .contact-form input, .contact-form textarea {
      padding: 10px;
      border: 2px solid #3498db;
      border-radius: 5px;
      font-size: 0.9rem;
      font-weight: bold;
      color: #ffffff;
      background-color: #1e1e1e;
    }
    .contact-form button {
      padding: 10px;
      background-color: #3498db;
      color: white;
      border: none;
      border-radius: 5px;
      font-size: 0.95rem;
      cursor: pointer;
      transition: background 0.3s;
    }
    .contact-form button:hover {
      background-color: #2980b9;
    }
    @media (max-width: 768px) {
      .contact-info {
        flex-direction: column;
      }
    }
  `]
})
export class ContactComponent {
  protected isEditing = signal(false);
  protected contactTitle = signal(localStorage.getItem('contact_title') || 'Get in Touch');
  protected contactDesc = signal(localStorage.getItem('contact_desc') || "If you'd like to discuss a project or just say hi, feel free to reach out!");
  protected contactEmail = signal(localStorage.getItem('contact_email') || 'joylynpadas@gmail.com');
  protected contactGithub = signal(localStorage.getItem('contact_github') || 'github.com/Joylynheloca');
  protected contactLocation = signal(localStorage.getItem('contact_location') || 'Asuncion, Davao del Norte');

  constructor() {
    effect(() => {
      localStorage.setItem('contact_title', this.contactTitle());
      localStorage.setItem('contact_desc', this.contactDesc());
      localStorage.setItem('contact_email', this.contactEmail());
      localStorage.setItem('contact_github', this.contactGithub());
      localStorage.setItem('contact_location', this.contactLocation());
    });
  }

  protected toggleEdit() {
    this.isEditing.update(v => !v);
  }
}
