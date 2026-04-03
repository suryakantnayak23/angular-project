import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  user = {
    name: '',
    email: '',
  };

  users: any[] = [];

  // 👉 like GET API
  ngOnInit() {
    this.getData();
  }

  // 👉 like POST API
  saveData() {
    const existing = JSON.parse(localStorage.getItem('users') || '[]');

    existing.push(this.user);

    localStorage.setItem('users', JSON.stringify(existing));

    this.user = { name: '', email: '' };

    this.getData();
  }
  deleteUser(index: number) {
    const existing = JSON.parse(localStorage.getItem('users') || '[]');

    existing.splice(index, 1); // remove item

    localStorage.setItem('users', JSON.stringify(existing));

    this.getData(); // refresh UI
  }

  // 👉 GET API
  getData() {
    this.users = JSON.parse(localStorage.getItem('users') || '[]');
  }
}
