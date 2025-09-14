import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../enviroment';
import { UsuarioLocalStorage } from '../../../service/usuario-local-storage';

  const URL = environment.URL;

@Injectable({
  providedIn: 'root'
})
export class ProductosService {
  
  constructor(private http: HttpClient) { }

  crear(ProductoDto: any): Observable<any> {
    return this.http.post<boolean>(URL + "api/administrador/crearProducto", ProductoDto, {
      headers: this.createAuthorizationHeader(),
    })
  }

  actualizar(ProductoDto: any): Observable<any> {
    return this.http.put(URL + "api/administrador/actualizarProducto", ProductoDto, {
        headers: this.createAuthorizationHeader(),
      })
  }

  borrar(idProducto: any): Observable<any> {
    return this.http.delete(`${URL}api/administrador/borrarProducto/${idProducto}`,  {
    headers: this.createAuthorizationHeader(),
  });
  }

  recuperarTodos(): Observable<any> {
    return this.http.get<any[]>(URL + "api/administrador/recuperarProductos", {
        headers: this.createAuthorizationHeader(),
      })
  }

  recuperarPorId(idProducto:any): Observable<any> {
      return this.http.get<any[]>(`${URL}api/administrador/recuperarProductoPorId/${idProducto}`, {
          headers: this.createAuthorizationHeader(),
        })
    }

  
    private createAuthorizationHeader(): HttpHeaders {
      return new HttpHeaders().set(
        "Authorization", "Bearer " + UsuarioLocalStorage.recuperarToken()
      )
    }
  

}
