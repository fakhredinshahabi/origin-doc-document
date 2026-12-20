import { Routes } from '@angular/router';
import { DocumentsList } from './documents-list/documents-list';
import { DetailsDoc } from './details-doc/details-doc';
import { NewDoc } from './new-doc/new-doc';
import { Notfound } from './notfound/notfound';

export const routes: Routes = [
  {path:'',redirectTo:'documents_list',pathMatch:'full'},
  {path:'documents_list',component:DocumentsList},
  {path:'new_doc',component:NewDoc},
  {path:'documents_list/:id',component:DetailsDoc},
  {path:"**",component:Notfound}

];
