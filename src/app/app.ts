import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { About } from './sections/about/about';
import { Experience } from './sections/experience/experience';
import { Hero } from './sections/hero/hero';
import { Projects } from './sections/projects/projects';
import { Skills } from './sections/skills/skills';
import { Navbar } from './layout/navbar/navbar';
import { Contact } from './sections/contact/contact';

@Component({
    imports: [Navbar, Hero, About, Projects, Skills, Experience, Contact],
    selector: 'app-root',
    styleUrl: './app.css',
    templateUrl: './app.html',
})
export class App {}
