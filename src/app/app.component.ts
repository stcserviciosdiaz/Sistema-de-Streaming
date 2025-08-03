import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Producto {
  nombre: string;
  imagen: string;
  description: string;
  categoria: string;
  stock: string;
  enlace: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'streaming';

  categoriaSeleccionada: string = '*';

  public currentPage: number = 1;
  public itemsPerPage: number = 3;


  productos: Producto[] = [
    { nombre: 'Max - Neflix',
      imagen: 'https://res.cloudinary.com/dytxy4zvd/image/upload/v1740771649/LunaStreaming/1740771649037-max.jpg',
      categoria: 'streaming',
      stock: '32',
      description: 'esto es una descripcion de prueba',
      enlace: 'https://wa.link/zzor2g'
    },
    { nombre: 'CoD Mobile',
      imagen: 'https://res.cloudinary.com/dytxy4zvd/image/upload/v1737423055/LunaStreaming/1737423054308-NETFLIX%20PERFIL.jpg',
      categoria: 'streaming',
      stock: ' 12',
      description: 'esto es una descripcion de prueba',
      enlace: 'https://wa.link/zzor2g'
    },
    { nombre: 'Lords Mobile',
      imagen: 'https://res.cloudinary.com/dytxy4zvd/image/upload/v1738629228/LunaStreaming/1738629227567-Paramount.jpg',
      categoria: 'streaming',
      stock: '12',
      description: 'esto es una descripcion de prueba',
      enlace: 'https://wa.link/zzor2g'
    },
    { nombre: 'Ludo Club',
      imagen: 'https://res.cloudinary.com/dytxy4zvd/image/upload/v1739577731/LunaStreaming/1739577731141-images%20%2819%29.jpg',
      categoria: 'streaming',
      stock: ' 4',
      description: 'esto es una descripcion de prueba',
      enlace: 'https://wa.link/zzor2g'
    },
    { nombre: 'Clash Royale',
      imagen: 'https://res.cloudinary.com/dytxy4zvd/image/upload/v1734749905/LunaStreaming/1734749905233-IMG-20241220-WA0251.jpg',
      categoria: 'streaming',
      stock: ' 3',
      description: 'esto es una descripcion de prueba',
      enlace: 'https://wa.link/zzor2g'
    },
    { nombre: 'Brawl Stars',
      imagen: 'https://res.cloudinary.com/dytxy4zvd/image/upload/v1740066989/LunaStreaming/1740066988969-netflixdisney.jpg',
      categoria: 'streaming',
      stock: ' 4',
      description: 'esto es una descripcion de prueba',
      enlace: 'https://wa.link/zzor2g'
    },
    { nombre: 'Free Fire',
      imagen: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjtecbigB_eZILWHLU__HDwM43ymYS9p5ViZaSCJmtoP-3UP2rm_8FhlKh603da1rsdVtKvJgbodtWn2i64F8-OwFhrjFunhMDD_BwtYYNl7yoh0geDbciS0mGNW6A2XgdBH2e-XfaviO9C3NcLRJ6rJkWeVgZIup_J5nbyqwm8YRstR6i5PpQeX8G_dFVN/s300/freefire.jpg',
      categoria: 'juegos',
      stock: '56',
      description: 'esto es una descripcion de prueba"',
      enlace: 'https://wa.link/zzor2g'
    },
    { nombre: 'VALORANT',
      imagen: 'https://cdn2.unrealengine.com/egs-valorant-update-waylay-breaker-1920x1080-eb0089dc3a9c.jpg?resize=1&w=854&h=480&quality=medium',
      categoria: 'juegos',
      stock: '24',
      description: 'esto es una descripcion de prueba',
      enlace: 'https://wa.link/zzor2g'
    },
    { nombre: 'Mortal Shell',
      imagen: 'https://cdn1.epicgames.com/salesEvent/salesEvent/066a34b0-e1dc-4eee-87f9-42b95d5238c6_2560x1440-60b72b7b1479ebafc188502d441c3ee5?resize=1&w=854&h=480&quality=medium',
      categoria: 'juegos',
      stock: '54',
      description: 'esto es una descripcion de prueba',
      enlace: 'https://wa.link/zzor2g'
    },
    { nombre: 'Verificación 1año',
      imagen: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi2kskoaq-8JS6lHhpo4ZvHHSchcbrt2CCTvGeyAuCo45XM6VLdfktL86tGqd_yMrcRMoNQD15zJIaMj5UbKO0k_MdiJ9GSQ_nln-TimSfzGweR7xvEvpZK0py9PZrSmZahXJjiLTtnlapybin0XLklOwE8TppApBhOo-shM0gghDSb1DqaCQI0M2O2/s1600/1a%C3%B1o.jpg',
      categoria: 'paypal',
      stock: '54',
      description: 'esto es una descripcion de prueba',
      enlace: 'https://wa.link/zzor2g'
    },
    { nombre: 'Verificación 3año',
      imagen: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh1Ls4v9pixrErE3FSVof71O94V2b0KsB3TIUekiZG5qdPpe4e63gPgmSVI0SX7_GtW1cHXuQg2m8BzocxSgZoXyrDUHW2hHb0-vOgsA_FmLgJYr-94HffEE-I85NsetxuUM8nr03EiUOnsd_UM0aCD9R-0TdI-mKNMZqr6ZcndSwwOp9nyUK5xInRN/s1600/3mese.jpg',
      categoria: 'paypal',
      stock: '54',
      description: 'esto es una descripcion de prueba',
      enlace: 'https://wa.link/zzor2g'
    },
    { nombre: 'Verificación 6año',
      imagen: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhY08qq_kW07eNhfW7zILga6jb0HEmJK2aodKYxWBkO9LJQjONa-PcIQKnLJNWKzT8A4u6Cy4KEepGROuBJr0JxdwkrgLdaIf9L-SEgwwfrEdtusJKphTnF0PfwR-ufzUHlllISb_5rzJAmiMNv5ebm-DjkM65tyvjqZCgBWc4wKXPI0RIUxcjGDSjb/s1600/6mese.jpg',
      categoria: 'paypal',
      stock: '54',
      description: 'esto es una descripcion de prueba',
      enlace: 'https://wa.link/zzor2g'
    },
    { nombre: 'Movistar',
      imagen: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhTDLWQL07OmnMFg5mIU4JpOcwnPuIes5JvEDp840ua3HvybUOMIdAV38SCvx5yQpfYjkhsZZpWHdXsDTXMdRo-_zOlJpdLgnUAmCq9-toAeBHMSTsYCqFbZvjRMIB14YPbo98CTIbspYx6bdtEzcCx7XMKtcYT9Edvkn6gjxCujvT2HtADEbRZreYRnzTI/s1370/telefonica-movistar-logo.jpg',
      categoria: 'recargas',
      stock: '54',
      description: 'esto es una descripcion de prueba',
      enlace: 'https://wa.link/zzor2g'
    },
    { nombre: 'DirecTV',
      imagen: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhMVdh4zdJxtyK4ySJKl7eKW7FgI2twM6vsEu3Tb1-eMeb_7cfX-mUIxnVStVTEwtWnzEnolVqFnYJ4CostIeYeH_yEbB7_5YjbQxShQ6DRGqdFcdM6U4CBK8b13uG9aOj_sTDIieHq8I8K2nWyUJMhiXj4kc0Y5sU9-yvfA_SLJP2uvvM9zjt7RoqjiUCB/s225/images.jpg',
      categoria: 'recargas',
      stock: '54',
      description: 'esto es una descripcion de prueba',
      enlace: 'https://wa.link/zzor2g'
    }
  ];

  // Cambiar de categoría y reiniciar a la primera página
  cambiarCategoria(categoria: string) {
    this.categoriaSeleccionada = categoria;
    this.currentPage = 1;
  }

  get productosFiltrados() {
    return this.categoriaSeleccionada === '*'
      ? this.productos
      : this.productos.filter(p => p.categoria === this.categoriaSeleccionada);
  }





  // Obtener los productos de la página actual
  get paginatedItems() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.productosFiltrados.slice(start, end);
  }


  // Cambiar página
  changePage(page: number) {
      this.currentPage = page;
  }

  // Obtener el número total de páginas
  get totalPages(): number {
      return Math.ceil(this.productosFiltrados.length / this.itemsPerPage);
  }


}
