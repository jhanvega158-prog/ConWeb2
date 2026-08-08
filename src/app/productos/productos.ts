import { Component } from '@angular/core';

@Component({
  selector: 'app-productos',
  imports: [],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
productos = [
  {id: 1, nombre: 'Producto 1', precio: 10, stock: 5},
  {id: 2, nombre: 'Producto 2', precio: 20, stock: 0},
  {id: 3, nombre: 'Producto 3', precio: 30, stock: 10},
]
  nombre: string = 'Juan';
  edad: number = 30;
}
