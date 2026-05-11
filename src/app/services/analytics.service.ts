import { Injectable } from '@angular/core';

declare var rudderanalytics: any;

@Injectable()
export class AnalyticsService {

  page(name?: string, properties?: object): void {
    try {
      rudderanalytics.page(name, properties);
    } catch (e) {}
  }

  track(event: string, properties?: object): void {
    try {
      rudderanalytics.track(event, properties);
    } catch (e) {}
  }
}
