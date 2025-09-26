import { Component } from '@angular/core';
import { NgIf, NgFor, UpperCasePipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoCardComponent } from './producto-card/producto-card';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgIf, NgFor, UpperCasePipe, DatePipe, FormsModule, ProductoCardComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})

export class AppComponent {
  titulo = 'Lista de Productos';
  fechaHoy = new Date();

  productos: string[] = ['Laptop', 'Celular', 'Mouse'];
  mostrarLista = true;
  nuevoProducto = '';

  agregarProducto() {
    const p = this.nuevoProducto.trim();
    if (p) {
      this.productos.push(p);
      this.nuevoProducto = '';
    }
  }
}
