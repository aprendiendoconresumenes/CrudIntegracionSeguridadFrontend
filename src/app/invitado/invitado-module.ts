import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InvitadoRoutingModule } from './invitado-routing-module';
import { ListarProductos } from './components/listar-productos/listar-productos';
import { DemoAngularMaterialModule } from '../../DemoAngularMaterialModel';
import { Ingresar } from './components/ingresar/ingresar';


@NgModule({
  declarations: [
    ListarProductos,
    Ingresar
  ],
  imports: [
    CommonModule,
    InvitadoRoutingModule,
    DemoAngularMaterialModule
  ]
})
export class InvitadoModule { }
