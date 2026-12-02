import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-piede-pagina',
  styleUrl: './piede-pagina.css',
  templateUrl: './piede-pagina.html',
})
export class PiedePagina {
  luogo: string = "Cortile della scuola · 6 giugno 2027"
  sponsor: string[] = ["Pizzeria da Gino", "Cartoleria Galvani", "Bar Ricreazione"]
}
