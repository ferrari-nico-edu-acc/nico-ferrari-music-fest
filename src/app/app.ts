import { Component } from '@angular/core';
import { Intestazione } from './intestazione/intestazione';
import { LineUp } from './line-up/line-up';
import { PiedePagina } from './piede-pagina/piede-pagina';

@Component({
  imports: [Intestazione, LineUp, PiedePagina],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
