import { Component } from '@angular/core';
import { SKILLS } from '../../data/skillls';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { HlmCardImports } from '@spartan-ng/helm/card';

@Component({
    imports: [HlmBadgeImports, HlmCardImports],
    selector: 'skills',
    styleUrl: './skills.css',
    templateUrl: './skills.html',
})
export class Skills {
    protected readonly groups = SKILLS;
}
