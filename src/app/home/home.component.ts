import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  // section category 
  popularCategories = [
    { title: 'Transportation job', posts: 223, icon: 'fa-solid fa-truck', tag: 'Popular', image: 'https://demo.egenslab.com/html/jobes/preview/assets/images/bg/category-31.png' },
    { title: 'Medical & Nurse', posts: 5000, icon: 'fa-solid fa-stethoscope', tag: 'Trending', image: 'https://demo.egenslab.com/html/jobes/preview/assets/images/bg/category-32.png' },
    { title: 'Marketing & Sales', posts: 345, icon: 'fa-solid fa-chart-line', tag: 'Popular', image: 'https://demo.egenslab.com/html/jobes/preview/assets/images/bg/category-33.png' },
    { title: 'Designing Jobs', posts: 223, icon: 'fa-solid fa-pen-nib', tag: 'Popular', image: 'https://demo.egenslab.com/html/jobes/preview/assets/images/bg/category-34.png' }
  ];
  categories = [
    // row 1
    { title: 'IT Software', jobs: 3204, icon: 'fa-solid fa-computer', image: 'https://jobslab-reactjs.netlify.app/assets/img/category/dataentry.jpg' },
    { title: 'Delivery Jobs', jobs: 2505, icon: 'fa-solid fa-truck', image: 'https://jobslab-reactjs.netlify.app/assets/img/category/delivery.jpg' },
    { title: 'Sales Market', jobs: 1505, icon: 'fa-solid fa-chart-line', image: 'https://jobslab-reactjs.netlify.app/assets/img/category/customercare.jpg' },
    { title: 'Call Center', jobs: 905, icon: 'fa-solid fa-headset', image: 'https://jobslab-reactjs.netlify.app/assets/img/category/receptionist.jpg' },
    { title: 'Tutor/Teacher', jobs: 2505, icon: 'fa-solid fa-chalkboard', image: 'https://jobslab-reactjs.netlify.app/assets/img/category/teacher.jpg' },
    { title: 'Theme Build', jobs: 2245, icon: 'fa-solid fa-user-doctor', image: 'https://jobslab-reactjs.netlify.app/assets/img/category/development.jpg' },
    { title: 'UI Designer', jobs: 5543, icon: 'fa-solid fa-chalkboard-user', image: 'https://jobslab-reactjs.netlify.app/assets/img/category/designer.jpg' },
    { title: 'Software Making', jobs: 454, icon: 'fa-solid fa-user-doctor', image: 'https://jobslab-reactjs.netlify.app/assets/img/category/software.jpg' },

  ];
  // featured list
  activeCategory: string = 'Marketing & Sales';
  categorie = ['Marketing & Sales', 'Development', 'Technology', 'Medical & Nurse'];
  jobs = [
    { title: 'WordPress Developer', category: 'Technology', company: 'Bistro Tech Ltd', deadline: '2 April, 2023', salary: '$60-$90 / Hr', exp: '3-3.5 Years', location: 'Dhaka, Bangladesh', type: 'Full Time', logo: 'https://demo.egenslab.com/html/jobes/preview/assets/images/bg/company-logo/company-01.png', image: 'https://demo.egenslab.com/html/jobes/preview/assets/images/bg/job-list-1.png' },
    { title: 'Assistant Manager', category: 'Development', company: 'Hangman Gold', deadline: '2 April, 2023', salary: '$60-$90 / Hr', exp: '3-3.5 Years', location: 'Dhaka, Bangladesh', type: 'Full Time', logo: 'https://demo.egenslab.com/html/jobes/preview/assets/images/bg/company-logo/company-02.png', image: 'https://demo.egenslab.com/html/jobes/preview/assets/images/bg/job-list-2.png' },
    { title: 'UI/UX Designer', category: 'Technology', company: 'Tech-Bath IT Ltd', deadline: '2 April, 2023', salary: '$60-$90 / Hr', exp: '3-3.5 Years', location: 'Dhaka, Bangladesh', type: 'Full Time', logo: 'https://demo.egenslab.com/html/jobes/preview/assets/images/bg/company-logo/company-03.png', image: 'https://demo.egenslab.com/html/jobes/preview/assets/images/bg/job-list-3.png' },
    { title: 'Junior Receptionist', category: 'Marketing & Sales', company: 'Gangster.Hide', deadline: '2 April, 2023', salary: '$60-$90 / Hr', exp: '3-3.5 Years', location: 'Dhaka, Bangladesh', type: 'Full Time', logo: 'https://demo.egenslab.com/html/jobes/preview/assets/images/bg/company-logo/company-04.png', image: 'https://demo.egenslab.com/html/jobes/preview/assets/images/bg/job-list-4.png' },
    { title: 'Senior Laboratoriest', category: 'Marketing & Sales', company: 'Laballo.Lab Ltd', deadline: '2 April, 2023', salary: '$60-$90 / Hr', exp: '3-3.5 Years', location: 'Dhaka, Bangladesh', type: 'Full Time', logo: 'https://demo.egenslab.com/html/jobes/preview/assets/images/bg/company-logo/company-05.png', image: 'https://demo.egenslab.com/html/jobes/preview/assets/images/bg/job-list-5.png' },
    { title: 'Medical Nurse', category: 'Medical & Nurse', company: 'Marko Company', deadline: '2 April, 2023', salary: '$60-$90 / Hr', exp: '3-3.5 Years', location: 'Dhaka, Bangladesh', type: 'Full Time', logo: 'https://demo.egenslab.com/html/jobes/preview/assets/images/bg/company-logo/company-05.png', image: 'https://demo.egenslab.com/html/jobes/preview/assets/images/bg/job-list-6.png  ' },
    {
      title: 'Sales & Marketing Executive',
      category: 'Marketing & Sales',
      company: 'GrowthX Solutions',
      deadline: '15 May, 2023',
      salary: '$40-$70 / Hr',
      exp: '2-4 Years',
      location: 'Delhi, India',
      type: 'Full Time',
      logo: 'https://demo.egenslab.com/html/jobes/preview/assets/images/bg/company-logo/company-03.png',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn-1EKDrKTDLXhGURlx_4amdqFjkbXhJmmTg&s'
    }
  ]
  selectCategory(category: string) {
    this.activeCategory = category;
    console.log('Selected:', this.activeCategory);
  }
  features = [
    { title: 'Highly Secured', desc: 'Firstly, your account to be secured...', icon: 'fa-solid fa-shield-halved' },
    { title: 'Authentic Source', desc: 'Secondly, Every job post to be secured...', icon: 'fa-solid fa-user-check' },
    { title: 'Cost Effective', desc: 'Thirdly, Every job post to be secured...', icon: 'fa-solid fa-hand-holding-dollar' }
  ];
}
