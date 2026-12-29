interface ProfileCompletenessInput {
  name?: string | null;
  bio?: {
    institution?: string | null;
    department?: string | null;
    country?: string | null;
  } | null;
}

/**
 * Whether a user has finished onboarding.
 *
 * The app and onboarding layouts redirect to each other based on this answer,
 * so both must ask the same question or a user could bounce between them.
 *
 * `state` is deliberately not checked: some countries have none to choose, and
 * requiring it locked those users out. The profile forms ask for it wherever
 * the country has states.
 */
export function isProfileComplete({
  name,
  bio,
}: ProfileCompletenessInput): boolean {
  return [name, bio?.institution, bio?.department, bio?.country].every(
    (value) => !!value?.trim(),
  );
}
