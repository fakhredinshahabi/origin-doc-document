import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DocumentModel } from '../document.model';

@Component({
  imports: [RouterLink],
  selector: 'app-details-doc',
  styleUrl: './details-doc.css',
  templateUrl: './details-doc.html',
})
export class DetailsDoc {
  private http = inject(HttpClient);
  private activeRout = inject(ActivatedRoute);
  doc = signal<DocumentModel>({
    id: 0,
    title: '',
    text: '',
    category: 'educational',
  });
  ngOnInit() {
    const id = this.activeRout.snapshot.paramMap.get('id');
    this.http.get<DocumentModel>('http://localhost:3000/documents/' + id).subscribe((doc) => {
      this.doc.set(doc);
    });
  }
}
