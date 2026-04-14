import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonList,
  IonItem,
  IonInput,
  IonButton,
  IonToast,
} from '@ionic/angular/standalone';
import { SleepService } from '../services/sleep.service';
import { OvernightSleepData } from '../data/overnight-sleep-data';
import { StanfordSleepinessData } from '../data/stanford-sleepiness-data';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonList,
    IonItem,
    IonInput,
    IonButton,
    IonToast,
  ],
})
export class HomePage {
  activeSegment = 'log-overnight';
  viewSegment = 'overnight';

  bedTimeLocal = '';
  wakeTimeLocal = '';
  sleepinessScale: number | null = null;
  sleepinessTimeLocal = '';

  toastMessage = '';
  toastOpen = false;
  toastColor: 'success' | 'danger' = 'success';

  constructor(public sleepService: SleepService) {
    this.initDefaultTimes();
  }

  private initDefaultTimes() {
    const now = new Date();
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    yesterday.setHours(23, 0, 0, 0);
    const today = new Date(now);
    today.setHours(7, 0, 0, 0);
    this.bedTimeLocal = this.toDatetimeLocal(yesterday);
    this.wakeTimeLocal = this.toDatetimeLocal(today);
    this.sleepinessTimeLocal = this.toDatetimeLocal(now);
  }

  private toDatetimeLocal(d: Date): string {
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  get minBedLocal(): string {
    const d = new Date();
    d.setDate(d.getDate() - 7);
    return this.toDatetimeLocal(d);
  }

  get maxBedLocal(): string {
    const d = new Date();
    d.setHours(23, 59, 59, 999);
    return this.toDatetimeLocal(d);
  }

  get minWakeLocal(): string {
    const d = new Date();
    d.setDate(d.getDate() - 7);
    return this.toDatetimeLocal(d);
  }

  get maxWakeLocal(): string {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    d.setHours(23, 59, 59, 999);
    return this.toDatetimeLocal(d);
  }

  onSegmentChange(_ev: Event) {}

  private showToast(message: string, color: 'success' | 'danger' = 'success') {
    this.toastMessage = message;
    this.toastColor = color;
    this.toastOpen = true;
  }

  logOvernightSleep() {
    if (!this.bedTimeLocal || !this.wakeTimeLocal) {
      this.showToast('Please enter both bed time and wake time.', 'danger');
      return;
    }
    const sleepStart = new Date(this.bedTimeLocal);
    const sleepEnd = new Date(this.wakeTimeLocal);
    if (sleepEnd <= sleepStart) {
      this.showToast('Wake time must be after bed time.', 'danger');
      return;
    }
    this.sleepService.logOvernightData(new OvernightSleepData(sleepStart, sleepEnd));
    this.initDefaultTimes();
    this.showToast('Sleep logged successfully!');
    this.activeSegment = 'view';
    this.viewSegment = 'overnight';
  }

  logSleepiness() {
    if (this.sleepinessScale == null) return;
    const loggedAt = this.sleepinessTimeLocal ? new Date(this.sleepinessTimeLocal) : new Date();
    this.sleepService.logSleepinessData(new StanfordSleepinessData(this.sleepinessScale, loggedAt));
    this.sleepinessScale = null;
    this.sleepinessTimeLocal = this.toDatetimeLocal(new Date());
    this.showToast('Sleepiness logged successfully!');
    this.activeSegment = 'view';
    this.viewSegment = 'sleepiness';
  }

  get allOvernightData() {
    return [...SleepService.AllOvernightData].sort(
      (a, b) => b.getSleepStart().getTime() - a.getSleepStart().getTime()
    );
  }

  get allSleepinessData() {
    return [...SleepService.AllSleepinessData].sort(
      (a, b) => b.loggedAt.getTime() - a.loggedAt.getTime()
    );
  }

  getScaleDescription(value: number): string {
    return StanfordSleepinessData.ScaleValues[value] ?? '';
  }

  formatTime(d: Date): string {
    return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  }

  formatDateTime(d: Date): string {
    return d.toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  }
}
