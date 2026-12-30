import { Routes } from '@angular/router';

import { Notfound } from './notfound/notfound';


// [تغییر] مسیرهای feature بدون children و هم‌سطح ثبت می‌شوند.
// مسیر ** باید آخرین مورد باشد تا هر آدرس نامعتبر به صفحه‌ی 404 برود.
export const routes: Routes = [

  { path: 'documents',
  loadChildren:()=>import('./features/documents/documents.routes').then((rout)=>rout.DOCUMENT_ROUTES)
  },
  {path:'',redirectTo:'documents',pathMatch:'full'},
  { path: '**', component: Notfound },
];
