import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { catchError, map, Observable, tap, throwError } from 'rxjs';
import { UsuarioLocalStorage } from './usuario-local-storage';
import { environment } from '../app/enviroment';


@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private URL_API: string = environment.URL + 'ingresar';
  
  constructor(
    private http: HttpClient,
    private userStorage: UsuarioLocalStorage
  ) { }
  
  ingresar(usuario: any): Observable<any> {
  return this.http.post<any>(`${this.URL_API}`, usuario, { observe: 'response' }).pipe(
    map((response: HttpResponse<any>) => {
      const authHeader = response.headers.get('Authorization');
      const token = authHeader?.replace('Bearer ', '');
      
      if (token) {
        const body = response.body;
        return {
          token: token,
          user: {
            userId: body.userId,
            role: body.role
          }
        };
      }
      throw new Error('No token received');
    }),
    catchError(error => {
      console.error('Error en login:', error);
      return throwError(error);
    })
  );
}
}