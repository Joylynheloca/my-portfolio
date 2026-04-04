import { Component, signal, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-experiences',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="experience-container">
      <h2>My Experiences</h2>
      <div class="experience-box">
        <button class="edit-btn" (click)="toggleEdit()" [title]="isEditing() ? 'Save' : 'Edit Experience'">
          @if (isEditing()) {
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          } @else {
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
            </svg>
          }
        </button>
        
        @if (isEditing()) {
          <input [(ngModel)]="experienceTitle" class="edit-input-title">
          <div class="content">
            <h3>Sub-title</h3>
            <input [(ngModel)]="experienceSubTitle" class="edit-input-subtitle">
            <p style="margin-top: 10px; color: #3498db;">Skills (one per line):</p>
            <textarea [(ngModel)]="experienceSkillsString" rows="4" class="edit-textarea"></textarea>
          </div>
        } @else {
          <div class="date">{{ experienceTitle() }}</div>
          <div class="content">
            <h3>{{ experienceSubTitle() }}</h3>
            <ul class="skills-list">
              @for (skill of experienceSkills(); track skill) {
                <li>{{ skill }}</li>
              }
            </ul>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .experience-container {
      padding: 80px 20px;
      max-width: 1200px;
      margin: 0 auto;
      text-align: center;
      min-height: 60vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      background-color: transparent;
      color: #ffffff;
    }
    h2 {
      font-size: 2.5rem;
      color: #3498db;
      margin-bottom: 3rem;
    }
    .experience-box {
      position: relative;
      background: #1e1e1e;
      padding: 3rem;
      border-radius: 15px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      border: 2px solid #3498db;
      max-width: 600px;
      width: 100%;
      transition: transform 0.3s ease;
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
      text-align: center;
      margin-bottom: 1.5rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      padding: 5px;
    }
    .edit-input-subtitle {
      width: 100%;
      background: transparent;
      border: 1px dashed #3498db;
      color: #ffffff;
      font-size: 1.8rem;
      text-align: center;
      margin-bottom: 1rem;
      padding: 5px;
    }
    .edit-textarea {
      width: 100%;
      background: transparent;
      border: 1px dashed #3498db;
      color: #e0e0e0;
      font-family: inherit;
      font-size: 1.1rem;
      padding: 10px;
      border-radius: 8px;
      resize: vertical;
    }
    .experience-box:hover {
      transform: translateY(-5px);
    }
    .date {
      font-weight: bold;
      color: #3498db;
      font-size: 1.2rem;
      margin-bottom: 1.5rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    h3 {
      margin: 0 0 1.5rem;
      color: #ffffff;
      font-size: 1.8rem;
    }
    .skills-list {
      list-style: disc;
      padding: 0;
      margin: 0 auto;
      display: inline-block;
      text-align: left;
    }
    .skills-list li {
      color: #e0e0e0;
      font-size: 1.2rem;
      margin-bottom: 0.8rem;
      line-height: 1.4;
    }
    .skills-list li::marker {
      color: #3498db;
      font-size: 1.5rem;
    }
  `]
})
export class ExperiencesComponent {
  protected isEditing = signal(false);
  protected experienceTitle = signal(localStorage.getItem('exp_title') || 'IT Student Experience');
  protected experienceSubTitle = signal(localStorage.getItem('exp_subtitle') || 'Learned and Applied');
  protected experienceSkillsString = signal(localStorage.getItem('exp_skills') || 'Web Development (JavaScript and Angular)\nBackend Development (PHP and Laravel)\nDatabase Management (MySQL)');

  protected experienceSkills = signal<string[]>([]);

  constructor() {
    this.updateSkills();
    effect(() => {
      localStorage.setItem('exp_title', this.experienceTitle());
      localStorage.setItem('exp_subtitle', this.experienceSubTitle());
      localStorage.setItem('exp_skills', this.experienceSkillsString());
      this.updateSkills();
    });
  }

  private updateSkills() {
    const skills = this.experienceSkillsString()
      .split('\n')
      .map(s => s.trim())
      .filter(s => s !== '');
    this.experienceSkills.set(skills);
  }

  protected toggleEdit() {
    this.isEditing.update(v => !v);
  }
}
