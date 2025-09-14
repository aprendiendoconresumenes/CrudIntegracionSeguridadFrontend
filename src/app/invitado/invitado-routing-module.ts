import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListarProductos } from './components/listar-productos/listar-productos';
import { Ingresar } from './components/ingresar/ingresar';

const routes: Routes = [

  { path: '', component: ListarProductos },
  { path: 'listar productos', component: ListarProductos },
  { path: 'ingresar', component: Ingresar },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InvitadoRoutingModule { }
