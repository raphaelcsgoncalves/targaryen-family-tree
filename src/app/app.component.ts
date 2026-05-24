import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TargaryenService } from './services/targaryen.service';
import { Person } from './models/person.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  family: Person[] = [];

  constructor(private targaryenService: TargaryenService) {
    this.family = this.targaryenService.getFamily();
  }
}
