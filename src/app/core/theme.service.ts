import { isPlatformBrowser } from '@angular/common';
import { DOCUMENT, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
    //Injectable
    private readonly document = inject(DOCUMENT);
    private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

    //Theme Mode
    readonly mode = signal<ThemeMode>(this.initialMode());

    constructor() {
        this.apply(this.mode());
    }

    toggle(): void {
        const next: ThemeMode = this.mode() === 'dark' ? 'light' : 'dark';
        this.mode.set(next);
        this.apply(next);
        try {
            localStorage.setItem('theme', next);
        } catch {
            // No storage available: the theme only lasts for the current session.
        }
    }

    private initialMode(): ThemeMode {
        if (!this.isBrowser) {
            return 'light';
        }
        try {
            const saved = localStorage.getItem('theme');
            if (saved === 'light' || saved === 'dark') {
                return saved;
            }
        } catch {
            // Ignored; the system preference is used instead.
        }
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    private apply(mode: ThemeMode): void {
        this.document.documentElement.classList.toggle('dark', mode === 'dark');
    }
}
