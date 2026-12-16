import { Component } from '@angular/core';
import { PROFILE } from '../../data/profile';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
    imports: [HlmButtonImports],
    selector: 'contact',
    styleUrl: './contact.css',
    templateUrl: './contact.html',
})
export class Contact {
    protected readonly profile = PROFILE;
}
