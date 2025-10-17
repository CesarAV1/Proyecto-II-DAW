import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { Alert, AlertService } from '../../../core/services/alert.service';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.css']
})
export class AlertComponent implements OnInit, OnDestroy {

  alert: Alert | null = null;
  isFadingOut = false;

  private alertSubscription!: Subscription;
  private timer: any;

  constructor(private alertService: AlertService) { }

  ngOnInit(): void {
    this.alertSubscription = this.alertService.alert$.subscribe(alert => {
      clearTimeout(this.timer);
      
      if (alert) {
        this.alert = alert;
        this.isFadingOut = false; 
        this.timer = setTimeout(() => this.close(), 5000);
      } else {
        this.alert = null;
      }
    });
  }

  ngOnDestroy(): void {
    this.alertSubscription.unsubscribe();
    clearTimeout(this.timer);
  }

  close(): void {
    if (!this.alert) return;

    this.isFadingOut = true;
    clearTimeout(this.timer); 

    setTimeout(() => {
      this.alertService.clear();
      this.isFadingOut = false;
    }, 400);
  }
}