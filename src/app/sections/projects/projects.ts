import { Component } from '@angular/core';
import { PROJECTS } from '../../data/projects';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';

@Component({
    imports: [HlmBadgeImports, HlmButtonImports, HlmCardImports],
    selector: 'projects',
    styleUrl: './projects.css',
    templateUrl: './projects.html',
})
export class Projects {
    protected readonly projects = PROJECTS;
}
