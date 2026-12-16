import { Component } from '@angular/core';
import { PROFILE } from '../../data/profile';

@Component({
    imports: [],
    selector: 'about',
    styleUrl: './about.css',
    templateUrl: './about.html',
})
export class About {
    protected readonly profile = PROFILE;
}
