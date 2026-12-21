import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Category, CratedDocumentModel } from '../document.model';
import { Router } from '@angular/router';
import { DocumentApi } from '../documents/document-api';

@Component({
  imports: [FormsModule],
  selector: 'app-new-doc',
  styleUrl: './new-doc.css',
  templateUrl: './new-doc.html',
})
export class NewDoc {
  private documentService=inject(DocumentApi)
  private router=inject(Router)

  text:string=''
  title:string=''
  category:Category="business"
  protected addDoc(){

    const body:CratedDocumentModel={
      title:this.title,
      text:this.text,
      category:this.category,

    }
   this.documentService.add(body).subscribe(()=>{
     this.router.navigateByUrl('documents_list')
   })

  }
}
