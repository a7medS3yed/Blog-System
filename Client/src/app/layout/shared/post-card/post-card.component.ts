import { Component, Input } from '@angular/core';
import { Ipost, Item } from '../../../core/interfaces/ipost';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-post-card',
  imports: [CommonModule,RouterModule],
  templateUrl: './post-card.component.html',
  styleUrl: './post-card.component.css'
})
export class PostCardComponent {

  @Input() post: any;

}
