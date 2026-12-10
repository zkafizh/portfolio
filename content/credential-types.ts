export type CredentialCategory =
  | "technical-learning"
  | "business-professional"
  | "organization-community";

export type CredentialType =
  | "course-completion"
  | "lab-completion"
  | "training-completion"
  | "bootcamp-completion"
  | "webinar-attendance"
  | "event-participation"
  | "organizational-appreciation"
  | "community-membership";

export type CredentialVerificationStatus =
  | "verified"
  | "issuer-record"
  | "documented"
  | "unverified"
  | "not-applicable";

export type CredentialMediaStatus =
  | "approved"
  | "pending-approval"
  | "none";

export type CredentialPublicationStatus =
  | "public"
  | "pending-approval"
  | "private";

export interface Credential {
  id: string;
  slug: string;
  title: string;
  originalTitle: string;
  issuer: string;
  category: CredentialCategory;
  credentialType: CredentialType;
  issueDate?: string;
  period?: string;
  expiryDate?: string;
  durationMinutes?: number;
  credentialId?: string;
  verificationUrl?: string;
  verificationStatus: CredentialVerificationStatus;
  description: string;
  thumbnail?: string;
  previewImage?: string;
  redaction?: string;
  mediaStatus: CredentialMediaStatus;
  featured: boolean;
  publicationStatus: CredentialPublicationStatus;
}
