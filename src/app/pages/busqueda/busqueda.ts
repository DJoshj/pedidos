import { Component, inject } from '@angular/core';
import { HeaderService } from '../../core/services/header-service';

@Component({
  selector: 'app-busqueda',
  imports: [],
  templateUrl: './busqueda.html',
  styleUrl: './busqueda.scss'
})
export class Busqueda {
    //servicio del titulo
  headerService = inject(HeaderService);
  ngOnInit(): void {
    this.headerService.titulo.set("Buscar");
  }
}
