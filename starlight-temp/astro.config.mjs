
// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: 'Baza Wiedzy Technicznej',
      description: 'Dokumentacja techniczna, poradniki i wiedza programistyczna.',
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'Polski',
          lang: 'pl',
        },
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/NoIdeaForAName96/baza-wiedzy-technicznej',
        },
      ],
      sidebar: [
        {
          label: 'Wprowadzenie',
          items: [
            { label: 'Strona główna', slug: 'index' },
            { label: 'O projekcie', slug: 'o-projekcie' },
          ],
        },
        {
          label: 'Programowanie',
          items: [
            { label: 'Podstawy programowania', slug: 'programowanie/podstawy' },
            { label: 'JavaScript', slug: 'programowanie/javascript' },
            { label: 'HTML i CSS', slug: 'programowanie/html-css' },
          ],
        },
        {
          label: 'Dokumentacja techniczna',
          items: [
            { label: 'Dokumentacja API', slug: 'dokumentacja/api' },
            { label: 'Narzędzia developerskie', slug: 'dokumentacja/narzedzia' },
            { label: 'Git - kontrola wersji', slug: 'dokumentacja/git' },
          ],
        },
       {
          label: 'Sieci komputerowe',
          items: [
            { label: 'Podstawy sieci', slug: 'sieci/podstawy-sieci' },
            { label: 'Protokół HTTP i HTTPS', slug: 'sieci/protokol-http' },
          ],
        },
      ],
    }),
  ],
});
