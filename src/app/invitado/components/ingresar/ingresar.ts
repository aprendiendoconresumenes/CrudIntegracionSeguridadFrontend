import { Component } from '@angular/core';
import { UsuarioLocalStorage } from '../../../../service/usuario-local-storage';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpClient } from '@angular/common/http';
import { LoginService } from '../../../../service/login.service';

@Component({
  selector: 'app-ingresar',
  standalone: false,
  templateUrl: './ingresar.html',
  styleUrl: './ingresar.css'
})
export class Ingresar {
 IngresarDto: FormGroup;
  valido: boolean;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private snackBar: MatSnackBar,
    private http: HttpClient,
    private userStorageService: UsuarioLocalStorage,
    private loginService: LoginService
  ) { }

  ngOnInit(): void {
    // Corregí el espacio extra después de "this."
    this.IngresarDto = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      contrasena: [null, [Validators.required]],
    });
  }

  ingresar() {
    console.log('Iniciando login...');
    console.log("++++++++++++++++++++++++++++++++++++++++++++++++++");
    console.log('Valores del formulario:', this.IngresarDto.value);
    console.log("++++++++++++++++++++++++++++++++++++++++++++++++++");
    
    this.loginService.ingresar(this.IngresarDto.value).subscribe(
      (response: any) => {
        console.log('Respuesta recibida:', response);
        
        this.userStorageService.guardarToken(response.token);
        this.userStorageService.guardarUsuario(response.user);
        console.log('Token almacenado:', UsuarioLocalStorage.recuperarToken());
        console.log('Usuario almacenado:', UsuarioLocalStorage.recuperarUsuario());

        if (response.user.role === 'ADMINISTRADOR') {
          console.log('Redirigiendo a panel administrador');
          this.router.navigate(['administrador/listar productos']);
        } else if (response.user.role === 'CLIENTE') {
          console.log('Redirigiendo a panel cliente');
          this.router.navigate(['cliente/panel principal']);
        } else {
          this.snackBar.open('Rol de usuario no válido', 'Cerrar', {
            duration: 3000
          });
        }
      },
      error => {
        console.error('Error en login:', error);
        this.snackBar.open('Credenciales incorrectas', 'Cerrar', {
          duration: 3000
        });
      }
    );
  }
}
