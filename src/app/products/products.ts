import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Card } from "../card/card";
import { ApiService } from '../api-service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [Card, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  data: any[] = [];
  filteredData: any[] = [];
  searchTerm: string = '';

  constructor(private apiservice: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.apiservice.getRecipes().subscribe((res: any) => {
      this.data = res.recipes;
      this.filteredData = this.data;
      this.cdr.detectChanges();
    });
  }

  onSearch() {
    const term = this.searchTerm.toLowerCase().trim();
    this.filteredData = term
      ? this.data.filter(r => r.name.toLowerCase().includes(term))
      : this.data;
  }
}
