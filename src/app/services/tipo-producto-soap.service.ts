import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { TipoProducto } from '../models/tipo-producto.model';

@Injectable({
  providedIn: 'root'
})
export class TipoProductoSoapService {
  private url = 'http://localhost:5033/TipoProductoService.svc';

  constructor(private http: HttpClient) {}

  listarTiposProducto(): Observable<TipoProducto[]> {
    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/ITipoProductoService/ListarTiposProducto'
    });

    const soapBody = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" 
               xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
               xmlns:xsd="http://www.w3.org/2001/XMLSchema">
  <soap:Body>
    <ListarTiposProducto xmlns="http://tempuri.org/" />
  </soap:Body>
</soap:Envelope>`;

    return this.http.post(this.url, soapBody, { headers, responseType: 'text' })
      .pipe(map(response => this.parseListarResponse(response)));
  }

  obtenerTipoProducto(id: number): Observable<TipoProducto | null> {
    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/ITipoProductoService/ObtenerTipoProducto'
    });

    const soapBody = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" 
               xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
               xmlns:xsd="http://www.w3.org/2001/XMLSchema">
  <soap:Body>
    <ObtenerTipoProducto xmlns="http://tempuri.org/">
      <id>${id}</id>
    </ObtenerTipoProducto>
  </soap:Body>
</soap:Envelope>`;

    return this.http.post(this.url, soapBody, { headers, responseType: 'text' })
      .pipe(map(response => this.parseObtenerResponse(response)));
  }

  crearTipoProducto(tipo: TipoProducto): Observable<void> {
    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/ITipoProductoService/CrearTipoProducto'
    });

    const soapBody = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" 
               xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
               xmlns:xsd="http://www.w3.org/2001/XMLSchema">
  <soap:Body>
    <CrearTipoProducto xmlns="http://tempuri.org/">
      <tipoProducto xmlns:a="http://schemas.datacontract.org/2004/07/" xmlns:i="http://www.w3.org/2001/XMLSchema-instance">
        <a:Id>${tipo.id}</a:Id>
        <a:Tipo>${tipo.tipo}</a:Tipo>
      </tipoProducto>
    </CrearTipoProducto>
  </soap:Body>
</soap:Envelope>`;

    return this.http.post(this.url, soapBody, { headers, responseType: 'text' })
      .pipe(map(() => void 0));
  }

  actualizarTipoProducto(tipo: TipoProducto): Observable<void> {
    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/ITipoProductoService/ActualizarTipoProducto'
    });

    const soapBody = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" 
               xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
               xmlns:xsd="http://www.w3.org/2001/XMLSchema">
  <soap:Body>
    <ActualizarTipoProducto xmlns="http://tempuri.org/">
      <tipoProducto xmlns:a="http://schemas.datacontract.org/2004/07/" xmlns:i="http://www.w3.org/2001/XMLSchema-instance">
        <a:Id>${tipo.id}</a:Id>
        <a:Tipo>${tipo.tipo}</a:Tipo>
      </tipoProducto>
    </ActualizarTipoProducto>
  </soap:Body>
</soap:Envelope>`;

    return this.http.post(this.url, soapBody, { headers, responseType: 'text' })
      .pipe(map(() => void 0));
  }

  eliminarTipoProducto(id: number): Observable<void> {
    const headers = new HttpHeaders({
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': 'http://tempuri.org/ITipoProductoService/EliminarTipoProducto'
    });

    const soapBody = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" 
               xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
               xmlns:xsd="http://www.w3.org/2001/XMLSchema">
  <soap:Body>
    <EliminarTipoProducto xmlns="http://tempuri.org/">
      <id>${id}</id>
    </EliminarTipoProducto>
  </soap:Body>
</soap:Envelope>`;

    return this.http.post(this.url, soapBody, { headers, responseType: 'text' })
      .pipe(map(() => void 0));
  }

  private parseListarResponse(xml: string): TipoProducto[] {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xml, 'text/xml');
    const tipos: TipoProducto[] = [];

    const tipoNodes = xmlDoc.getElementsByTagNameNS('http://schemas.datacontract.org/2004/07/', 'TipoProducto');
    
    if (tipoNodes.length === 0) {
      const tipoNodesSinNS = xmlDoc.getElementsByTagName('TipoProducto');
      for (let i = 0; i < tipoNodesSinNS.length; i++) {
        const node = tipoNodesSinNS[i];
        tipos.push({
          id: parseInt(this.getNodeValue(node, 'Id') || '0'),
          tipo: this.getNodeValue(node, 'Tipo') || ''
        });
      }
    } else {
      for (let i = 0; i < tipoNodes.length; i++) {
        const node = tipoNodes[i];
        tipos.push({
          id: parseInt(this.getNodeValueNS(node, 'Id') || '0'),
          tipo: this.getNodeValueNS(node, 'Tipo') || ''
        });
      }
    }

    return tipos;
  }

  private parseObtenerResponse(xml: string): TipoProducto | null {
    const tipos = this.parseListarResponse(xml);
    return tipos.length > 0 ? tipos[0] : null;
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
