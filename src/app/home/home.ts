import { Component } from '@angular/core';
import { Car } from "../car/car";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [Car, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
