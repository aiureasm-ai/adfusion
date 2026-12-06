import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMailtoUrl, isValidExternalUrl } from './mailto';
import {
  AUDIT_MAILTO_URL,
  CONTACT_LINKS,
  DIRECT_EMAIL_URL,
  PORTFOLIO_SAMPLES,
  PROJECT_ENQUIRY_MAILTO_URL,
} from '../data/siteConfig';

test('buildMailtoUrl produces plain mailto when no subject or body is given', () => {
  assert.equal(
    buildMailtoUrl({ recipient: 'onofreivictor360@gmail.com' }),
    'mailto:onofreivictor360@gmail.com',
  );
});

test('buildMailtoUrl percent-encodes subject and multiline body without + signs', () => {
  const url = buildMailtoUrl({
    recipient: 'onofreivictor360@gmail.com',
    subject: 'Free Meta Ads Audit Request',
    body: 'Hello AD FUSION,\n\nName:\nBest regards,',
  });

  assert.equal(url.startsWith('mailto:onofreivictor360@gmail.com?'), true);
  assert.equal(url.includes('+'), false);
  assert.equal(url.includes('subject=Free%20Meta%20Ads%20Audit%20Request'), true);
  assert.equal(url.includes('Hello%20AD%20FUSION%2C%0A%0AName%3A%0ABest%20regards%2C'), true);
});

test('buildMailtoUrl rejects invalid recipient addresses', () => {
  assert.throws(() => buildMailtoUrl({ recipient: 'invalid-email' }));
});

test('AUDIT_MAILTO_URL contains required audit subject and fields', () => {
  const parsed = new URL(AUDIT_MAILTO_URL);
  assert.equal(parsed.protocol, 'mailto:');
  assert.equal(parsed.pathname, 'onofreivictor360@gmail.com');
  assert.equal(parsed.searchParams.get('subject'), 'Free Meta Ads Audit Request');
  const body = parsed.searchParams.get('body') ?? '';
  for (const requiredField of [
    'Hello AD FUSION,',
    'Name:',
    'Business name:',
    'Website:',
    'Facebook page:',
    'Current advertising activity:',
    'Main challenge:',
    'What I would like reviewed:',
    'Best regards,',
  ]) {
    assert.equal(body.includes(requiredField), true, `Missing audit body field: ${requiredField}`);
  }
});

test('PROJECT_ENQUIRY_MAILTO_URL contains required project enquiry subject and fields', () => {
  const parsed = new URL(PROJECT_ENQUIRY_MAILTO_URL);
  assert.equal(parsed.protocol, 'mailto:');
  assert.equal(parsed.pathname, 'onofreivictor360@gmail.com');
  assert.equal(parsed.searchParams.get('subject'), 'AD FUSION Project Enquiry');
  const body = parsed.searchParams.get('body') ?? '';
  for (const requiredField of [
    'Hello AD FUSION,',
    'Name:',
    'Business:',
    'Website:',
    'Current advertising activity:',
    'What I need help with:',
    'Best regards,',
  ]) {
    assert.equal(body.includes(requiredField), true, `Missing enquiry body field: ${requiredField}`);
  }
});

test('DIRECT_EMAIL_URL and CONTACT_LINKS match exact supplied contact details', () => {
  assert.equal(DIRECT_EMAIL_URL, 'mailto:onofreivictor360@gmail.com');
  assert.equal(CONTACT_LINKS.emailAddress, 'onofreivictor360@gmail.com');
  assert.equal(
    CONTACT_LINKS.linkedin.url,
    'https://www.linkedin.com/in/onofrei-victor-621a0942b/',
  );
  assert.equal(
    CONTACT_LINKS.facebook.url,
    'https://www.facebook.com/profile.php?id=61594641362194',
  );
  assert.equal(isValidExternalUrl(CONTACT_LINKS.linkedin.url), true);
  assert.equal(isValidExternalUrl(CONTACT_LINKS.facebook.url), true);
});

test('PORTFOLIO_SAMPLES contains all three supplied vertical samples', () => {
  assert.equal(PORTFOLIO_SAMPLES.length, 3);
  for (const sample of PORTFOLIO_SAMPLES) {
    assert.equal(sample.aspectRatio, '9:16');
    assert.equal(sample.mediaUrl.startsWith('/assets/'), true);
    assert.equal(sample.viewSampleUrl.length > 0, true);
  }
});
