import { getCollection, type CollectionEntry } from 'astro:content';

export type SectionKey = 'learn' | 'applications';

export const SECTIONS: Record<SectionKey, { href: string; label: string }> = {
  learn: { href: '/learn/', label: 'AI & ML basics' },
  applications: { href: '/applications/', label: 'Applications in dermatology' },
};

export async function getSorted(key: SectionKey): Promise<CollectionEntry<SectionKey>[]> {
  const entries = await getCollection(key);
  return entries.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

export function toListItem(key: SectionKey, e: CollectionEntry<SectionKey>) {
  return { href: `/${key}/${e.id}/`, title: e.data.title, description: e.data.description, status: e.data.status };
}

/** Static paths with previous/next links in reading order. */
export async function articlePaths(key: SectionKey) {
  const entries = await getSorted(key);
  return entries.map((entry, i) => ({
    params: { slug: entry.id },
    props: {
      entry,
      prev: entries[i - 1] && { href: `/${key}/${entries[i - 1].id}/`, title: entries[i - 1].data.title },
      next: entries[i + 1] && { href: `/${key}/${entries[i + 1].id}/`, title: entries[i + 1].data.title },
    },
  }));
}
