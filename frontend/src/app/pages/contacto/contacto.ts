import { Component } from '@angular/core';
import { TIENDA, linkWhatsapp } from '../../config/tienda';

@Component({
  selector: 'app-contacto',
  imports: [],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class Contacto {
  tienda = TIENDA;

  linkWhatsapp() {
    return linkWhatsapp('Hola SEWEN.MZL, quiero información');
  }
}