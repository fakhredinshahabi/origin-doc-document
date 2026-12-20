import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Category, CratedDocumentModel } from '../document.model';
import { Router } from '@angular/router';
import { form } from '@angular/forms/signals';

@Component({
  imports: [FormsModule],
  selector: 'app-new-doc',
  styleUrl: './new-doc.css',
  templateUrl: './new-doc.html',
})
export class NewDoc {
  private http=inject(HttpClient)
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
    this.http.post("http://localhost:3000/documents",body).subscribe((doc)=>{ this.router.navigateByUrl('documents_list')}

    )
  }
}
