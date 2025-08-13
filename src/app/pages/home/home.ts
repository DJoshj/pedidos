import { Component,inject, OnDestroy, OnInit } from '@angular/core';
import { HeaderService } from '../../core/services/header-service';
import { CategoriaServices } from '../../core/services/categoria-services';
import { Categoria } from '../../core/interfaces/categorias';
import { TargetaCateoria } from '../../core/componets/targeta-cateoria/targeta-cateoria';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

//

@Component({
  selector: 'app-home',
  imports: [TargetaCateoria,CommonModule,RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  standalone:true
})
export class Home implements OnInit, OnDestroy{
    //servicio del titulo
  headerService = inject(HeaderService);
  //servicio de categorias
  categoriasService = inject(CategoriaServices);
  categorias:Categoria[] = [];

  ngOnInit(): void {
    this.headerService.titulo.set("Home");
    //la barra de titulo se extience
    this.headerService.extendido.set(true);
    //cateorias service
    this.categoriasService.getAll().then(res => this.categorias = res);
  }

  //esto se ejucuta al salir de nuestro componente
    ngOnDestroy(): void {
    //cuando salamos de home la barra sera achicara
     this.headerService.extendido.set(false);
  }
}
