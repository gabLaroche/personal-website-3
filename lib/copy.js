// Copy shown by the redesign that has no matching field in Contentful yet.
// Everything else on the site comes from Contentful. When a field gets added
// to the content model, read it from Contentful and remove the string here.
const copy = {
    en: {
        common: {
            newTab: '(opens in a new tab)',
            mainNav: 'Main',
        },
        errors: {
            notFound: {
                metaTitle: 'Page not found | Gabriel Laroche',
                title: 'This page doesn\'t exist',
                lead: 'The link might be broken, or the page may have moved. Let\'s get you back on track.',
                home: 'Back to the homepage',
                projects: 'See my projects',
            },
            serverError: {
                metaTitle: 'Something went wrong | Gabriel Laroche',
                title: 'Something went wrong',
                lead: 'That one\'s on me, not you. Try again in a moment, or head back to the homepage.',
                retry: 'Try again',
                home: 'Back to the homepage',
            },
        },
        home: {
            heroLead: 'I build engaging, user-friendly web experiences and love watching designs come to life in the browser.',
            sticker: 'Based in\nQuébec',
            portraitAlt: 'Gabriel Laroche',
            aboutTitle: 'Front-end is my true calling.',
            aboutIntro: 'I started in 2015 in CEGEP\'s Multimedia Integration program and have worked across web design and full-stack development since. These days I\'m a front-end developer at Centiva.',
            hobbies: 'Outside of code, I photograph Québec City, collect tattoo art and play D&D, tabletop and video games.',
        },
        projects: {
            intro: 'Side projects, client work and challenges. Each one comes with the story of how it was made.',
            all: 'All',
            filterLabel: 'Filter by skill',
            empty: 'No project uses this skill yet.',
            countOne: '1 project',
            countOther: '{count} projects',
        },
        project: {
            back: 'All projects',
            story: 'The story',
            features: 'What it does',
            links: 'Links',
        },
        about: {
            hobbiesTitle: 'Away from the keyboard',
            hobbies: [
                { text: 'I photograph Québec City.', icon: 'camera-line' },
                { text: 'I collect and admire tattoo art.', icon: 'pen-nib-line' },
                { text: 'I play D&D, tabletop and video games.', icon: 'dice-line' },
            ],
            timeline: [
                { version: 'v1', text: 'PHP with JSON files for translations. The design was not great.' },
                { version: 'v2', text: 'Node.js and an Express server, still with JSON translations.' },
                { version: 'v3', text: 'The version you\'re looking at. Next.js and Contentful, so each project could tell its story instead of just linking to a demo.' },
            ],
            sourceButton: 'View the code on GitHub',
        },
        contact: {
            intro: 'Questions about a project, a job, or just want to talk front-end? Send me a message and I\'ll get back to you.',
            findMe: 'You can also find me on',
            sentText: 'I\'ll get back to you as soon as I can.',
            sendAnother: 'Send another',
        },
    },
    fr: {
        common: {
            newTab: '(s\'ouvre dans un nouvel onglet)',
            mainNav: 'Principale',
        },
        errors: {
            notFound: {
                metaTitle: 'Page introuvable | Gabriel Laroche',
                title: 'Cette page n\'existe pas',
                lead: 'Le lien est peut-être brisé, ou la page a déménagé. Retrouvons votre chemin.',
                home: 'Retour à l\'accueil',
                projects: 'Voir mes projets',
            },
            serverError: {
                metaTitle: 'Un problème est survenu | Gabriel Laroche',
                title: 'Un problème est survenu',
                lead: 'C\'est de ma faute, pas la vôtre. Réessayez dans un instant, ou retournez à l\'accueil.',
                retry: 'Réessayer',
                home: 'Retour à l\'accueil',
            },
        },
        home: {
            heroLead: 'Je crée des expériences web engageantes et conviviales, et j\'adore voir les maquettes prendre vie dans le navigateur.',
            sticker: 'Basé à\nQuébec',
            portraitAlt: 'Gabriel Laroche',
            aboutTitle: 'Le front-end, c\'est ma vocation.',
            aboutIntro: 'J\'ai commencé en 2015 au programme d\'Intégration multimédia du cégep et j\'ai touché au design web et au développement full-stack depuis. Aujourd\'hui, je suis développeur front-end chez Centiva.',
            hobbies: 'En dehors du code, je photographie la ville de Québec, je collectionne l\'art du tatouage et je joue à D&D, à des jeux de société et à des jeux vidéo.',
        },
        projects: {
            intro: 'Projets personnels, mandats et défis. Chacun vient avec l\'histoire de sa création.',
            all: 'Tous',
            filterLabel: 'Filtrer par compétence',
            empty: 'Aucun projet n\'utilise encore cette compétence.',
            countOne: '1 projet',
            countOther: '{count} projets',
        },
        project: {
            back: 'Tous les projets',
            story: 'L\'histoire',
            features: 'Ce que ça fait',
            links: 'Liens',
        },
        about: {
            hobbiesTitle: 'Loin du clavier',
            hobbies: [
                { text: 'Je photographie la ville de Québec.', icon: 'camera-line' },
                { text: 'Je collectionne et j\'admire l\'art du tatouage.', icon: 'pen-nib-line' },
                { text: 'Je joue à D&D, à des jeux de société et à des jeux vidéo.', icon: 'dice-line' },
            ],
            timeline: [
                { version: 'v1', text: 'PHP avec des fichiers JSON pour les traductions. Le design laissait à désirer.' },
                { version: 'v2', text: 'Node.js et un serveur Express, toujours avec des traductions en JSON.' },
                { version: 'v3', text: 'La version que vous consultez. Next.js et Contentful, pour que chaque projet raconte son histoire au lieu de simplement mener à une démo.' },
            ],
            sourceButton: 'Voir le code sur GitHub',
        },
        contact: {
            intro: 'Une question sur un projet, un emploi, ou envie de jaser front-end? Écrivez-moi et je vous répondrai.',
            findMe: 'Vous pouvez aussi me trouver sur',
            sentText: 'Je vous réponds dès que possible.',
            sendAnother: 'Envoyer un autre message',
        },
    },
};

export const SITE_REPO_URL = 'https://github.com/gabLaroche/personal-website-3';

// `en-CA` is the placeholder default locale (see lib/redirect-default-locale.js):
// unprefixed URLs such as a 404 at `/foo` use it, and they're shown in English.
// Contentful and this file only have `en` and `fr`.
export function normalizeLocale(locale) {
    return locale === 'fr' ? 'fr' : 'en';
}

export function getCopy(locale) {
    return copy[normalizeLocale(locale)];
}
