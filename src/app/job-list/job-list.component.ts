import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-job-list',
  imports: [CommonModule,RouterLink],
  templateUrl: './job-list.component.html',
  styleUrl: './job-list.component.css'
})
export class JobListComponent {
  jobs = [
    { title: 'Web Development', company: 'Google', tag1: 'Technology', tag2: 'WordPress', loc: 'Mountain', salary: '$5000', type: 'Freelance', logo: 'https://jobslab-reactjs.netlify.app/assets/img/job/google.png' },
    { title: 'IOS Developer', company: 'Apple', tag1: 'Technology', tag2: 'WordPress', loc: 'Cupertino', salary: '$7000', type: 'Full Time', logo: 'https://jobslab-reactjs.netlify.app/assets/img/job/apple.png' },
    { title: 'Finance Manager', company: 'Starbucks', tag1: 'Technology', tag2: 'WordPress', loc: 'Cupertino', salary: '$7000', type: 'Full Time', logo: 'https://jobslab-reactjs.netlify.app/assets/img/job/starbuck.png' },

    { title: 'Digital Marketing', company: 'Meta', tag1: 'Technology', tag2: 'WordPress', loc: 'Cupertino', salary: '$7000', type: 'Full Time', logo: 'https://jobslab-reactjs.netlify.app/assets/img/job/meta.png' },
    { title: 'Account Manager', company: 'Apple', tag1: 'Technology', tag2: 'WordPress', loc: 'Cupertino', salary: '$7000', type: 'Full Time', logo: 'https://jobslab-reactjs.netlify.app/assets/img/job/volkswagen.png' },
    { title: 'Account Manager', company: 'Nike', tag1: 'Technology', tag2: 'WordPress', loc: 'Cupertino', salary: '$7000', type: 'Full Time', logo: 'https://jobslab-reactjs.netlify.app/assets/img/job/nike.png' },
    { title: 'Software Engineer', company: 'Microsoft', tag1: 'Technology', tag2: 'WordPress', loc: 'Cupertino', salary: '$7000', type: 'Full Time', logo: 'https://jobslab-reactjs.netlify.app/assets/img/job/microsoft.png' },
    { title: 'Product Manager', company: 'Amazon', tag1: 'Technology', tag2: 'WordPress', loc: 'Cupertino', salary: '$7000', type: 'Full Time', logo: 'https://jobslab-reactjs.netlify.app/assets/img/job/amazon.png' },

  ];
  jobTypes = ['Freelance', 'Full Time', 'Part Time', 'Internship'];
  tags = ['Development', 'UI/UX', 'Devops', 'Design', 'HTML', 'C++'];
}
