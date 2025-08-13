import { Injectable, signal, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HeaderService {

  constructor() { }
  //usarems signal para crear nuestro titulo dinamico
  titulo = signal ("");
  extendido: WritableSignal<boolean> = signal(false);
}
