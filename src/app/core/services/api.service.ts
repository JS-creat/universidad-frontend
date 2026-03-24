import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {

  private base = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  // Trae todos los registros: GET /api/estudiantes
  getAll<T>(recurso: string): Observable<T[]> {
    return this.http.get<T[]>(`${this.base}/${recurso}`);
  }

  // Trae uno solo: GET /api/estudiantes/1
  getOne<T>(recurso: string, id: number): Observable<T> {
    return this.http.get<T>(`${this.base}/${recurso}/${id}`);
  }

  // Crea uno nuevo: POST /api/estudiantes
  crear<T>(recurso: string, data: any): Observable<T> {
    return this.http.post<T>(`${this.base}/${recurso}`, data);
  }

  // Actualiza: PUT /api/estudiantes/1
  actualizar<T>(recurso: string, id: number, data: any): Observable<T> {
    return this.http.put<T>(`${this.base}/${recurso}/${id}`, data);
  }

  // Elimina: DELETE /api/estudiantes/1
  eliminar(recurso: string, id: number): Observable<any> {
    return this.http.delete(`${this.base}/${recurso}/${id}`);
  }
}
