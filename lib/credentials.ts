import type {
  Credential,
  CredentialCategory,
  CredentialType,
} from "@/content/credential-types";

export const credentialCategoryMeta: Record<CredentialCategory, string> = {
  "technical-learning": "Technical Learning",
  "business-professional": "Business & Professional Development",
  "organization-community": "Organization & Community",
};

export const credentialTypeMeta: Record<CredentialType, string> = {
  "course-completion": "Course completion",
  "lab-completion": "Lab completion",
  "training-completion": "Training completion",
  "bootcamp-completion": "Bootcamp completion",
  "webinar-attendance": "Webinar attendance",
  "event-participation": "Event participation",
  "organizational-appreciation": "Organizational appreciation",
  "community-membership": "Community membership",
};

export function credentialDateLabel(credential: Credential): string {
  if (credential.issueDate) {
    const date = new Date(`${credential.issueDate}T00:00:00`);
    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    }
    return credential.issueDate;
  }
  return credential.period ?? "—";
}

export function credentialExpiryLabel(credential: Credential): string | null {
  if (!credential.expiryDate) return null;
  const date = new Date(`${credential.expiryDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return credential.expiryDate;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function credentialDurationLabel(
  credential: Credential,
): string | null {
  const minutes = credential.durationMinutes;
  if (!minutes) return null;
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (rest === 0) return hours === 1 ? "1 hour" : `${hours} hours`;
  return `${hours} hr ${rest} min`;
}

/** Newest first: issuance date, then period text, then insertion order. */
export function sortCredentialsNewest(
  items: readonly Credential[],
): Credential[] {
  return [...items].sort((a, b) => {
    const aDate = a.issueDate ?? "";
    const bDate = b.issueDate ?? "";
    if (aDate && bDate) return bDate.localeCompare(aDate);
    if (aDate) return -1;
    if (bDate) return 1;
    return (a.period ?? "").localeCompare(b.period ?? "");
  });
}

export function filterCredentials(
  items: readonly Credential[],
  query: string,
  category: CredentialCategory | "all",
): Credential[] {
  const tokens = query
    .toLocaleLowerCase("en")
    .split(/\s+/)
    .filter(Boolean);
  return items.filter((credential) => {
    if (category !== "all" && credential.category !== category) return false;
    if (tokens.length === 0) return true;
    const haystack = [
      credential.title,
      credential.originalTitle,
      credential.issuer,
      credentialTypeMeta[credential.credentialType],
      credentialCategoryMeta[credential.category],
      credential.description,
    ]
      .join(" ")
      .toLocaleLowerCase("en");
    return tokens.every((token) => haystack.includes(token));
  });
}
