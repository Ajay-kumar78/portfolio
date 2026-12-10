export type ThemeMode = 'dark' | 'light';

export type ProjectCategory =
  | 'Web Development'
  | 'Web Applications'
  | 'Automation'
  | 'UI/UX Design';

export type ProjectFilterCategory = 'All' | ProjectCategory;

export interface ContactFormValues {
  fullName: string;
  email: string;
  service: string;
  message: string;
}

export interface ContactFormErrors {
  fullName?: string;
  email?: string;
  service?: string;
  message?: string;
}

export interface EmailJsConfig {
  serviceId?: string;
  templateId?: string;
  publicKey?: string;
}

export const THEME_STORAGE_KEY = 'ajay-portfolio-theme';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function resolveInitialTheme(storedValue: string | null): ThemeMode {
  if (storedValue === 'light' || storedValue === 'dark') {
    return storedValue;
  }
  return 'dark';
}

export function filterProjects<T extends { category: ProjectCategory }>(
  items: readonly T[],
  selectedCategory: ProjectFilterCategory
): T[] {
  if (selectedCategory === 'All') {
    return [...items];
  }
  return items.filter((item) => item.category === selectedCategory);
}

export function getVisibleProjects<T>(
  items: readonly T[],
  showAll: boolean,
  initialLimit = 3
): T[] {
  if (showAll || items.length <= initialLimit) {
    return [...items];
  }
  return items.slice(0, initialLimit);
}

export function validateContactForm(
  values: ContactFormValues
): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = values.fullName.trim();
  const trimmedEmail = values.email.trim();
  const trimmedService = values.service.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedService) {
    errors.service = 'Please select a service.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please describe your project or inquiry.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

export function hasEmailJsConfig(config: EmailJsConfig): boolean {
  const values = [config.serviceId, config.templateId, config.publicKey];
  return values.every((val) => {
    if (!val) return false;
    const trimmed = val.trim();
    if (!trimmed) return false;
    if (trimmed.startsWith('your_emailjs_')) return false;
    return true;
  });
}

export function duplicateForInfiniteTrack<T>(items: readonly T[]): T[] {
  if (items.length === 0) return [];
  return [...items, ...items];
}
