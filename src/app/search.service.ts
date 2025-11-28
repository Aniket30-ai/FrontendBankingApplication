import { Injectable } from '@angular/core';
   import { HttpClient } from '@angular/common/http';
   import { Observable } from 'rxjs';

   @Injectable({
       providedIn: 'root'
   })
   export class SearchService {
       private apiUrl = 'http://localhost:3000'; // Your Express server URL

       constructor(private http: HttpClient) { }

       search(query: string): Observable<any> {
           return this.http.get<any>(`${this.apiUrl}/search?query=${query}`);
       }



  //       app.get('/search', async (req, res) => {
  //      const { query } = req.query;
  //      const { body } = await client.search({
  //          index: 'your_index_name', // Replace with your index name
  //          body: {
  //              query: {
  //                  match: { title: query } // Adjust based on your data structure
  //              }
  //          }
  //      });
  //      res.json(body);
  //  });
   }