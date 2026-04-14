import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-company-dashboard',
  imports: [CommonModule],
  templateUrl: './company-dashboard.component.html',
  styleUrl: './company-dashboard.component.css'
})
export class CompanyDashboardComponent {
  stats = [
    { title: 'Total Applied', count: '30+', icon: 'fa-solid fa-briefcase', bgColor: '#00a6a6' },
    { title: 'Live Jobs', count: '80+', icon: 'fa-solid fa-magnifying-glass', bgColor: '#4285f4' },
    { title: 'Pending Job', count: '120+', icon: 'fa-solid fa-hourglass-half', bgColor: '#f4b400' },
    { title: 'Closed Jobs', count: '900+', icon: 'fa-solid fa-circle-xmark', bgColor: '#db4437' },
    { title: 'Total View', count: '2500+', icon: 'fa-solid fa-eye', bgColor: '#00a6a6' },
    { title: 'Our Followers', count: '250+', icon: 'fa-solid fa-users', bgColor: '#4285f4' },
    { title: 'Highlighted Jobs', count: '150+', icon: 'fa-solid fa-star', bgColor: '#f4b400' },
    { title: 'Our Followers', count: '500+', icon: 'fa-solid fa-puzzle-piece', bgColor: '#db4437' }
  ];

}