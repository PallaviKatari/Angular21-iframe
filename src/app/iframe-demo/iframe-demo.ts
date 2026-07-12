import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-iframe-demo',
  standalone: true,
  templateUrl: './iframe-demo.html'
})
export class IframeDemoComponent {
  iframeUrl: SafeResourceUrl;
  private startTime = performance.now();

  constructor(private sanitizer: DomSanitizer) {
    this.iframeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      'https://www.microsoft.com'
    );
    console.log('Constructor at', performance.now() - this.startTime, 'ms');
  }

  ngOnInit() {
    console.log('ngOnInit at', performance.now() - this.startTime, 'ms');
  }

  ngAfterViewInit() {
    console.log('ngAfterViewInit at', performance.now() - this.startTime, 'ms');
  }

  ngOnDestroy() {
    console.log('ngOnDestroy at', performance.now() - this.startTime, 'ms');
  }

  onIframeLoad() {
    const elapsed = performance.now() - this.startTime;
    console.log('Iframe finished loading at', elapsed, 'ms');
  }
}
