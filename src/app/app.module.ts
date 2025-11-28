import { NgModule } from "@angular/core";
import { AppComponent } from "./app.component";
import { BrowserModule } from "@angular/platform-browser";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { HTTP_INTERCEPTORS, HttpClient, HttpClientModule } from "@angular/common/http";

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatInputModule } from '@angular/material/input';

import { MatIconModule } from '@angular/material/icon';
@NgModule({
	declarations: [

		// your components here
	],
	imports: [FormsModule,
		ReactiveFormsModule, BrowserAnimationsModule],
	providers: [

	],
	bootstrap: [AppComponent]
})
export class AppModule {
}
