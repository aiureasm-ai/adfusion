export interface MailtoOptions {
  recipient: string;
  subject?: string;
  body?: string;
}

/**
 * Builds a properly URL-encoded mailto: link using RFC-compliant percent encoding
 * so email clients (Gmail, Apple Mail, Outlook) render spaces and line breaks cleanly.
 */
export function buildMailtoUrl({ recipient, subject, body }: MailtoOptions): string {
  const cleanRecipient = recipient.trim();
  if (!cleanRecipient || !cleanRecipient.includes('@')) {
    throw new Error('A valid recipient email address is required.');
  }

  const params: string[] = [];

  if (subject && subject.trim().length > 0) {
    params.push(`subject=${encodeURIComponent(subject)}`);
  }

  if (body && body.trim().length > 0) {
    params.push(`body=${encodeURIComponent(body)}`);
  }

  if (params.length === 0) {
    return `mailto:${cleanRecipient}`;
  }

  return `mailto:${cleanRecipient}?${params.join('&')}`;
}

export function isValidExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
