import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { Tabs } from './core/componets/tabs/tabs';
import { Header } from "./core/componets/header/header";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule, Tabs, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

}
