import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { HeaderComponent } from './component/header/header.component';
import { FooterComponent } from './component/footer/footer.component';
import { NavbarComponent } from './component/navbar/navbar.component';
import { SidebarComponent } from './component/sidebar/sidebar.component';
import { LoginComponent } from './forms/login/login.component';
import { RegisterComponent } from './forms/register/register.component';
import { CaseStudyComponent } from './pages/case-study/case-study.component';
import { HomeComponent } from './pages/home/home.component';
import { ViewBlogsComponent } from './pages/view-blogs/view-blogs.component';
import { ViewProductsComponent } from './pages/view-products/view-products.component';
import { ViewTestimonialsComponent } from './pages/view-testimonials/view-testimonials.component';
import { AboutClinicComponent } from './pages/about/about-clinic/about-clinic.component';
import { AboutDoctorComponent } from './pages/about/about-doctor/about-doctor.component';
import { AboutVisionComponent } from './pages/about/about-vision/about-vision.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatInputModule} from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { AppointmentComponent } from './forms/appointment/appointment.component';
import { AddProductComponent } from './admin/add-product/add-product.component';
import { AddBlogsComponent } from './admin/add-blogs/add-blogs.component';
import { DiseaseComponent } from './pages/disease/disease.component';


@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    NavbarComponent,
    SidebarComponent,
    LoginComponent,
    RegisterComponent,
    CaseStudyComponent,
    HomeComponent,
    ViewBlogsComponent,
    ViewProductsComponent,
    ViewTestimonialsComponent,
    AboutClinicComponent,
    AboutDoctorComponent,
    AboutVisionComponent,
    AppointmentComponent,
    AddProductComponent,
    AddBlogsComponent,
    DiseaseComponent

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule

    

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
