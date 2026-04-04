import { Component, signal, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Project {
  id: number;
  title: string;
  details: string[];
  github: string;
  isEditing?: boolean;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="projects-container">
      <h2>My Projects</h2>
      <div class="projects-list">
        @for (project of projects(); track project.id) {
          <div class="project-box">
            <button class="edit-btn" (click)="toggleEdit(project)" [title]="project.isEditing ? 'Save' : 'Edit Project'">
              @if (project.isEditing) {
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              } @else {
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
                </svg>
              }
            </button>
            <div class="project-content">
              @if (project.isEditing) {
                <input [(ngModel)]="project.title" class="edit-input-title">
                <p style="margin-top: 10px; color: #3498db; font-size: 0.9rem;">Details (one per line):</p>
                <textarea [value]="project.details.join('\n')" (input)="updateDetails(project, $event)" rows="4" class="edit-textarea"></textarea>
                <p style="margin-top: 10px; color: #3498db; font-size: 0.9rem;">GitHub Link:</p>
                <input [(ngModel)]="project.github" class="edit-input-link">
              } @else {
                <h3>{{ project.title }}</h3>
                <ul class="project-details">
                  @for (detail of project.details; track detail) {
                    <li>{{ detail }}</li>
                  }
                </ul>
                <div class="project-links">
                  <a [href]="project.github" target="_blank">GitHub</a>
                </div>
              }
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .projects-container {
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
    .projects-list {
      display: flex;
      flex-direction: column;
      gap: 2rem;
      width: 100%;
      max-width: 600px;
    }
    .project-box {
      position: relative;
      background: #1e1e1e;
      padding: 2rem;
      border-radius: 15px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      border: 2px solid #3498db;
      width: 100%;
      transition: transform 0.3s ease;
      text-align: left;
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
      color: #ffffff;
      font-weight: bold;
      font-size: 1.6rem;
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
    .edit-input-link {
      width: 100%;
      background: transparent;
      border: 1px dashed #3498db;
      color: #3498db;
      font-weight: bold;
      padding: 5px;
    }
    .project-box:hover {
      transform: translateY(-5px);
    }
    h3 {
      margin: 0 0 1rem;
      color: #ffffff;
      font-size: 1.6rem;
    }
    .project-details {
      list-style: disc;
      padding: 0;
      margin: 0 0 1.5rem 1.5rem;
    }
    .project-details li {
      color: #e0e0e0;
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
      line-height: 1.4;
    }
    .project-details li::marker {
      color: #3498db;
      font-size: 1.2rem;
    }
    .project-links {
      display: flex;
      gap: 1.5rem;
    }
    .project-links a {
      color: #3498db;
      text-decoration: none;
      font-weight: bold;
      font-size: 1rem;
      transition: color 0.3s;
    }
    .project-links a:hover {
      color: #2980b9;
      text-decoration: underline;
    }
  `]
})
export class ProjectsComponent {
  private defaultProjects: Project[] = [
    {
      id: 1,
      title: 'My Slambook',
      details: [
        'A personal digital slambook project created to capture and store memories with friends.',
        'Features a user-friendly interface for managing friend information and interactions.'
      ],
      github: 'https://github.com/Joylynheloca/MySlambook'
    },
    {
      id: 2,
      title: 'Information Management Project',
      details: [
        'A comprehensive system designed for efficient data organization and management.',
        'Focuses on implementing core database principles and user-friendly information tracking.'
      ],
      github: 'https://github.com/Joylynheloca/information-management-project.git'
    }
  ];

  protected projects = signal<Project[]>(this.loadProjects());

  constructor() {
    effect(() => {
      const data = this.projects().map(({ id, title, details, github }) => ({ id, title, details, github }));
      localStorage.setItem('portfolio_projects', JSON.stringify(data));
    });
  }

  private loadProjects(): Project[] {
    const saved = localStorage.getItem('portfolio_projects');
    return saved ? JSON.parse(saved) : this.defaultProjects;
  }

  protected toggleEdit(project: Project) {
    this.projects.update(list => list.map(p => 
      p.id === project.id ? { ...p, isEditing: !p.isEditing } : p
    ));
  }

  protected updateDetails(project: Project, event: Event) {
    const value = (event.target as HTMLTextAreaElement).value;
    const details = value.split('\n').map(d => d.trim()).filter(d => d !== '');
    this.projects.update(list => list.map(p => 
      p.id === project.id ? { ...p, details } : p
    ));
  }
}
