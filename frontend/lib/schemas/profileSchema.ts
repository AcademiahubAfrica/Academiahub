import { z } from "zod";
import { Country, State } from "country-state-city";

/* Client forms only: `country-state-city` ships a large dataset, so keep this
   file out of server routes. */

const requiredText = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .max(max, `${label} must be at most ${max} characters`);

const onboardingFields = z.object({
  name: requiredText("Name", 100),
  institution: requiredText("Institution", 200),
  department: requiredText("Department", 200),
  country: requiredText("Country", 100),
  state: z.string().trim().max(100, "State must be at most 100 characters"),
});

const profileFields = onboardingFields.extend({
  aboutMe: z
    .string()
    .max(500, "About must be at most 500 characters")
    .optional(),
});

function countryHasStates(countryName: string): boolean {
  const name = countryName.toLowerCase();
  const country = Country.getAllCountries().find(
    (c) => c.name.toLowerCase() === name,
  );
  return !!country && State.getStatesOfCountry(country.isoCode).length > 0;
}

const stateRule = {
  check: ({ country, state }: { country: string; state: string }) =>
    !!state || !countryHasStates(country),
  params: {
    path: ["state"],
    message: "State is required",
    // Run even when other fields fail, so every error shows at once.
    when: () => true,
  },
};

export const onboardingProfileSchema = onboardingFields.refine(
  stateRule.check,
  stateRule.params,
);
export type OnboardingProfileSchemaType = z.infer<
  typeof onboardingProfileSchema
>;

export const profileSchema = profileFields.refine(
  stateRule.check,
  stateRule.params,
);
export type ProfileSchemaType = z.infer<typeof profileSchema>;
