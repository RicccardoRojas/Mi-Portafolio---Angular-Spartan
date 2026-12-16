import { Component, inject, signal } from '@angular/core';
import { ThemeService } from '../../core/theme.service';
import { PROFILE } from '../../data/profile';

@Component({
    imports: [],
    selector: 'navbar',
    styleUrl: './navbar.css',
    templateUrl: './navbar.html',
})
export class Navbar {
    protected readonly theme = inject(ThemeService);
    protected readonly menuOpen = signal(false);

    //Data
    protected readonly profile = PROFILE;

    protected readonly links = [
        { label: 'Sobre mí', href: '#sobre-mi' },
        { label: 'Proyectos', href: '#proyectos' },
        { label: 'Habilidades', href: '#habilidades' },
        { label: 'Experiencia', href: '#experiencia' },
        { label: 'Contacto', href: '#contacto' },
    ];
}
