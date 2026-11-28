import { getProjectsFrontmatter } from '@/lib/project-frontmatter';
import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    const projects = getProjectsFrontmatter();
    const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
        url: `https://kevinwinardi.github.io/projects/${project.slug}`,
    }));

    return [
        {
            url: 'https://kevinwinardi.github.io',
        },
        {
            url: 'https://kevinwinardi.github.io/projects',
        },
        ...projectRoutes,
    ];
}
