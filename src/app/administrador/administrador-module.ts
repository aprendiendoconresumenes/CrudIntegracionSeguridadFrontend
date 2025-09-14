import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdministradorRoutingModule } from './administrador-routing-module';
import { DemoAngularMaterialModule } from '../../DemoAngularMaterialModel';
import { ActualizarProducto } from './components/actualizar-producto/actualizar-producto';
import { CrearProducto } from './components/crear-producto/crear-producto';
import { ListarProductos } from './components/listar-productos/listar-productos';


@NgModule({
  declarations: [
    ActualizarProducto,
    CrearProducto,
    ListarProductos
  ],
  imports: [
    CommonModule,
    AdministradorRoutingModule,
    DemoAngularMaterialModule,
  ]
})
export class AdministradorModule { }
