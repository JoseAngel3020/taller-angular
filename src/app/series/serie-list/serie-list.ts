import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Serie, SerieService } from '../serie';

@Component({
  selector: 'app-serie-list',
  imports: [CommonModule],
  templateUrl: './serie-list.html',
  styleUrl: './serie-list.css',
})
export class SerieList implements OnInit {
  series: Serie[] = [];

  constructor(private serieService: SerieService) {}

  ngOnInit() {
    this.serieService.getSeries().subscribe((data) => {
      this.series = data;
    });
  }
}
