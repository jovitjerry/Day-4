import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";
import { Products } from "./products/products";
import { Foot } from "./foot/foot";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Foot],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ecom');
}
