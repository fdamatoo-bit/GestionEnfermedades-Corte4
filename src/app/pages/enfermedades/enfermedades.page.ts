import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar
} from '@ionic/angular';

import { Api, Enfermedad } from '../../services/api';

@Component({
  selector: 'app-enfermedades',
  templateUrl: './enfermedades.page.html',
  styleUrls: ['./enfermedades.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar
  ],
})
export class EnfermedadesPage implements OnInit {

  enfermedades: Enfermedad[] = [];
  editandoId: number | null = null;
  mensaje = '';

  formulario: Enfermedad = this.nuevaEnfermedad();

  constructor(private api: Api) {}

  ngOnInit() {
    this.cargarEnfermedades();
  }

  nuevaEnfermedad(): Enfermedad {
    return {
      nombre: '',
      nombreCientifico: '',
      nivelGravedad: 'Leve',
      sintomas: '',
      medicamentos: '',
      esContagiosa: false,
      esCubiertaPorPost: false,
      requiereIncapacidad: false
    };
  }

  cargarEnfermedades() {
    this.api.listarEnfermedades().subscribe({
      next: (datos) => {
        this.enfermedades = datos;
      },
      error: (error) => {
        console.error(error);
        this.mensaje = 'Error al consultar enfermedades.';
      }
    });
  }

  guardar() {
    this.mensaje = 'Guardando...';

    if (this.editandoId !== null) {
      this.api.actualizarEnfermedad(
        this.editandoId,
        this.formulario
      ).subscribe({
        next: () => {
          this.mensaje = 'Enfermedad actualizada correctamente.';
          this.limpiar();
          this.cargarEnfermedades();
        },
        error: (error) => {
          console.error(error);
          this.mensaje = 'Error al actualizar.';
        }
      });

    } else {
      this.api.crearEnfermedad(this.formulario).subscribe({
        next: () => {
          this.mensaje = 'Enfermedad registrada correctamente.';
          this.limpiar();
          this.cargarEnfermedades();
        },
        error: (error) => {
          console.error(error);
          this.mensaje = 'Error al registrar.';
        }
      });
    }
  }

  editar(enfermedad: Enfermedad) {
    this.editandoId = enfermedad.id || null;
    this.formulario = { ...enfermedad };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  eliminar(id?: number) {
    if (!id) return;

    const confirmar = confirm(
      '¿Está seguro de eliminar esta enfermedad?'
    );

    if (!confirmar) return;

    this.api.eliminarEnfermedad(id).subscribe({
      next: () => {
        this.mensaje = 'Enfermedad eliminada correctamente.';
        this.cargarEnfermedades();
      },
      error: (error) => {
        console.error(error);
        this.mensaje = 'Error al eliminar.';
      }
    });
  }

  limpiar() {
    this.editandoId = null;
    this.formulario = this.nuevaEnfermedad();
  }
}