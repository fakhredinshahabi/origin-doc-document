import { Routes } from '@angular/router';
import { DOCUMENT_ROUTES } from './features/documents/documents.routes';
import { Notfound } from './notfound/notfound';

// [تغییر] مسیرهای feature بدون children و هم‌سطح ثبت می‌شوند.
// مسیر ** باید آخرین مورد باشد تا هر آدرس نامعتبر به صفحه‌ی 404 برود.
export const routes: Routes = [
  { path: '', redirectTo: 'documents_list', pathMatch: 'full' },
  ...DOCUMENT_ROUTES,
  { path: '**', component: Notfound },
];
