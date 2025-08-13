import { Component, EventEmitter, Output, output, signal } from '@angular/core';

@Component({
  selector: 'app-contador-cantidad',
  imports: [],
  templateUrl: './contador-cantidad.html',
  styleUrl: './contador-cantidad.scss',
  standalone:true
})
export class ContadorCantidad {

  //funcionalidad del componente para verificar la cantidad
  numero = signal(1);

  //este es un emisor de eventos, nos permitira usar el evento de actualizacion de numero en el padre de este componente
  @Output() cantidadCambiada = new EventEmitter<number>;

  actualizarNumero(diferencia:number){
    this.numero.set(Math.max(this.numero()+diferencia,1));
    this.cantidadCambiada.emit(this.numero());
  }

}
