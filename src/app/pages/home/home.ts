import { Component } from '@angular/core';

import { Navbar as NavbarComponent } from '../../components/navbar/navbar';
import { Hero as HeroComponent } from '../../components/hero/hero';
import { About as AboutComponent } from '../../components/about/about';
import { SkillsComponent } from '../../components/skills/skills';
import { ExperienceComponent } from '../../components/experience/experience';
import { ProjectsComponent } from '../../components/projects/projects';
import { Contact as ContactComponent } from '../../components/contact/contact';
import { Footer as FooterComponent } from '../../components/footer/footer';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    ContactComponent,
    FooterComponent,
  ],
  templateUrl: './home.html',
})
export class HomeComponent {}
