import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '../Guards/guard.guard';
import { ListarProductos } from './invitado/components/listar-productos/listar-productos';

const routes: Routes = [

  { path: 'administrador', loadChildren: () => import('./administrador/administrador-module').then(m => m.AdministradorModule), canActivate: [AuthGuard] },
  ,
  { path: 'invitado', loadChildren: () => import('./invitado/invitado-module').then(m => m.InvitadoModule) },// Nombre exacto del archivo}
  ,
  { path: '', component: ListarProductos },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
