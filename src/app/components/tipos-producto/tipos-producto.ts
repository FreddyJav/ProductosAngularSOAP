import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipoProductoSoapService } from '../../services/tipo-producto-soap.service';
import { TipoProducto } from '../../models/tipo-producto.model';

@Component({
  selector: 'app-tipos-producto',
  imports: [CommonModule, FormsModule],
  templateUrl: './tipos-producto.html',
  styleUrl: './tipos-producto.css',
})
export class TiposProducto implements OnInit {
  tipos: TipoProducto[] = [];
  nuevoTipo: TipoProducto = { id: 0, tipo: '' };
  editando: boolean = false;

  constructor(private tipoService: TipoProductoSoapService) {}

  ngOnInit(): void {
    this.cargarTipos();
  }

  cargarTipos(): void {
    this.tipoService.listarTiposProducto().subscribe({
      next: (tipos) => {
        this.tipos = tipos;
        console.log('Tipos cargados:', tipos);
      },
      error: (error) => console.error('Error al cargar tipos:', error)
    });
  }

  guardarTipo(): void {
    if (!this.nuevoTipo.tipo.trim()) {
      alert('El campo tipo es requerido');
      return;
    }

    if (this.editando) {
      this.tipoService.actualizarTipoProducto(this.nuevoTipo).subscribe({
        next: () => {
          console.log('Tipo actualizado');
          this.cargarTipos();
          this.limpiarFormulario();
        },
        error: (error) => console.error('Error al actualizar:', error)
      });
    } else {
      this.tipoService.crearTipoProducto(this.nuevoTipo).subscribe({
        next: () => {
          console.log('Tipo creado');
          this.cargarTipos();
          this.limpiarFormulario();
        },
        error: (error) => console.error('Error al crear:', error)
      });
    }
  }

  editarTipo(tipo: TipoProducto): void {
    this.nuevoTipo = { ...tipo };
    this.editando = true;
  }

  eliminarTipo(id: number): void {
    if (confirm('Está seguro de eliminar este tipo de producto?')) {
      this.tipoService.eliminarTipoProducto(id).subscribe({
        next: () => {
          console.log('Tipo eliminado');
          this.cargarTipos();
        },
        error: (error) => console.error('Error al eliminar:', error)
      });
    }
  }

  limpiarFormulario(): void {
    this.nuevoTipo = { id: 0, tipo: '' };
    this.editando = false;
  }
}
