import { CanActivate, CanActivateFn, Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { UsuarioLocalStorage } from '../service/usuario-local-storage';


@Injectable({
  providedIn: 'root'
})

//Este guardia protege rutas que requieren autenticación.
//verifica si hay un token y si no es asi te redirige a ingresar
export class AuthGuard implements CanActivate {


  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = UsuarioLocalStorage.recuperarToken();
    const usuario = UsuarioLocalStorage.recuperarUsuario();
    
    // Si no hay token, redirigir a login
    if (!token) {
      this.router.navigate(['/ingresar']);
      return false;
    }

    // Obtener la ruta actual
    const currentPath = window.location.pathname;
    
    // Verificar rutas según el rol
    if (usuario?.role === 'ADMINISTRADOR') {
      // Si es administrador pero intenta acceder a rutas de cliente
      if (currentPath.startsWith('/cliente')) {
        this.router.navigate(['/administrador/listar productos']);
        return false;
      }
      return true;
    } 
    else if (usuario?.role === 'CLIENTE') {
      // Si es cliente pero intenta acceder a rutas de administrador
      if (currentPath.startsWith('/administrador')) {
        this.router.navigate(['/cliente/panel principal']);
        return false;
      }
      return true;
    }
    
    // Si tiene un rol no reconocido
    this.router.navigate(['/ingresar']);
    return false;
  }
  
};