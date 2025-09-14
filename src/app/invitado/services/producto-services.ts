import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../enviroment';
import { HttpClient } from '@angular/common/http';

const URL = environment.URL;

@Injectable({
  providedIn: 'root'
})
export class ProductoServices {

  constructor(private http: HttpClient) { }

  recuperarTodos(): Observable<any> {
    return this.http.get<any[]>(URL + "invitado/recuperarProductos",/* {
        headers: this.createAuthorizationHeader(),
      }*/)
  }

}
