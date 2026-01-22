import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { HttpclientService } from './httpclient'; 
import { User } from './user.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  httpusers: User[] = [];

  constructor(private httpService: HttpclientService) {
    console.log('App Constructed!'); 
  }

  ngOnInit(): void {
    console.log('ngOnInit Started!'); 
    
    this.httpService.getUsersRemotely().subscribe({
      next: (data) => {
        console.log('Data Received:', data); 
        this.httpusers = data;
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      }
    });
  }
}