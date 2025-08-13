import { Component, Input, input } from '@angular/core';
import { Categoria } from '../../interfaces/categorias';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-targeta-cateoria',
  imports: [CommonModule],
  templateUrl: './targeta-cateoria.html',
  styleUrl: './targeta-cateoria.scss',
  standalone: true //convertimos en componente en un stand alone
})
export class TargetaCateoria {

  @Input({required:true}) categoria!:Categoria;

}
