import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar
} from '@ionic/angular';

import {
  Api,
  Usuario,
  Enfermedad
} from '../../services/api';

@Component({
  selector: 'app-reportes',
  templateUrl: './reportes.page.html',
  styleUrls: ['./reportes.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar
  ],
})
export class ReportesPage {

  nombreUsuario = '';
  emailUsuario = '';

  gravedad = 'Leve';
  contagiosa = true;

  usuariosResultado: Usuario[] = [];
  enfermedadesResultado: Enfermedad[] = [];

  tituloUsuarios = '';
  tituloEnfermedades = '';

  mensajeUsuarios = '';
  mensajeEnfermedades = '';

  constructor(
    private api: Api,
    private cdr: ChangeDetectorRef
  ) {}

  buscarUsuariosPorNombre() {

    if (!this.nombreUsuario.trim()) {
      this.mensajeUsuarios = 'Ingrese un nombre para buscar.';
      return;
    }

    this.usuariosResultado = [];
    this.tituloUsuarios = 'Usuarios por nombre';
    this.mensajeUsuarios = 'Consultando...';

    this.api
      .reporteUsuariosPorNombre(this.nombreUsuario)
      .subscribe({
        next: (datos) => {

          this.usuariosResultado = datos;

          this.mensajeUsuarios =
            datos.length === 0
              ? 'No se encontraron usuarios.'
              : '';

          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error(error);

          this.mensajeUsuarios =
            'Error al consultar el reporte.';

          this.cdr.detectChanges();
        }
      });
  }

  buscarUsuariosPorEmail() {

    if (!this.emailUsuario.trim()) {
      this.mensajeUsuarios =
        'Ingrese un correo o parte del correo.';
      return;
    }

    this.usuariosResultado = [];
    this.tituloUsuarios = 'Usuarios por email';
    this.mensajeUsuarios = 'Consultando...';

    this.api
      .reporteUsuariosPorEmail(this.emailUsuario)
      .subscribe({
        next: (datos) => {

          this.usuariosResultado = datos;

          this.mensajeUsuarios =
            datos.length === 0
              ? 'No se encontraron usuarios.'
              : '';

          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error(error);

          this.mensajeUsuarios =
            'Error al consultar el reporte.';

          this.cdr.detectChanges();
        }
      });
  }

  buscarPorGravedad() {

    this.enfermedadesResultado = [];

    this.tituloEnfermedades =
      'Enfermedades por gravedad';

    this.mensajeEnfermedades = 'Consultando...';

    this.api
      .reporteEnfermedadesPorGravedad(this.gravedad)
      .subscribe({
        next: (datos) => {

          this.enfermedadesResultado = datos;

          this.mensajeEnfermedades =
            datos.length === 0
              ? 'No se encontraron enfermedades.'
              : '';

          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error(error);

          this.mensajeEnfermedades =
            'Error al consultar el reporte.';

          this.cdr.detectChanges();
        }
      });
  }

  buscarPorContagiosa() {

    this.enfermedadesResultado = [];

    this.tituloEnfermedades =
      'Enfermedades por contagio';

    this.mensajeEnfermedades = 'Consultando...';

    this.api
      .reporteEnfermedadesPorContagiosa(
        this.contagiosa
      )
      .subscribe({
        next: (datos) => {

          this.enfermedadesResultado = datos;

          this.mensajeEnfermedades =
            datos.length === 0
              ? 'No se encontraron enfermedades.'
              : '';

          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error(error);

          this.mensajeEnfermedades =
            'Error al consultar el reporte.';

          this.cdr.detectChanges();
        }
      });
  }
}