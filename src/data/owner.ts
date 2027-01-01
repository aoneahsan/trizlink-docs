import profile from './owner-profile.json';

/**
 * The developer and his company, from the owner's own profile record (`projects-finalization-record`
 * `ecosystem/owner-profile.json`), vendored as `owner-profile.json` with the commit it came from. Every page that
 * names him in structured data uses these nodes, so the docs and trizlink.com describe one person, with the same
 * names and profiles, under one `@id`. Never typed by hand: a change is a new vendored copy.
 */

const { person, organization } = profile;

/** The profile on a given host, from his `sameAs` list. */
function profileOn(host: string): string {
  const url = person.sameAs.find((candidate) => new URL(candidate).host.replace(/^www\./, '') === host);
  if (url === undefined) throw new Error(`owner-profile.json lists no profile on ${host}`);
  return url;
}

/** His addresses, as the about page and the product pages link them. */
export const OWNER = {
  name: person.name,
  url: person.url,
  projects: person.projectsUrl,
  zaions: organization.url,
  github: profileOn('github.com'),
  linkedin: profileOn('linkedin.com'),
} as const;

/** His one node id: the same on every site that describes him. */
export const PERSON_ID = `${person.url}/#person`;

/**
 * Him in full: the node `/about-developer` carries.
 *
 * @param jobTitle - what he does, in the page's language: the one word in it that is no name (`jobTitle` in
 *   `src/data/words/site.json`; `yarn lang:check` holds the English one to his profile record)
 * @returns the Person node
 */
export const personIn = (jobTitle: string): object => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: person.name,
  alternateName: person.alternateName,
  url: person.url,
  jobTitle,
  worksFor: { '@type': 'Organization', name: organization.name, url: organization.url },
  sameAs: person.sameAs,
});

/** A pointer to him, for a creator or an about field. */
export const personRef = { '@type': 'Person', '@id': PERSON_ID, name: person.name, url: person.url } as const;
