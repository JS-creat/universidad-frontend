import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // URL base de tu backend Laravel
  private apiUrl = 'http://localhost:8000/api';

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  login(email: string, password: string) {
    return this.http.post<any>(`${this.apiUrl}/login`, { email, password }).pipe(
      tap((res) => {
        console.log('Token a guardar:', res.access_token);
        localStorage.setItem('token', res.access_token);
      }),
    );
  }

  logout() {
    // Avisa al backend que el token ya no es válido
    this.http.post(`${this.apiUrl}/logout`, {}).subscribe();
    // Borra el token del navegador
    localStorage.removeItem('token');
    // Redirige al login
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // Retorna true si hay un token guardado
  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
