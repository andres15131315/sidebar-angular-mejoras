import { Component, EventEmitter, Input, Output, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [NgFor],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Sidebar {
  @Input() active = false;
  @Output() close = new EventEmitter<void>();

  activeItem: string = 'Home';

  menuItems = [
    { text: 'Home', icon: 'home-outline', bg: '#f44336' },
    { text: 'Profile', icon: 'person-circle-outline', bg: '#ffa117' },
    { text: 'Inbox', icon: 'chatbubble-outline', bg: '#0fc70f' },
    { text: 'Analytics', icon: 'bar-chart-outline', bg: '#2186f3' },
    { text: 'Order', icon: 'cart-outline', bg: '#b145e9' },
    { text: 'Settings', icon: 'settings-outline', bg: '#e91e63' }
  ];

  setActive(item: string) {
    this.activeItem = item;
  }

  closeSidebar() {
    this.close.emit();
  }
}
