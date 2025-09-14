import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { UsuarioLocalStorage } from './usuario-local-storage';
import { environment } from '../app/enviroment';

const URL = environment.URL;

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  
  constructor(private http: HttpClient,
    private userStorangeService: UsuarioLocalStorage
  ) { }

  registrate(IngresarDto: any): Observable<any> {
    return this.http.post(URL + "registrate", IngresarDto)
  }

  ingresar(email: string, contrasena: string): any {
    const headers = new HttpHeaders().set('Content-type', 'application/json');
    const IngresarDto = { email, contrasena };
    

    return this.http.post(URL + 'ingresar', IngresarDto, { headers, observe: 'response' }).pipe(
      map((res) => {
        const token = res.headers.get('authorization')?.substring(7);
        const user = res.body;
        if (token && user) {
          this.userStorangeService.guardarToken(token);
          this.userStorangeService.guardarUsuario(user);
          return true;
        }
        return false;
      })
    )
  }

  getOrderByTrackingId(trackingId: number): Observable<any> {
    return this.http.get(`${URL}order/${trackingId}`);
  }


}
