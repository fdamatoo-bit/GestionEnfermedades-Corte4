import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar
} from '@ionic/angular';

import {
  Router,
  RouterLink
} from '@angular/router';

import { Api } from '../../services/api';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    RouterLink
  ],
})
export class LoginPage {

  username = '';
  password = '';
  mensaje = '';

  constructor(
    private api: Api,
    private router: Router
  ) {}

  iniciarSesion() {

    if (!this.username || !this.password) {
      this.mensaje = 'Ingrese usuario y contraseña.';
      return;
    }

    this.mensaje = 'Validando...';

    this.api.login(
      this.username,
      this.password
    ).subscribe({

      next: (respuesta) => {

        localStorage.setItem(
          'token',
          respuesta.token
        );

        this.mensaje = '';

        this.router.navigate(['/menu']);
      },

      error: (error) => {

        console.error(error);

        this.mensaje =
          'Usuario o contraseña incorrectos';
      }
    });
  }
}