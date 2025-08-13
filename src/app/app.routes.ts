import { Routes } from '@angular/router';
import { Carrito } from './pages/carrito/carrito';
import { Articulo } from './pages/articulo/articulo';
import { Busqueda } from './pages/busqueda/busqueda';
import { Perfil } from './pages/perfil/perfil';
import { Rubro } from './pages/rubro/rubro';
import { Home } from './pages/home/home';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'articulo/:id',component:Articulo},
    {path:'carrito',component:Carrito},
    {path:'busqueda',component:Busqueda},
    {path:'perfil',component:Perfil},
    {path:'categoria/:id',component:Rubro}
];
