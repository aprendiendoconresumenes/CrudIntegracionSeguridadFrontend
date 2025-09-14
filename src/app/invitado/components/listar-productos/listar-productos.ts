import { Component } from '@angular/core';
import { ProductoServices } from '../../services/producto-services';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-listar-productos',
  standalone: false,
  templateUrl: './listar-productos.html',
  styleUrl: './listar-productos.css'
})
export class ListarProductos {


  productos: any[] = [];
  formularioDeBusqueda!: FormGroup;

  constructor (private service: ProductoServices,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ){}

  ngOnInit(){
    
    this.recuperarTodosLosProductos();

  }

  recuperarTodosLosProductos(){
    this.productos = [];
    this.service.recuperarTodos().subscribe(res =>{
      res.forEach(element => {
        element.processedImg = 'data:image/jpeg;base64,'+ element.byteImg;
        this.productos.push(element);
        console.log(this.productos)
      });
    })
  }

}
