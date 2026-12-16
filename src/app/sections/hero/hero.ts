import { Component } from '@angular/core';
import { PROFILE } from '../../data/profile';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
    imports: [HlmButtonImports],
    selector: 'hero',
    styleUrl: './hero.css',
    templateUrl: './hero.html',
})
export class Hero {
    protected readonly profile = PROFILE;
}
