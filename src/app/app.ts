import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private startTime = performance.now();
  protected readonly title = signal('angular-iframe-demo');

  constructor(private sanitizer: DomSanitizer) {
    console.log('Constructor at', performance.now() - this.startTime, 'ms');
  }

  ngOnInit() {
    console.log('ngOnInit at', performance.now() - this.startTime, 'ms');
    // this.onIframeLoad();
    // console.log('ngOnInit at', performance.now() - this.startTime, 'ms');
  }

  ngAfterViewInit() {
    console.log('ngAfterViewInit at', performance.now() - this.startTime, 'ms');
  }

  onIframeLoad() {
    const elapsed = performance.now() - this.startTime;
    console.log('Iframe finished loading at', elapsed, 'ms');
  }
}

//   navigator.sendBeacon is designed for this exact case: 
// sending a final message to the server when the page is closing.
// It’s more reliable than a normal HTTP call because it doesn’t get 
// canceled when the tab shuts down.

//   ngOnInit() {
//   window.addEventListener('beforeunload', () => {
//     navigator.sendBeacon('/api/cleanup', JSON.stringify({ userId: 123 }));
//   });
// }


// .NET SIGNALR
// public class MyHub : Hub
// {
//     public override async Task OnDisconnectedAsync(Exception? ex)
//     {
// /         // Do cleanup here
//         await CleanupResources(Context.ConnectionId);
//         await base.OnDisconnectedAsync(ex);
//     }
// }

// ANGULAR 21
// import { Component, OnDestroy, OnInit } from '@angular/core';
// import * as signalR from '@microsoft/signalr';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   template: `<router-outlet></router-outlet>`
// })
// export class AppComponent implements OnInit, OnDestroy {
//   private connection!: signalR.HubConnection;

//   ngOnInit() {
//     this.connection = new signalR.HubConnectionBuilder()
//       .withUrl('https://localhost:5001/myHub')
//       .withAutomaticReconnect()
//       .build();

//     this.connection.start()
//       .then(() => console.log('SignalR connected'))
//       .catch(err => console.error(err));

//     // Fallback: browser unload
//     window.addEventListener('beforeunload', () => {
//       navigator.sendBeacon('/api/cleanup', JSON.stringify({ userId: 123 }));
//     });
//   }

//   ngOnDestroy() {
//     // Explicitly stop SignalR connection
//     this.connection.stop().then(() => {
//       console.log('SignalR disconnected');
//     });
//   }
// }


// .NET - BACKGROUND SERVICES - HANGFIRE
// ANGULAR 21
