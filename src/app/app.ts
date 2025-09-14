import { Component, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { UsuarioLocalStorage } from '../service/usuario-local-storage';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  currentRoute: string;

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.currentRoute = event.urlAfterRedirects;
    });
  }

  isActive(route: string): boolean {
    return this.currentRoute === `/${route}`;
  }

  navigateTo(route: string) {
    this.router.navigate([route]);
  }

  ingresarComoCliente: boolean = UsuarioLocalStorage.ingresarComoCliente();
  ingresarComoAdministrador: boolean = UsuarioLocalStorage.ingresarComoAdministrador();

  ngOnInit(): void {
    this.router.events.subscribe(event => {
      this.ingresarComoCliente = UsuarioLocalStorage.ingresarComoCliente();
      this.ingresarComoAdministrador = UsuarioLocalStorage.ingresarComoAdministrador();
    })
  }

  desconectar() {
    UsuarioLocalStorage.desconectar();
    this.router.navigateByUrl('/ingresar');
  }
}
