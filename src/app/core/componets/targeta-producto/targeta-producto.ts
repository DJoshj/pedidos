import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../../interfaces/productos';

@Component({
  selector: 'app-targeta-producto',
  imports: [CommonModule],
  templateUrl: './targeta-producto.html',
  styleUrl: './targeta-producto.scss',
  standalone:true
})
export class TargetaProducto {

  @Input({required:true}) producto!:Producto;

}
