import { Routes } from '@angular/router';
import { DocumentsList } from './documents-list/documents-list';
import { NewDoc } from './new-doc/new-doc';
import { DetailsDoc } from './details-doc/details-doc';

// [تغییر] مسیرها هم‌سطح شدند (دیگر پدر/فرزند نیستند) تا با برگشت از فرم،
// کامپوننت لیست از نو ساخته شود و لیست تازه بیاید.
// ترتیب مهم است: new_doc باید قبل از :id باشد.
export const DOCUMENT_ROUTES: Routes = [
  { path: 'documents_list', component: DocumentsList },
  { path: 'documents_list/new_doc', component: NewDoc },
  { path: 'documents_list/:id', component: DetailsDoc },
];
