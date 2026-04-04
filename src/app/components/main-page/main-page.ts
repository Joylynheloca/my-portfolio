import { Component } from '@angular/core';
import { HomeComponent } from '../home/home';
import { AboutComponent } from '../about/about';
import { ExperiencesComponent } from '../experiences/experiences';
import { ProjectsComponent } from '../projects/projects';
import { ContactComponent } from '../contact/contact';

@Component({
  selector: 'app-main-page',
  standalone: true,
  imports: [
    HomeComponent,
    AboutComponent,
    ExperiencesComponent,
    ProjectsComponent,
    ContactComponent
  ],
  template: `
    <section id="home">
      <app-home></app-home>
    </section>
    
    <section id="about">
      <app-about></app-about>
    </section>
    
    <section id="experiences">
      <app-experiences></app-experiences>
    </section>
    
    <section id="projects">
      <app-projects></app-projects>
    </section>
    
    <section id="contact">
      <app-contact></app-contact>
      `,
  styles: ``,
})
export class MainPage {}
