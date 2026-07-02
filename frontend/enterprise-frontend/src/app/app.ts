import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from './services/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

  response = signal<any>(null);

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    console.log('App component loaded');

    this.api.getHealth().subscribe({
      next: (data) => {
        console.log('API Success', data);
        this.response.set(data);
      },
      error: (err) => {
        console.error('API Error', err);
      }
    });
  }

}