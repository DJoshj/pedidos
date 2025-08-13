import { Component, inject } from '@angular/core';
import { HeaderService } from '../../core/services/header-service';
import { ProductoServices } from '../../core/services/producto-services';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Producto } from '../../core/interfaces/productos';
import { TargetaProducto } from "../../core/componets/targeta-producto/targeta-producto";
import { CommonModule } from '@angular/common';
import { CategoriaServices } from '../../core/services/categoria-services';

@Component({
  selector: 'app-rubro',
  imports: [TargetaProducto,TargetaProducto,CommonModule,RouterModule],
  templateUrl: './rubro.html',
  styleUrl: './rubro.scss',
  standalone:true
})
export class Rubro {
    //servicio del titulo
  headerService = inject(HeaderService);
  productosService = inject(ProductoServices);
   cateoriaService = inject(CategoriaServices);
  ac = inject(ActivatedRoute);
  product:Producto[] =[];



  ngOnInit(): void {
    this.headerService.titulo.set("Rubro");
    this.ac.params.subscribe(params=> {
      if(params['id']){
        this.cateoriaService.getById(parseInt(params['id']))
        .then(cateoria =>{
          if(cateoria) {
            this.product = cateoria?.productos;
            this.headerService.titulo.set(cateoria.nombre)
          }});
      }
    })
  }
}
