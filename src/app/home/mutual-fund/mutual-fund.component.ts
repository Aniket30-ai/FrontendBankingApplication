import { TitleCasePipe } from '@angular/common';
import { Component, NgModule, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { IgxCarouselComponent, IgxSelectComponent, IgxSelectItemComponent, IgxSlideComponent, IgxCardComponent, IgxCardHeaderComponent, IgxCardHeaderTitleDirective, IgxCardContentDirective, IgxCardMediaDirective, IgxCardActionsComponent, IgxButtonDirective, IgxPrefixDirective, IgxSwitchComponent } from 'igniteui-angular';
import { MatCardModule } from '@angular/material/card';
import { BrowserModule } from '@angular/platform-browser';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-mutual-fund',
  standalone: true,
  imports: [MatCardModule,BrowserModule,MatIconModule ,IgxSelectComponent, IgxSwitchComponent, FormsModule, IgxSelectItemComponent, IgxCarouselComponent, IgxSlideComponent, IgxCardComponent, IgxCardHeaderComponent, IgxCardHeaderTitleDirective, IgxCardContentDirective, IgxCardMediaDirective, IgxCardActionsComponent, IgxButtonDirective, IgxPrefixDirective, TitleCasePipe],
  templateUrl: './mutual-fund.component.html',
  styleUrl: './mutual-fund.component.css'
})
export class MutualFundComponent implements OnInit{

//  @ViewChild('carousel', { static: true })
//   public carousel!: IgxCarouselComponent;

//    public animations = ['slide', 'fade', 'none'];
//   public slides: any[] = [
//     {
//         description: '30+ Material-based Angular components to code speedy web apps faster.',
//         heading: 'Ignite UI for Angular',
//         image: 'Images/home6.png',
//         link: 'Images/home6.png'
//       },
//       {
//         description: 'A complete JavaScript UI library empowering you to build data-rich responsive web apps.',
//         heading: 'Ignite UI for Javascript',
//         image: 'Images/home5.png',
//         link: 'Images/home5.png'
//       },
//       {
//         description: 'Build full-featured business apps with the most versatile set of ASP.NET AJAX UI controls',
//         heading: 'Ultimate UI for ASP.NET',
//         image: 'Images/home7.png',
//         link: 'Images/home7.png'
//       }
//   ];





amount!: number;
  receiverName!: string;
  receiverUpiId!: string;
  transactionId!: string;
  transactionDate = new Date();

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    // Assuming data is passed via route params or query params
    this.amount = Number(this.route.snapshot.queryParamMap.get('amount')) || 0;
    this.receiverName = this.route.snapshot.queryParamMap.get('receiverName') || 'Receiver';
    this.receiverUpiId = this.route.snapshot.queryParamMap.get('receiverUpiId') || 'upi@icici';
    this.transactionId = this.route.snapshot.queryParamMap.get('transactionId') || this.generateTxnId();
    this.transactionDate = new Date();
  }





  generateTxnId() {
    return 'TXN' + Math.floor(Math.random() * 1000000000);
  }
}
