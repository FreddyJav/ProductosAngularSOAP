import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <h1>Sistema de Gestión de Productos</h1>
      <div class="nav-links">
        <a routerLink="/tipos-producto" routerLinkActive="active">Tipos de Producto</a>
        <a routerLink="/productos" routerLinkActive="active">Productos</a>
      </div>
    </nav>
    <router-outlet></router-outlet>
  `,
  styles: `
    .navbar {
      background-color: #343a40;
      color: white;
      padding: 15px 30px;
      margin-bottom: 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .navbar h1 {
      margin: 0;
      font-size: 24px;
    }
    
    .nav-links {
      display: flex;
      gap: 20px;
    }
    
    .nav-links a {
      color: white;
      text-decoration: none;
      padding: 8px 16px;
      border-radius: 4px;
      transition: background-color 0.3s;
    }
    
    .nav-links a:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }
    
    .nav-links a.active {
      background-color: #007bff;
    }
  `
})
export class App {
  title = 'ProductosAngularSOAP';
}
