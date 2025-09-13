import {Injectable} from '@angular/core';
import {DayPilot} from '@daypilot/daypilot-lite-angular';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable()
export class DataService {

  events: any[] = [
    {
      id: '1',
      resource: 'R4',
      start: '2026-09-03',
      end: '2026-09-09',
      text: 'Event 1'
    }
  ];

  constructor(private http: HttpClient){
  }

  getEvents(from: DayPilot.Date, to: DayPilot.Date): Observable<any[]> {

    // simulating an HTTP request
    return new Observable(observer => {
      setTimeout(() => {
        observer.next(this.events);
      }, 200);
    });

    // return this.http.get("/api/events?from=" + from.toString() + "&to=" + to.toString());
  }

}
