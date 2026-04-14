import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-user-dashbaord',
  imports: [CommonModule, RouterLink],
  templateUrl: './user-dashbaord.component.html',
  styleUrl: './user-dashbaord.component.css'
})
export class UserDashbaordComponent {
  stats = [
    { title: 'Total Applied', count: '250+' },
    { title: 'Saved Jobs', count: '150+' },
    { title: 'Message', count: '120+' },
    { title: 'Review CV', count: '500+' }
  ];

  appliedJobs = [
    { title: 'Senior UI/UX Designer', location: 'New York', salary: '$60-$90', date: '03/07/2022', company: 'Tech.Bath', status: 'Viewed', statusClass: 'bg-primary' },
    { title: 'React JS Developer', location: 'Dhaka', salary: '$80-$100', date: '07/07/2022', company: 'Gangster Group', status: 'Interview', statusClass: 'bg-warning' }
  ];
}
