import { SkillGroup } from './interface/data.interface';

export const SKILLS: SkillGroup[] = [
    {
        category: 'Frontend',
        items: ['TypeScript', 'JavaScript', 'Angular', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap'],
    },
    {
        category: 'Backend',
        items: ['Node.js + Express', 'ASP.NET', 'Laravel', 'C#', 'Java', 'C++'],
    },
    {
        category: 'Bases de datos',
        items: ['MySQL', 'SQL Server', 'PostgreSQL'],
    },
    {
        category: 'Móvil',
        items: ['Android (C# y Xamarin.Forms)', 'Android Studio', 'Swift', 'Xcode'],
    },
    {
        category: 'Infraestructura',
        items: ['Podman', 'Microsoft Azure', 'MinIO', 'Metabase'],
    },
    {
        category: 'Diseño',
        items: ['Figma'],
    },
];
