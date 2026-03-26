import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DesignsModule } from './designs/designs.module';

const routes: Routes = [
  {path:'design', loadChildren:()=>import('./designs/designs.module').then(m=>m.DesignsModule)},
  {path:'**',pathMatch:'full', redirectTo:'design'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
