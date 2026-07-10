import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';


@Component({
 selector:'app-iframe-demo',
 standalone:true,
 templateUrl:'./iframe-demo.html'
})


export class IframeDemoComponent {


iframeUrl:SafeResourceUrl;


constructor(
private sanitizer:DomSanitizer
)
{

this.iframeUrl =
this.sanitizer.bypassSecurityTrustResourceUrl(
'https://www.microsoft.com'
);

}


}