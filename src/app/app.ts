import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  // April 26, 2027
  targetTime = new Date(2027, 3, 24, 0, 0, 0).getTime();

  now = signal(Date.now());

  constructor() {
    setInterval(() => this.now.set(Date.now()), 1000);
  }

  timeLeft = computed(() => Math.max(this.targetTime - this.now(), 0));

  days = computed(() => Math.floor(this.timeLeft() / (1000 * 60 * 60 * 24)));

  hours = computed(() => Math.floor((this.timeLeft() / (1000 * 60 * 60)) % 24));

  minutes = computed(() => Math.floor((this.timeLeft() / (1000 * 60)) % 60));

  seconds = computed(() => Math.floor((this.timeLeft() / 1000) % 60));

  calcOffset(value: number, max: number) {
    const circumference = 377; // 2πr (r=60)
    return circumference - (value / max) * circumference;
  }
}
