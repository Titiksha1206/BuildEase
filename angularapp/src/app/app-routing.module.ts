import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomePageComponent } from './components/home-page/home-page.component';
import { AdminMaterialComponent } from './components/admin-material/admin-material.component';
import { UserviewmaterialComponent } from './components/userviewmaterial/userviewmaterial.component';
import { UseraddrequestComponent } from './components/useraddrequest/useraddrequest.component';
import { UseraddfeedbackComponent } from './components/useraddfeedback/useraddfeedback.component';
import { AdminInsightsComponent } from './components/admin-insights/admin-insights.component';
import { AdminViewMaterialComponent } from './components/admin-view-material/admin-view-material.component';
import { AdminviewfeedbackComponent } from './components/adminviewfeedback/adminviewfeedback.component';
import { AdminviewappliedrequestComponent } from './components/adminviewappliedrequest/adminviewappliedrequest.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { UsernavComponent } from './components/usernav/usernav.component';
import { UserviewfeedbackComponent } from './components/userviewfeedback/userviewfeedback.component';
import { UserviewappliedrequestComponent } from './components/userviewappliedrequest/userviewappliedrequest.component';
import { ErrorComponent } from './components/error/error.component';

const routes: Routes = [
  {path:'', redirectTo:"/home", pathMatch:'full'},
  {path:'home', component: HomePageComponent},
  {path:'adminInsights', component:AdminInsightsComponent},
  {path:"adminMaterial", component: AdminMaterialComponent},
  {path:'adminViewMaterial', component: AdminViewMaterialComponent},
  {path:'adminViewFeedback', component:AdminviewfeedbackComponent},
  {path:'adminViewAppliedReq', component:AdminviewappliedrequestComponent},
  {path:'login', component:LoginComponent},
  {path:'signup', component: SignupComponent},
  {path:'user',component:UsernavComponent},
  {path:'userviewmaterial',component:UserviewmaterialComponent},
  {path:'useraddrequest',component:UseraddrequestComponent},
  {path:'useraddfeedback',component:UseraddfeedbackComponent},
  { path: 'userviewfeedback', component: UserviewfeedbackComponent },
  {path: 'adminMaterial/:id', component: AdminMaterialComponent},
  {path: 'userrequests/my', component: UserviewappliedrequestComponent },
  {path:'error', component:ErrorComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
