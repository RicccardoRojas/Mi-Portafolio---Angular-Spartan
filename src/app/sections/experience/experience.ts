import { Component } from '@angular/core';
import { EXPERIENCE } from '../../data/experience';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';

@Component({
    imports: [HlmBadgeImports],
    selector: 'experience',
    styleUrl: './experience.css',
    templateUrl: './experience.html',
})
export class Experience {
    protected readonly items = EXPERIENCE;
}
