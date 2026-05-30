import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { API_ENDPOINTS } from '../../../core/constants/api-endpoints';
import {
  FinancialProduct,
  MessageResponse,
  ProductCreateRequest,
  ProductUpdateRequest,
  ProductsResponse
} from '../models/productos.model';

@Injectable({
  providedIn: 'root'
})
export class ProductosService {
  private readonly http = inject(HttpClient);

  findAll(): Observable<FinancialProduct[]> {
    return this.http.get<ProductsResponse>(API_ENDPOINTS.products).pipe(
      map(response => response.data)
    );
  }

  create(request: ProductCreateRequest): Observable<MessageResponse> {
    return this.http.post<MessageResponse>(API_ENDPOINTS.products, request);
  }

  update(id: string, request: ProductUpdateRequest): Observable<MessageResponse> {
    return this.http.put<MessageResponse>(`${API_ENDPOINTS.products}/${id}`, request);
  }

  delete(id: string): Observable<MessageResponse> {
    return this.http.delete<MessageResponse>(`${API_ENDPOINTS.products}/${id}`);
  }

  existsById(id: string): Observable<boolean> {
    return this.http.get<boolean>(`${API_ENDPOINTS.products}/verification/${encodeURIComponent(id)}`);
  }
}
