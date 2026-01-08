import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoSoapService } from '../../services/producto-soap.service';
import { TipoProductoSoapService } from '../../services/tipo-producto-soap.service';
import { Producto } from '../../models/producto.model';
import { TipoProducto } from '../../models/tipo-producto.model';

@Component({
  selector: 'app-productos',
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos implements OnInit {
  productos: Producto[] = [];
  tipos: TipoProducto[] = [];
  nuevoProducto: Producto = { id: 0, idTipo: 0, descripcion: '', valor: 0, costo: 0 };
  editando: boolean = false;

  constructor(
    private productoService: ProductoSoapService,
    private tipoService: TipoProductoSoapService
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
    this.cargarTipos();
  }

  cargarProductos(): void {
    this.productoService.listarProductos().subscribe({
      next: (productos) => {
        this.productos = productos;
        console.log('Productos cargados:', productos);
      },
      error: (error) => console.error('Error al cargar productos:', error)
    });
  }

  cargarTipos(): void {
    this.tipoService.listarTiposProducto().subscribe({
      next: (tipos) => {
        this.tipos = tipos;
      },
      error: (error) => console.error('Error al cargar tipos:', error)
    });
  }

  guardarProducto(): void {
    if (!this.validarProducto()) return;

    if (this.editando) {
      this.productoService.actualizarProducto(this.nuevoProducto).subscribe({
        next: () => {
          console.log('Producto actualizado');
          this.cargarProductos();
          this.limpiarFormulario();
        },
        error: (error) => console.error('Error al actualizar:', error)
      });
    } else {
      this.productoService.crearProducto(this.nuevoProducto).subscribe({
        next: () => {
          console.log('Producto creado');
          this.cargarProductos();
          this.limpiarFormulario();
        },
        error: (error) => console.error('Error al crear:', error)
      });
    }
  }

  editarProducto(producto: Producto): void {
    this.nuevoProducto = { ...producto };
    this.editando = true;
  }

  eliminarProducto(id: number): void {
    if (confirm('Está seguro de eliminar este producto?')) {
      this.productoService.eliminarProducto(id).subscribe({
        next: () => {
          console.log('Producto eliminado');
          this.cargarProductos();
        },
        error: (error) => console.error('Error al eliminar:', error)
      });
    }
  }

  validarProducto(): boolean {
    if (!this.nuevoProducto.descripcion.trim()) {
      alert('La descripción es requerida');
      return false;
    }
    if (this.nuevoProducto.idTipo === 0) {
      alert('Debe seleccionar un tipo de producto');
      return false;
    }
    if (this.nuevoProducto.valor <= 0 || this.nuevoProducto.costo <= 0) {
      alert('El valor y costo deben ser mayores a 0');
      return false;
    }
    return true;
  }

  limpiarFormulario(): void {
    this.nuevoProducto = { id: 0, idTipo: 0, descripcion: '', valor: 0, costo: 0 };
    this.editando = false;
  }

  obtenerNombreTipo(idTipo: number): string {
    const tipo = this.tipos.find(t => t.id === idTipo);
    return tipo ? tipo.tipo : 'Desconocido';
  }
}
