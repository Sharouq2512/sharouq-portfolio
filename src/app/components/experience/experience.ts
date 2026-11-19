import { Component } from '@angular/core';
import { EXPERIENCE } from '../../data/experience';

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class ExperienceComponent {
  experience = EXPERIENCE;
}
