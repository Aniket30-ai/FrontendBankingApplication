import { Component, ViewChild } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";

// import {
//   ApexNonAxisChartSeries,
//   ApexPlotOptions,
//   ApexChart,
//   ApexFill,
//   ChartComponent,
//   NgApexchartsModule
// } from "ng-apexcharts";

// export type ChartOptions = {
//   series: ApexNonAxisChartSeries;
//   chart: ApexChart;
//   labels: string[];
//   plotOptions: ApexPlotOptions;
//   fill: ApexFill;
// };
@Component({
  selector: 'app-check-function',
  standalone: true,
  imports: [BrowserModule],
  templateUrl: './check-function.component.html',
  styleUrl: './check-function.component.css'
})
export class CheckFunctionComponent {


  // @ViewChild("chart") chart: ChartComponent | undefined;
  // public chartOptions: Partial<ChartOptions>;

}