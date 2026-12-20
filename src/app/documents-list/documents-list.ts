import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DocumentModel } from '../document.model';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-documents-list',
  styleUrl: './documents-list.css',
  templateUrl: './documents-list.html',
})
export class DocumentsList {
  private http = inject(HttpClient);
  readonly documentsList = signal<DocumentModel[]>([]);

  ngOnInit() {
    this.http.get<DocumentModel[]>('http://localhost:3000/documents').subscribe((docs) => {
      this.documentsList.set(docs);
    });
  }

  protected removeDoc(id: number) {
    this.http.delete('http://localhost:3000/documents/' + id).subscribe(() => {
      this.documentsList.update((list) => list.filter((doc) => doc.id !== id));
    });
  }
}
