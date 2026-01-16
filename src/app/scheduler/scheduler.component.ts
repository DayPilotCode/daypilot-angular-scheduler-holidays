import {Component, ViewChild, AfterViewInit, signal} from '@angular/core';
import {DayPilot, DayPilotModule, DayPilotSchedulerComponent} from '@daypilot/daypilot-lite-angular';
import {DataService} from './data.service';

@Component({
  selector: 'scheduler-component',
  standalone: true,
  imports: [DayPilotModule],
  providers: [DataService],
  template: `<daypilot-scheduler [config]="config" [events]="events" #scheduler></daypilot-scheduler>`,
  styles: [``]
})
export class SchedulerComponent implements AfterViewInit {

  @ViewChild('scheduler')
  scheduler!: DayPilotSchedulerComponent;

  events = signal<DayPilot.EventData[]>([]);

  globalHolidays: any[] = [
    {start: '2026-09-15', end: '2026-09-15', backColor: '#fff2cc', headerColor: '#f1c232'}
  ];

  config = signal<DayPilot.SchedulerConfig>({
    timeHeaders: [{groupBy: 'Month'}, {groupBy: 'Day', format: 'd'}],
    scale: 'Day',
    days: 30,
    startDate: '2026-09-01',
    timeRangeSelectedHandling: 'Disabled',
    rowHeaderWidth: 100,
    durationBarVisible: false,
    eventBorderRadius: 5,
    resources: [
      {
        name: 'Resource 1', id: 'R1', holidays: [
          {start: '2026-09-05', end: '2026-09-10', backColor: '#f4cccc'}
        ]
      },
      {
        name: 'Resource 2', id: 'R2', holidays: [
          {start: '2026-09-04', end: '2026-09-06', backColor: '#d9ead3'}
        ]
      },
      {name: 'Resource 3', id: 'R3'},
      {name: 'Resource 4', id: 'R4'},
      {name: 'Resource 5', id: 'R5'},
      {name: 'Resource 6', id: 'R6'},
      {name: 'Resource 7', id: 'R7'},
      {name: 'Resource 8', id: 'R8'},
      {name: 'Resource 9', id: 'R9'},
      {name: 'Resource 10', id: 'R10'},
    ],
    onBeforeCellRender: args => {
      const dp = this.scheduler.control;
      const component = this;

      (function applyResourceHolidays() {
        const row = dp.rows.find(args.cell.resource);
        const holidays = row.data.holidays;
        if (!holidays) {
          return;
        }
        const item = holidays.find((range: any) => {
          const start = new DayPilot.Date(range.start);
          const end = new DayPilot.Date(range.end).addDays(1);
          return DayPilot.Util.overlaps(start, end, args.cell.start, args.cell.end);
        });

        if (item) {
          args.cell.properties.backColor = item.backColor;
        }
      })();

      (function applyGlobalHolidays() {
        const item = component.globalHolidays.find((range) => {
          const start = new DayPilot.Date(range.start);
          const end = new DayPilot.Date(range.end).addDays(1);
          return DayPilot.Util.overlaps(start, end, args.cell.start, args.cell.end);
        });

        if (item) {
          args.cell.properties.backColor = item.backColor;
        }
      })();
    },
    onBeforeTimeHeaderRender: args => {
      const component = this;

      if (args.header.level === 1) {
        const item = component.globalHolidays.find((range) => {
          const start = new DayPilot.Date(range.start);
          const end = new DayPilot.Date(range.end).addDays(1);
          return DayPilot.Util.overlaps(start, end, args.header.start, args.header.end);
        });

        if (item) {
          args.header.areas = [
            {left: 0, right: 0, bottom: 0, height: 5, backColor: item.headerColor}
          ];
        }
      }
    },
    onBeforeEventRender: args => {
      args.data.backColor = "#3d85c6aa";
      args.data.fontColor = "white";
      args.data.borderColor = "darker";
    }

  });

  constructor(private ds: DataService) {
  }

  ngAfterViewInit(): void {

    const from = this.scheduler.control.visibleStart();
    const to = this.scheduler.control.visibleEnd();
    this.ds.getEvents(from, to).subscribe(result => {
      this.events.set(result);
    });
  }

}

