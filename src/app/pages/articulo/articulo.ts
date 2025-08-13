import { Component, inject, signal } from '@angular/core';
import { HeaderService } from '../../core/services/header-service';
import { ActivatedRoute } from '@angular/router';
import { ProductoServices } from '../../core/services/producto-services';
import { Producto } from '../../core/interfaces/productos';
import { CommonModule } from '@angular/common';
import { ContadorCantidad } from '../../core/componets/contador-cantidad/contador-cantidad';
import { CartService } from '../../core/services/cart-service';

@Component({
  selector: 'app-articulo',
  imports: [CommonModule,ContadorCantidad],
  templateUrl: './articulo.html',
  styleUrl: './articulo.scss'
})
export class Articulo {
    //servicio del titulo
  headerService = inject(HeaderService);
  productosService = inject(ProductoServices);
  CartService = inject(CartService);

  producto?:Producto;
  //senial para el contador 
  cantidad = signal(1);

  ngOnInit(): void {
    this.headerService.titulo.set("Articulo");

  }

  constructor(private ac:ActivatedRoute){
    ac.params.subscribe(param =>{
      if(param['id']){
        this.productosService.getById(param['id']).then(producto =>{
          this.producto = producto;
          this.headerService.titulo.set(producto!.nombre);
        });
      }
      
    })
  }

  agregarAlcarrito(){
    if(!this.producto) return;
    this.CartService.agregarProducto(this.producto?.id,this.cantidad());
  }
}
