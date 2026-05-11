import { Component, OnInit } from '@angular/core';
import { FireService } from '../../services/firebase.service';
import { AnalyticsService } from '../../services/analytics.service';
import { CodingTrack } from '../../models/problem.interface';

@Component({
  selector: 'app-coding-tracks',
  templateUrl: './coding-tracks.component.html',
  styleUrls: ['./coding-tracks.component.css']
})
export class CodingTracksComponent implements OnInit {
  codeTracks: CodingTrack[];

  constructor(private fire: FireService, private analytics: AnalyticsService) { }

  ngOnInit() {
    this.fire.getCodingTracks().then(tracks => this.codeTracks = tracks);
    this.analytics.track('Coding Tracks Viewed');
  }
}
