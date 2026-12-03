import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Capacitor } from '@capacitor/core';

interface LoginResponse {
  token: string;
}

export interface Usuario {
  username: string;
  password: string;
  nombre: string;
  email: string;
}

export interface Enfermedad {
  id?: number;
  nombre: string;
  nombreCientifico: string;
  nivelGravedad: string;
  sintomas: string;
  medicamentos: string;
  esContagiosa: boolean;
  esCubiertaPorPost: boolean;
  requiereIncapacidad: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class Api {

  private readonly baseUrl =  Capacitor.isNativePlatform()
  ? 'https://gestion-enfermedades-api.onrender.com'
  : '';

  constructor(private http: HttpClient) {}

  // =========================
  // AUTENTICACIÓN
  // =========================

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${this.baseUrl}/api/auth/login`,
      {
        username,
        password
      }
    );
  }

  recuperarClave(email: string): Observable<{ mensaje: string }> {
    return this.http.post<{ mensaje: string }>(
      `${this.baseUrl}/api/auth/recuperar`,
      {
        email
      }
    );
  }

  private headers(): HttpHeaders {
    const token = localStorage.getItem('token') || '';

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  // =========================
  // USUARIOS
  // =========================

  listarUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(
      `${this.baseUrl}/api/usuarios`,
      {
        headers: this.headers()
      }
    );
  }

  crearUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(
      `${this.baseUrl}/api/usuarios`,
      usuario,
      {
        headers: this.headers()
      }
    );
  }

  actualizarUsuario(
    username: string,
    usuario: Usuario
  ): Observable<Usuario> {

    return this.http.put<Usuario>(
      `${this.baseUrl}/api/usuarios/${username}`,
      usuario,
      {
        headers: this.headers()
      }
    );
  }

  eliminarUsuario(username: string): Observable<void> {
    return this.http.delete<void>(
      `${this.baseUrl}/api/usuarios/${username}`,
      {
        headers: this.headers()
      }
    );
  }

  reporteUsuariosPorNombre(
    nombre: string
  ): Observable<Usuario[]> {

    const params = new HttpParams()
      .set('nombre', nombre);

    return this.http.get<Usuario[]>(
      `${this.baseUrl}/api/usuarios/reportes/nombre`,
      {
        headers: this.headers(),
        params
      }
    );
  }

  reporteUsuariosPorEmail(
    email: string
  ): Observable<Usuario[]> {

    const params = new HttpParams()
      .set('email', email);

    return this.http.get<Usuario[]>(
      `${this.baseUrl}/api/usuarios/reportes/email`,
      {
        headers: this.headers(),
        params
      }
    );
  }

  // =========================
  // ENFERMEDADES
  // =========================

  listarEnfermedades(): Observable<Enfermedad[]> {
    return this.http.get<Enfermedad[]>(
      `${this.baseUrl}/api/enfermedades`,
      {
        headers: this.headers()
      }
    );
  }

  crearEnfermedad(
    enfermedad: Enfermedad
  ): Observable<Enfermedad> {

    return this.http.post<Enfermedad>(
      `${this.baseUrl}/api/enfermedades`,
      enfermedad,
      {
        headers: this.headers()
      }
    );
  }

  actualizarEnfermedad(
    id: number,
    enfermedad: Enfermedad
  ): Observable<Enfermedad> {

    return this.http.put<Enfermedad>(
      `${this.baseUrl}/api/enfermedades/${id}`,
      enfermedad,
      {
        headers: this.headers()
      }
    );
  }

  eliminarEnfermedad(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.baseUrl}/api/enfermedades/${id}`,
      {
        headers: this.headers()
      }
    );
  }

  reporteEnfermedadesPorGravedad(
    nivelGravedad: string
  ): Observable<Enfermedad[]> {

    const params = new HttpParams()
      .set('nivelGravedad', nivelGravedad);

    return this.http.get<Enfermedad[]>(
      `${this.baseUrl}/api/enfermedades/reportes/gravedad`,
      {
        headers: this.headers(),
        params
      }
    );
  }

  reporteEnfermedadesPorContagiosa(
    valor: boolean
  ): Observable<Enfermedad[]> {

    const params = new HttpParams()
      .set('valor', valor.toString());

    return this.http.get<Enfermedad[]>(
      `${this.baseUrl}/api/enfermedades/reportes/contagiosa`,
      {
        headers: this.headers(),
        params
      }
    );
  }
}