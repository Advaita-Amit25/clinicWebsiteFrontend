import { ViewportScroller } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about-vision',
  templateUrl: './about-vision.component.html',
  styleUrls: ['./about-vision.component.css']
})
export class AboutVisionComponent implements OnInit {
  constructor(private viewportScroller: ViewportScroller) {}
  
    ngOnInit() {
      this.viewportScroller.scrollToPosition([0, 0]); // Scrolls to top-left of the page
    }
  

}
