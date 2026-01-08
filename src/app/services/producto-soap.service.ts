import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Producto } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class ProductoSoapService {
  private url = 'http://localhost:5033/ProductoService.svc';

  constructor(private http: HttpClient) {}

  listarProductos(): Observable<Producto[]> {
    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/IProductoService/ListarProductos'
    });

    const soapBody = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" 
               xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
               xmlns:xsd="http://www.w3.org/2001/XMLSchema">
  <soap:Body>
    <ListarProductos xmlns="http://tempuri.org/" />
  </soap:Body>
</soap:Envelope>`;

    return this.http.post(this.url, soapBody, { headers, responseType: 'text' })
      .pipe(map(response => this.parseListarResponse(response)));
  }

  obtenerProducto(id: number): Observable<Producto | null> {
    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/IProductoService/ObtenerProducto'
    });

    const soapBody = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" 
               xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
               xmlns:xsd="http://www.w3.org/2001/XMLSchema">
  <soap:Body>
    <ObtenerProducto xmlns="http://tempuri.org/">
      <id>${id}</id>
    </ObtenerProducto>
  </soap:Body>
</soap:Envelope>`;

    return this.http.post(this.url, soapBody, { headers, responseType: 'text' })
      .pipe(map(response => this.parseObtenerResponse(response)));
  }

  crearProducto(producto: Producto): Observable<void> {
    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/IProductoService/CrearProducto'
    });

    const soapBody = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" 
               xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
               xmlns:xsd="http://www.w3.org/2001/XMLSchema">
  <soap:Body>
    <CrearProducto xmlns="http://tempuri.org/">
      <producto xmlns:a="http://schemas.datacontract.org/2004/07/" xmlns:i="http://www.w3.org/2001/XMLSchema-instance">
        <a:Costo>${producto.costo}</a:Costo>
        <a:Descripcion>${producto.descripcion}</a:Descripcion>
        <a:Id>${producto.id}</a:Id>
        <a:IdTipo>${producto.idTipo}</a:IdTipo>
        <a:Valor>${producto.valor}</a:Valor>
      </producto>
    </CrearProducto>
  </soap:Body>
</soap:Envelope>`;

    return this.http.post(this.url, soapBody, { headers, responseType: 'text' })
      .pipe(map(() => void 0));
  }

  actualizarProducto(producto: Producto): Observable<void> {
    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/IProductoService/ActualizarProducto'
    });

    const soapBody = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" 
               xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
               xmlns:xsd="http://www.w3.org/2001/XMLSchema">
  <soap:Body>
    <ActualizarProducto xmlns="http://tempuri.org/">
      <producto xmlns:a="http://schemas.datacontract.org/2004/07/" xmlns:i="http://www.w3.org/2001/XMLSchema-instance">
        <a:Costo>${producto.costo}</a:Costo>
        <a:Descripcion>${producto.descripcion}</a:Descripcion>
        <a:Id>${producto.id}</a:Id>
        <a:IdTipo>${producto.idTipo}</a:IdTipo>
        <a:Valor>${producto.valor}</a:Valor>
      </producto>
    </ActualizarProducto>
  </soap:Body>
</soap:Envelope>`;

    return this.http.post(this.url, soapBody, { headers, responseType: 'text' })
      .pipe(map(() => void 0));
  }

  eliminarProducto(id: number): Observable<void> {
    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/IProductoService/EliminarProducto'
    });

    const soapBody = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" 
               xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
               xmlns:xsd="http://www.w3.org/2001/XMLSchema">
  <soap:Body>
    <EliminarProducto xmlns="http://tempuri.org/">
      <id>${id}</id>
    </EliminarProducto>
  </soap:Body>
</soap:Envelope>`;

    return this.http.post(this.url, soapBody, { headers, responseType: 'text' })
      .pipe(map(() => void 0));
  }

  private parseListarResponse(xml: string): Producto[] {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xml, 'text/xml');
    const productos: Producto[] = [];

    const prodNodes = xmlDoc.getElementsByTagNameNS('http://schemas.datacontract.org/2004/07/', 'Producto');
    
    if (prodNodes.length === 0) {
      const prodNodesSinNS = xmlDoc.getElementsByTagName('Producto');
      for (let i = 0; i < prodNodesSinNS.length; i++) {
        const node = prodNodesSinNS[i];
        productos.push({
          id: parseInt(this.getNodeValue(node, 'Id') || '0'),
          idTipo: parseInt(this.getNodeValue(node, 'IdTipo') || '0'),
          descripcion: this.getNodeValue(node, 'Descripcion') || '',
          valor: parseFloat(this.getNodeValue(node, 'Valor') || '0'),
          costo: parseFloat(this.getNodeValue(node, 'Costo') || '0')
        });
      }
    } else {
      for (let i = 0; i < prodNodes.length; i++) {
        const node = prodNodes[i];
        productos.push({
          id: parseInt(this.getNodeValueNS(node, 'Id') || '0'),
          idTipo: parseInt(this.getNodeValueNS(node, 'IdTipo') || '0'),
          descripcion: this.getNodeValueNS(node, 'Descripcion') || '',
          valor: parseFloat(this.getNodeValueNS(node, 'Valor') || '0'),
          costo: parseFloat(this.getNodeValueNS(node, 'Costo') || '0')
        });
      }
    }

    return productos;
  }

  private parseObtenerResponse(xml: string): Producto | null {
    const productos = this.parseListarResponse(xml);
    return productos.length > 0 ? productos[0] : null;
  }

  private getNodeValue(parent: Element, tagName: string): string | null {
    const node = parent.getElementsByTagName(tagName)[0];
    return node?.textContent || null;
  }

  private getNodeValueNS(parent: Element, tagName: string): string | null {
    const node = parent.getElementsByTagNameNS('http://schemas.datacontract.org/2004/07/', tagName)[0];
    return node?.textContent || null;
  }
}
