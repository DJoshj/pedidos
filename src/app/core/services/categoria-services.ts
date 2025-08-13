import { Injectable } from '@angular/core';
import { Categoria } from '../interfaces/categorias';

@Injectable({
  providedIn: 'root'
})
export class CategoriaServices {

  constructor() { }
 async getAll():Promise<Categoria[]>{
    const res = await fetch("assets/data/database.json"); //await espera a que nuestro fetch se carga
    // nosotros resivimos el archivo como promesa, aqui asemos que vuelva como Json or array
    const resJson = await res.json();
    return resJson;
    
  }

    async getById(id:number):Promise<Categoria | undefined>{
    const res = await fetch("assets/data/database.json");
    const resJson:Categoria[] = await res.json();
    const categoria = resJson.find(categoria => categoria.id === id);
    if(categoria) return categoria;
    return;
  }
}
