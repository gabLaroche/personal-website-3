import { createClient } from 'contentful'
/* eslint-disable */
const client = createClient({
    space: `${process.env.CONTENTFUL_SPACE_ID}`,
    accessToken: `${process.env.CONTENTFUL_ACCESS_TOKEN}`,
    // Drop references to unpublished/deleted entries instead of returning bare
    // link objects with no `fields`, which would crash the pages that list them.
    removeUnresolved: true,
});

export async function getPage(contentType, lang, depth = 10) {
    const entries = await client.getEntries({
        content_type: contentType,
        locale: lang,
        include: depth
    });

    return entries?.items[0]?.fields;
}

export async function getAllEntries(contentType, lang, depth = 5) {
    const entries = await client.getEntries({
        content_type: contentType,
        locale: lang,
        include: depth
    });

    return entries?.items;
}

export async function getProjects(lang, depth = 5) {
    const entries = await client.getEntries({
        content_type: 'project',
        locale: lang,
        include: depth,
        order: 'fields.name'
    });

    return entries?.items;
}

export async function getProject(slug, lang, depth = 10) {
    const entry = await client.getEntries({
        content_type: 'project',
        locale: lang,
        limit: 1,
        include: depth,
        'fields.slug[in]': slug,
    })

    return entry?.items[0]?.fields
}

export async function getLayout(lang, depth = 5) {
    const entries = await client.getEntries({
        content_type: 'layout',
        locale: lang,
        include: depth,
        limit: 1,
    });

    return entries?.items[0] || null;
}

export async function getErrorPage(statusCode, lang, depth = 2) {
    const entries = await client.getEntries({
        content_type: 'errorPage',
        locale: lang,
        include: depth,
        limit: 1,
        'fields.statusCode': statusCode,
    });

    return entries?.items[0]?.fields || null;
}
