import { Component, signal, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="about-container">
      <h2>About Me</h2>
      <div class="about-content">
        <div class="profile-pic">
          <img src="profile.jpg.jpg" alt="Joylyn" class="profile-img">
        </div>
        <div class="bio-box">
          <button class="edit-btn" (click)="toggleEdit()" [title]="isEditing() ? 'Save' : 'Edit Bio'">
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
          <div class="bio">
            @if (isEditing()) {
              <textarea [(ngModel)]="bioText" rows="6" class="edit-textarea"></textarea>
            } @else {
              <p><strong>{{ bioText() }}</strong></p>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .about-container {
      padding: 80px 20px;
      max-width: 1200px;
      margin: 0 auto;
      background-color: transparent;
      color: #ffffff;
    }
    h2 {
      text-align: center;
      font-size: 2.8rem;
      color: #3498db;
      margin-bottom: 3rem;
    }
    .about-content {
      display: flex;
      gap: 3rem;
      align-items: center;
    }
    .profile-pic {
      flex: 1;
      display: flex;
      justify-content: center;
    }
    .profile-img {
      width: 280px;
      height: 280px;
      object-fit: cover;
      object-position: center 5%;
      border-radius: 50%;
      box-shadow: 0 10px 30px rgba(0,0,0,0.15);
      border: 5px solid #3498db;
    }
    .bio-box {
      flex: 2;
      position: relative;
      background: #ffffff;
      padding: 2.5rem;
      border-radius: 15px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      border: 2px solid #3498db;
    }
    .bio p {
      margin-bottom: 0;
      line-height: 1.8;
      color: #333333;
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
      background-color: #eef2f7;
      color: #2980b9;
      transform: scale(1.1);
    }
    .edit-textarea {
      width: 100%;
      background: transparent;
      border: 1px dashed #3498db;
      color: #333333;
      font-family: inherit;
      font-size: inherit;
      line-height: 1.8;
      padding: 10px;
      border-radius: 8px;
      resize: vertical;
      font-weight: bold;
    }
    .edit-textarea:focus {
      outline: none;
      border-style: solid;
    }
    .skills {
      list-style: none;
      padding: 0;
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 1.5rem;
    }
    .skills li {
      background-color: #3498db;
      color: white;
      padding: 5px 15px;
      border-radius: 20px;
      font-size: 0.9rem;
    }
    @media (max-width: 768px) {
      .about-content {
        flex-direction: column;
        text-align: center;
      }
      .skills {
        justify-content: center;
      }
    }
  `]
})
export class AboutComponent {
  protected isEditing = signal(false);
  protected bioText = signal(localStorage.getItem('about_bio') || 'I am a dedicated IT student and a proud mother who strives to balance my studies and family life. Being a mother has strengthened my discipline, patience, and time management, which i apply in learning and developing my skills in technology. I am passionate about building system and continuously improving myself to create a better future for my family.');

  constructor() {
    effect(() => {
      localStorage.setItem('about_bio', this.bioText());
    });
  }

  protected toggleEdit() {
    this.isEditing.update(v => !v);
  }
}
