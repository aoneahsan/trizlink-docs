/** The ids of the three tools that count visits, as the build was given them; an empty one means that tool is off. */
export interface AnalyticsIds {
  readonly ga4: string;
  readonly amplitude: string;
  readonly clarity: string;
}

/**
 * Reads the ids back from the site config, where `docusaurus.config.ts` put what the build's environment held
 * (`.env.example`). Everything that depends on counting asks here: the loader, the first-visit bar and the privacy page.
 *
 * @param customFields - the site config's `customFields`
 * @returns the three ids
 */
export function analyticsIds(customFields: Readonly<Record<string, unknown>> | undefined): AnalyticsIds {
  return (customFields?.['analytics'] as AnalyticsIds | undefined) ?? { ga4: '', amplitude: '', clarity: '' };
}

/** Whether any of the three is on. */
export const isCounting = (ids: AnalyticsIds): boolean => ids.ga4 !== '' || ids.amplitude !== '' || ids.clarity !== '';
