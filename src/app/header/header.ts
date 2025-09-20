import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {
  @Output() toggle = new EventEmitter<void>();
  active = false;

  toggleMenu() {
    this.active = !this.active;
    this.toggle.emit(); // comunica al padre
  }
}
