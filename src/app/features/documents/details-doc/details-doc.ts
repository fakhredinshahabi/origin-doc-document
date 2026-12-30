import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DocumentModel } from '../document.model';
import { DocumentApi } from '../document-api';
import { ApiError } from '../../../core/interceptors/error.interceptor';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
// [توضیح ch5] Panel قاب عمومی صفحه است (shared) تا ظاهر لیست/جزئیات/فرم یکسان شود.
import { Panel } from '../../../shared/panel/panel';

@Component({
  // [تغییر ch5] Panel اضافه شد تا کل قالب صفحه داخل قاب با عنوان ثابت برود.
  imports: [RouterLink, Panel],
  selector: 'app-details-doc',
  styleUrl: './details-doc.css',
  templateUrl: './details-doc.html',
})
export class DetailsDoc {
  private documentService=inject(DocumentApi)
  private activeRout = inject(ActivatedRoute);
  private destroyRef=inject(DestroyRef)
  loading=signal<boolean>(false);
  errorMessage=signal<string|null>(null)
  private idStr= this.activeRout.snapshot.paramMap.get('id');
  doc = signal<DocumentModel>({
    id: 0,
    title: '',
    text: '',
    category: 'educational',
  });
  ngOnInit() {
    // const id=this.activeRout.paramMap.subscribe((params)=> params.get('id'))
    this.load()
  }
  load(){
    this.loading.set(true)
    this.errorMessage.set(null)
    const id= this.idStr ? +this.idStr :0;
    this.documentService.getById(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
    next:(doc) => {this.doc.set(doc);this.loading.set(false)},
      error:((err:ApiError)=>{this.loading.set(false);this.errorMessage.set(err.message)})
  })
  }
}
