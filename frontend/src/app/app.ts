import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { linkWhatsapp } from './config/tienda';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
  
})
export class App {
  linkWhatsappGeneral
  () {
  return linkWhatsapp('Hola SEWEN.MZL, quiero información sobre sus productos');
}
}