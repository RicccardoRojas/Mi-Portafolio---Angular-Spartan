export interface Project {
    title: string;
    description: string;
    tags: string[];
    repoUrl?: string;
    demoUrl?: string;
}

export interface SkillGroup {
    category: string;
    items: string[];
}

export interface ExperienceItem {
    role: string;
    company: string;
    period: string;
    achievements: string[];
    tags: string[];
}
