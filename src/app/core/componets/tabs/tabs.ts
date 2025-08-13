import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-tabs',
  imports: [NgClass],
  templateUrl: './tabs.html',
  styleUrl: './tabs.scss',
})
export class Tabs {
  //para sistema de rutas
  constructor(private router: Router) {
    this.router.events.subscribe((event) => {
      //cada vez que se haga un evento subscribe se ejecuta
      //validaremos que el evento navigationEnd se eecuta
      if (event instanceof NavigationEnd) {
        //leermos el router para ver que elemento se selecciono
        console.log('evento', event);
        //validaremos con un switch
        switch (event.urlAfterRedirects) {
          case '':
            this.seleccionado = [true, false, false, false];
            break;
          case '/carrito':
            this.seleccionado = [false, false, true, false];
            break;
          case '/perfil':
            this.seleccionado = [false, false, false, true];
            break;
          case '/busqueda':
            this.seleccionado = [false, true, false, false];
            break;
          default:
            this.seleccionado = [false, false, false, false];
        }
      }
    });
  }

  //nos permitira guardar el ultimo objeto seleccionado
  seleccionado = [false, false, false, false];
  //para activado y desactivado
  colorDesactivado = '#555555'
  colorActivado = '#000000'
  
  //esta funcion nos permite navegar usando el evento "click"
  navegar(direccion: string) {
    //cambiar de pagina
    this.router.navigate([direccion]);
    console.log(direccion);
  }
}
