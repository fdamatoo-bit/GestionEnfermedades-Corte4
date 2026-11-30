import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar
} from '@ionic/angular';

import { Api, Usuario } from '../../services/api';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.page.html',
  styleUrls: ['./usuarios.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar
  ],
})
export class UsuariosPage implements OnInit {

  usuarios: Usuario[] = [];

  editandoUsername: string | null = null;

  mensaje = '';

  formulario: Usuario = this.nuevoUsuario();

  constructor(private api: Api) {}

  ngOnInit() {
    this.cargarUsuarios();
  }

  nuevoUsuario(): Usuario {
    return {
      username: '',
      password: '',
      nombre: '',
      email: ''
    };
  }

  cargarUsuarios() {
    this.api.listarUsuarios().subscribe({
      next: (datos) => {
        this.usuarios = datos;
        this.mensaje = '';
      },
      error: (error) => {
        console.error(error);

        if (error.status === 401) {
          this.mensaje = 'La sesión expiró. Inicie sesión nuevamente.';
        } else {
          this.mensaje = 'Error al consultar usuarios.';
        }
      }
    });
  }

  guardar() {

    if (
      !this.formulario.username ||
      !this.formulario.password ||
      !this.formulario.nombre ||
      !this.formulario.email
    ) {
      this.mensaje = 'Complete todos los campos.';
      return;
    }

    this.mensaje = 'Guardando...';

    if (this.editandoUsername !== null) {

      this.api.actualizarUsuario(
        this.editandoUsername,
        this.formulario
      ).subscribe({
        next: () => {
          this.mensaje = 'Usuario actualizado correctamente.';
          this.limpiar();
          this.cargarUsuarios();
        },
        error: (error) => {
          console.error(error);
          this.mensaje = 'Error al actualizar usuario.';
        }
      });

    } else {

      this.api.crearUsuario(this.formulario).subscribe({
        next: () => {
          this.mensaje = 'Usuario registrado correctamente.';
          this.limpiar();
          this.cargarUsuarios();
        },
        error: (error) => {
          console.error(error);
          this.mensaje = 'Error al registrar usuario.';
        }
      });
    }
  }

  editar(usuario: Usuario) {
    this.editandoUsername = usuario.username;
    this.formulario = { ...usuario };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  eliminar(username: string) {

    if (username === 'fabrizio') {
      alert(
        'No elimines el usuario fabrizio porque lo estamos usando para iniciar sesión.'
      );
      return;
    }

    if (!confirm(`¿Eliminar el usuario ${username}?`)) {
      return;
    }

    this.api.eliminarUsuario(username).subscribe({
      next: () => {
        this.mensaje = 'Usuario eliminado correctamente.';
        this.cargarUsuarios();
      },
      error: (error) => {
        console.error(error);
        this.mensaje = 'Error al eliminar usuario.';
      }
    });
  }

  limpiar() {
    this.editandoUsername = null;
    this.formulario = this.nuevoUsuario();
  }
}