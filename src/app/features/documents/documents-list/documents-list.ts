import { Component, inject, signal } from '@angular/core';
import { DocumentModel } from '../document.model';
import { RouterLink } from '@angular/router';
import { DocumentApi } from '../document-api';

@Component({
  // [تغییر] RouterOutlet و HttpClient (بی‌استفاده) حذف شدند چون لیست دیگر والد مسیرها نیست
  imports: [RouterLink],
  selector: 'app-documents-list',
  styleUrl: './documents-list.css',
  templateUrl: './documents-list.html',
})
export class DocumentsList {
  private documentService = inject(DocumentApi);
  readonly documentsList = signal<DocumentModel[]>([]);

  ngOnInit() {
    this.documentService.getList().subscribe((list) => this.documentsList.set(list));
  }

  protected removeDoc(id: number) {
    this.documentService.remove(id).subscribe(() => {
      console.log('remove');
      this.documentsList.update((list) => list.filter((d) => d.id !== id));
    });
  }
}
