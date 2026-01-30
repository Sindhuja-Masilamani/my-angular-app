import { Routes } from '@angular/router';
import { HomePage } from './Components/home-page/home-page';
import { CreateUserComponent } from './Components/create-user-component/create-user-component';
import { ViewUserComponent } from './Components/view-user-component/view-user-component';

export const routes: Routes = [

    { path: '', redirectTo: '/home', pathMatch: 'full' }, // Redirect empty path
    { path: 'home', component: HomePage } ,
    { path: 'create-user', component: CreateUserComponent },
    { path: 'view-user', component: ViewUserComponent },


];
