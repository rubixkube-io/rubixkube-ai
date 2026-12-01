import { defineLive } from "next-sanity/live";
import { client } from './client'

export const { sanityFetch, SanityLive } = defineLive({
  client: client.withConfig({ apiVersion: 'vX' }),
  // Server token enables fetching draft documents during preview
  serverToken: process.env.SANITY_API_READ_TOKEN,
  // Browser token enables live updates in the Presentation tool iframe
  browserToken: process.env.SANITY_API_READ_TOKEN,
  // In production, defineLive caches query results with no time limit. They are only
  // refreshed when <SanityLive /> is open in a visitor's browser at the moment content
  // changes. With nobody on the site, new content (a new podcast episode, a new post)
  // stayed off list pages until the next deploy. A time limit refreshes them on their own.
  fetchOptions: { revalidate: 60 },
});
