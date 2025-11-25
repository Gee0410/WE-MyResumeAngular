import { IndexComponent } from './index/index';
import { HobbiesComponent } from './hobbies/hobbies';
import { ContactComponent } from './contact/contact';
import { Routes } from "@angular/router";

export const routes: Routes = [
  { path: '', component: IndexComponent },
  { path: 'hobbies', component: HobbiesComponent },
  { path: 'contact', component: ContactComponent },
];

