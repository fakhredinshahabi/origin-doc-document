import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BASE_API_URL } from '../../core/base-api-url.token';
import { Observable, Subscription } from 'rxjs';
import { CratedDocumentModel, DocumentModel } from './document.model';

@Injectable({ providedIn: 'root' })
export class DocumentApi {
  private http = inject(HttpClient);
  private base_url = inject(BASE_API_URL);
  getList(): Observable<DocumentModel[]> {
    return this.http.get<DocumentModel[]>(`${this.base_url}/documents`);
  }

  getById(id: number): Observable<DocumentModel> {
    return this.http.get<DocumentModel>(`${this.base_url}/documents/${id}`);
  }
  remove(id: number|string): Observable<void> {
    return this.http.delete<void>(`${this.base_url}/documents/${id}`);
  }
  add(body: CratedDocumentModel): Observable<DocumentModel> {
    return this.http.post<DocumentModel>(`${this.base_url}/documents`, body);
  }
}
