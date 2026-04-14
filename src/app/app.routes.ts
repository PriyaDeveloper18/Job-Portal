import { Routes } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';
import { HomeComponent } from './home/home.component';
import { SignComponent } from './sign/sign.component';
import { JobListComponent } from './job-list/job-list.component';
import { UserDashbaordComponent } from './user-dashbaord/user-dashbaord.component';
import { CompanyDashboardComponent } from './company-dashboard/company-dashboard.component';
import { ContactComponent } from './contact/contact.component';
import { AboutComponent } from './about/about.component';
import { PostJobComponent } from './post-job/post-job.component';
import { RegisterComponent } from './register/register.component';
import { PostpageComponent } from './postpage/postpage.component';
import { ProfileComponent } from './profile/profile.component';

export const routes: Routes = [

    { path: '', component: HomeComponent },
    { path: 'navbar', component: NavbarComponent },
    { path: 'sign-in', component: SignComponent },
    { path: 'job', component: JobListComponent },
    { path: 'user', component: UserDashbaordComponent },
    { path: 'company', component: CompanyDashboardComponent },
    { path: 'contact', component: ContactComponent },
    { path: 'about', component: AboutComponent },
    { path: 'post-job', component: PostJobComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'profile', component: ProfileComponent },

    { path: 'postpage', component: PostpageComponent },


];
