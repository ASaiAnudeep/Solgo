import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FireService } from '../../../services/firebase.service';
import { AnalyticsService } from '../../../services/analytics.service';
import { CodingTrack, Problem, CodingChallenge } from '../../../models/problem.interface';

@Component({
  selector: 'app-challenges',
  templateUrl: './challenges.component.html',
  styleUrls: ['./challenges.component.css']
})
export class ChallengesComponent implements OnInit {
  currentTrack: CodingTrack;
  currentChallenge: CodingChallenge;
  trackChallenges: CodingChallenge[] = new Array();
  currentProblems: Problem[] = new Array();

  constructor(private ar: ActivatedRoute, private fire: FireService, private analytics: AnalyticsService) {}

  ngOnInit() {
    this.ar.params.subscribe(res => {
      this.fire.getCodingTrack(res['id']).then(track => {
        this.currentTrack = track;
        this.analytics.track('Track Selected', {
          track_id: this.currentTrack.id,
          track_title: this.currentTrack.title
        });
        this.currentTrack.challenges.split(';').forEach(challenge => {
          this.fire.getCodingChallenge(challenge).then(challenge => {
            this.trackChallenges.push(challenge);
            if (this.trackChallenges.length === 1) {
              this.showChallengeProblems(0);
            }
          });
        });
      });
    });
  }

  showChallengeProblems(i: number): void {
    this.analytics.track('Challenge Selected', {
      challenge_id: this.trackChallenges[i].id,
      challenge_title: this.trackChallenges[i].title,
      track_id: this.currentTrack ? this.currentTrack.id : undefined,
      challenge_index: i
    });
    if (this.trackChallenges[i].problems === undefined) {
      console.log('if');
      this.fire.getProblems((this.trackChallenges[i].problemNumbers + '').split(';')).then(
        problems => {
          this.trackChallenges[i].problems = problems;
          this.currentProblems = problems;
        }
      );
    } else {
      console.log('else');
      this.currentProblems = this.trackChallenges[i].problems;
    }
    this.currentChallenge = this.trackChallenges[i];
  }
}
