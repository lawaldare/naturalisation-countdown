import { CommonModule } from '@angular/common';
import { Component, OnDestroy, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnDestroy {
  // April 26, 2027
  targetTime = new Date(2027, 3, 26, 0, 0, 0).getTime();

  now = signal(Date.now());
  private intervalId: ReturnType<typeof setInterval>;

  constructor() {
    this.intervalId = setInterval(() => this.now.set(Date.now()), 1000);
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  timeLeft = computed(() => Math.max(this.targetTime - this.now(), 0));

  days = computed(() => Math.floor(this.timeLeft() / (1000 * 60 * 60 * 24)));

  hours = computed(() => Math.floor((this.timeLeft() / (1000 * 60 * 60)) % 24));

  minutes = computed(() => Math.floor((this.timeLeft() / (1000 * 60)) % 60));

  seconds = computed(() => Math.floor((this.timeLeft() / 1000) % 60));
}
