import { Component } from '@angular/core';
import { BandCard } from '../band-card/band-card';

@Component({
  imports: [BandCard],
  selector: 'app-line-up',
  styleUrl: './line-up.css',
  templateUrl: './line-up.html',
})
export class LineUp {
  band: string[] = ["I Bulloni Svitati", "Lunedì Mattina", "Sinapsi", "Ritardo Giustificato", "Wi-Fi Assente", "Compito in Classe"]
}
