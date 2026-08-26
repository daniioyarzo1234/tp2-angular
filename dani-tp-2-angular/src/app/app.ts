import { NgClass } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet,NgClass],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})

export class App {

  // Datos del perfil — tipos TypeScript obligatorios

  nombre: string = 'daniela';
  usuario: string = '@daniiiii';
  bio: string = 'Estudiante de desarrollo web · CET N° 30';
  urlFoto: string = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3HFC54PT5S_r9Uih7ymmOZ9V1TACnv-FAKIZ7wY25vg&s=10';
  seguidores: number = 842;
  seguidos: number = 153;
  estaOnline: boolean = true;
  siguiendo: boolean = false;

  // Método para el botón seguir
  toggleSeguir(): void {
    this.siguiendo = !this.siguiendo;
    if (this.siguiendo) {
      this.seguidores++;
    } else {
      this.seguidores--;
    }
  }

  // Método para cambiar el estado online
  toggleOnline(): void {
    this.estaOnline = !this.estaOnline;
  }

}
