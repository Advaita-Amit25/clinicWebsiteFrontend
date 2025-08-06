import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  diseases = [
    { name: 'Diabetes', image: 'assets/diabetes.jpg', route: 'diabetes' },
    { name: 'Thyroid', image: 'assets/Thyroid.jpg', route: 'thyroid' },
    { name: 'Asthma', image: 'assets/Asthma.jpg', route: 'asthma' },
    { name: 'Skin Issues', image: 'assets/allergic.png', route: 'skin-issues' },
    { name: 'Hair Issues', image: 'assets/HairFall.jpg', route: 'hair-issues' },
    { name: 'PCOD', image: 'assets/gyno.jpg', route: 'pcod' },
    { name: 'Mental Health', image: 'assets/Stress.jpg', route: 'mental-health' },
    { name: 'Height Issues', image: 'assets/height.jpg', route: 'height-issues' }
  ];

}
