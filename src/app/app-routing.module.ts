import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './forms/login/login.component';
import { RegisterComponent } from './forms/register/register.component';
import { CaseStudyComponent } from './pages/case-study/case-study.component';
import { ViewBlogsComponent } from './pages/view-blogs/view-blogs.component';
import { ViewProductsComponent } from './pages/view-products/view-products.component';
import { ViewTestimonialsComponent } from './pages/view-testimonials/view-testimonials.component';
import { AboutClinicComponent } from './pages/about/about-clinic/about-clinic.component';
import { AboutVisionComponent } from './pages/about/about-vision/about-vision.component';
import { AboutDoctorComponent } from './pages/about/about-doctor/about-doctor.component';
import { AppointmentComponent } from './forms/appointment/appointment.component';
import { AddProductComponent } from './admin/add-product/add-product.component';
import { AddBlogsComponent } from './admin/add-blogs/add-blogs.component';
import { DiseaseComponent } from './pages/disease/disease.component';
import { FooterComponent } from './component/footer/footer.component';

const routes: Routes = [
  { path: '', component: HomeComponent }, // Default route
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'appointment', component: AppointmentComponent },
  { path: 'case-studies', component: CaseStudyComponent },
  { path: 'blogs', component: ViewBlogsComponent },
  { path: 'products', component: ViewProductsComponent },
  { path: 'testimonials', component: ViewTestimonialsComponent },
  { path: 'about/clinic', component: AboutClinicComponent },
  { path: 'about/doctor', component: AboutDoctorComponent },
  { path: 'about/vision', component: AboutVisionComponent },
  { path: 'admin/add-product', component: AddProductComponent },
  { path: 'admin/add-blog', component: AddBlogsComponent },
  { path: 'pages/disease', component: DiseaseComponent }, 
  { path: '**', redirectTo: '' }, // Wildcard route to redirect to home
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
