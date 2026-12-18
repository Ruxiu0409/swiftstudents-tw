import { getCollection, type CollectionEntry } from 'astro:content';
import { parseEventId } from '../i18n/utils';
import type { Lang } from '../i18n/ui';

export type EventEntry = CollectionEntry<'events'>;

export function eventSlug(entry: EventEntry): string {
  return parseEventId(entry.id).slug;
}

/**
 * Events whose whole content lives on the camps page. They get no /events/<slug>
 * page of their own; that URL redirects to /camps (see astro.config.mjs).
 */
const CAMPS_PAGE_ONLY = new Set(['2027-01-winter-camp']);

export function hasOwnPage(entry: EventEntry): boolean {
  return !CAMPS_PAGE_ONLY.has(eventSlug(entry));
}

/** Where an event's card should link: its own page, or the camps page. */
export function eventPath(entry: EventEntry): string {
  return hasOwnPage(entry) ? `/events/${eventSlug(entry)}` : '/camps';
}

export async function getEventsByLang(lang: Lang): Promise<EventEntry[]> {
  const all = await getCollection('events');
  return all
    .filter((e) => parseEventId(e.id).lang === lang)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
