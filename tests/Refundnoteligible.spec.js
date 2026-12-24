import { test, expect } from '@playwright/test';
const BASE_URL   = 'https://eventhub.rahulshettyacademy.com';

// Change these to match a registered account in your local sandbox
const GMAIL_USER = { email: 'rahulshetty1@gmail.com', password: 'Magiclife1!' };

async function loginAndGoToBooking(page) {
  await page.goto(`${BASE_URL}/login`);
  await page.getByLabel('Email').fill('Nithya1@gmail.com');
  await page.getByPlaceholder('••••••').fill('Nithya@2026');
  await page.locator('#login-btn').click();
  await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
}
test('refundnoteligible for single booking', async ({ page }) => {
  await loginAndGoToBooking(page);
  await expect(page.getByRole('link', { name: 'EventHub' })).toBeVisible();
  await page.getByRole('link', { name: 'Browse Events →' }).click();
  await expect(page.getByRole('heading', { name: 'Upcoming Events' })).toBeVisible();
  await page.getByRole('article').filter({ hasText: 'FestivalTest event 1Thu, 10' }).getByTestId('book-now-btn').click();
  await expect(page.getByRole('heading', { name: 'About this event' })).toBeVisible();
  await page.getByRole('button', { name: '+' }).click();
  await page.getByRole('button', { name: '+' }).click();
  await page.getByRole('button', { name: '+' }).click();
  await page.getByRole('textbox', { name: 'Full Name*' }).fill('refundnoteligible');
  await page.getByTestId('customer-email').fill('refund@gmail.com');
  await page.getByRole('textbox', { name: 'Phone Number*' }).fill('1234567890');
  await page.getByRole('button', { name: 'Confirm Booking' }).click();
  await expect(page.getByRole('link', { name: 'View My Bookings' })).toBeVisible();
  await page.getByRole('button', { name: 'View My Bookings' }).click();
  await expect(page.getByRole('link', { name: 'View Details' }).first()).toBeVisible();
  await page.getByRole('button', { name: 'View Details' }).first().click();
  await expect(page.getByRole('link', { name: '← Back to My Bookings' })).toBeVisible();
  await page.getByTestId('check-refund-btn').click();
  const refundResult = page.getByTestId('refund-result');

await expect(refundResult).toContainText(
  'Not eligible for refund. Group bookings (4 tickets) are non-refundable.'
);

const refundMessage = await refundResult.textContent();
console.log('Refund eligibility message:', refundMessage);
  await page.getByTestId('logout-btn').click();
});