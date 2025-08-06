import { ViewportScroller } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about-doctor',
  templateUrl: './about-doctor.component.html',
  styleUrls: ['./about-doctor.component.css']
})
export class AboutDoctorComponent implements OnInit {
  constructor(private viewportScroller: ViewportScroller) {}
  
    ngOnInit() {
      this.viewportScroller.scrollToPosition([0, 0]); // Scrolls to top-left of the page
    }
  

}
