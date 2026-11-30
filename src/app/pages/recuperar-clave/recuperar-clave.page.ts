import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar
} from '@ionic/angular';

import { RouterLink } from '@angular/router';

import { Api } from '../../services/api';

@Component({
  selector: 'app-recuperar-clave',
  templateUrl: './recuperar-clave.page.html',
  styleUrls: ['./recuperar-clave.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar
  ],
})
export class RecuperarClavePage {

  email = '';
  mensaje = '';
  enviando = false;

  constructor(
    private api: Api,
    private cdr: ChangeDetectorRef
  ) {}

  recuperar() {

    if (!this.email.trim()) {
      this.mensaje =
        'Ingrese su correo electrónico.';
      return;
    }

    this.enviando = true;
    this.mensaje =
      'Enviando recordatorio...';

    this.api
      .recuperarClave(this.email.trim())
      .subscribe({

        next: (respuesta) => {

          this.mensaje =
            respuesta.mensaje;

          this.enviando = false;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(error);

          if (error.status === 404) {

            this.mensaje =
              'No existe un usuario registrado con ese correo.';

          } else if (error.status === 400) {

            this.mensaje =
              'Debe proporcionar un correo electrónico.';

          } else {

            this.mensaje =
              'No fue posible enviar el recordatorio.';
          }

          this.enviando = false;

          this.cdr.detectChanges();
        }
      });
  }
}