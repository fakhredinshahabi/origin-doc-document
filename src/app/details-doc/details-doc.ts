import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DocumentModel } from '../document.model';
import { DocumentApi } from '../documents/document-api';

@Component({
  imports: [RouterLink],
  selector: 'app-details-doc',
  styleUrl: './details-doc.css',
  templateUrl: './details-doc.html',
})
export class DetailsDoc {
  private documentService=inject(DocumentApi)
  private activeRout = inject(ActivatedRoute);
  doc = signal<DocumentModel>({
    id: 0,
    title: '',
    text: '',
    category: 'educational',
  });
  ngOnInit() {
    // const id=this.activeRout.paramMap.subscribe((params)=> params.get('id'))
    const idStr= this.activeRout.snapshot.paramMap.get('id');
    const id= idStr ? +idStr :0;
    this.documentService.getById(id).subscribe((doc)=>this.doc.set(doc))
  }
}
