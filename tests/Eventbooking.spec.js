import { test, expect } from '@playwright/test';

test('Eventbooking', async ({ page }) => {

  await page.goto('https://eventhub.rahulshettyacademy.com/login');
  await expect(page.getByRole('link', { name: 'Book your seat — Hyderabad,' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Email' }).fill('Nithya1@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Nithya@2026'); 
  await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.getByRole('link', { name: 'EventHub' })).toBeVisible();
  await page.getByRole('button', { name: 'Admin' }).click();
  await expect(page.getByRole('link', { name: 'Manage Bookings' })).toBeVisible();
  await page.getByRole('navigation').getByRole('link', { name: 'Manage Events' }).click();
  await expect(page.getByRole('row', { name: 'cvc Conference cvfdvfd 10 Dec' })).toBeVisible();
  await expect(page.getByRole('main')).toContainText('You can add up to 6 events. Once the limit is reached, your oldest event is automatically replaced when you add a new one.');
  await expect(page.getByRole('main')).toContainText('+ New Event');
  await page.getByTestId('event-title-input').fill('Test event 1');
  await expect(page.getByTestId('event-title-input')).toHaveValue('Test event 1');
  await expect(page.getByTestId('admin-event-form')).toContainText('Description');
  await expect(page.getByRole('textbox', { name: 'Describe the event…' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Describe the event…' }).fill('To test the event management function');
  await expect(page.getByTestId('admin-event-form')).toContainText('Category*');
  await expect(page.getByLabel('Category*')).toHaveValue('Conference');
  await page.getByLabel('Category*').selectOption('Festival');
  await expect(page.getByLabel('Category*')).toHaveValue('Festival');
  await expect(page.getByTestId('admin-event-form')).toContainText('City*');
  await expect(page.getByRole('textbox', { name: 'City*' })).toBeEmpty();
  await expect(page.getByRole('textbox', { name: 'City*' })).toBeVisible();
  await page.getByRole('textbox', { name: 'City*' }).fill('Chennai');
  await expect(page.getByRole('textbox', { name: 'City*' })).toHaveValue('Chennai');
  await expect(page.getByTestId('admin-event-form')).toContainText('Venue*');
  await expect(page.getByRole('textbox', { name: 'Venue*' })).toBeEmpty();
  await page.getByRole('textbox', { name: 'Venue*' }).fill('Chennai marina beach');
  await expect(page.getByText('Event Date & Time*')).toBeVisible();
  await expect(page.getByTestId('admin-event-form')).toContainText('Event Date & Time*');
  await page.getByRole('textbox', { name: 'Event Date & Time*' }).fill('2026-12-10T17:36');
  await expect(page.getByTestId('admin-event-form')).toContainText('Price ($)*');
  await expect(page.getByRole('spinbutton', { name: 'Price ($)*' })).toBeVisible();
  await page.getByRole('spinbutton', { name: 'Price ($)*' }).fill('100');
  await expect(page.getByTestId('admin-event-form')).toContainText('Total Seats*');
  await expect(page.getByRole('spinbutton', { name: 'Total Seats*' })).toBeVisible();
  await page.getByRole('spinbutton', { name: 'Total Seats*' }).fill('200');
  const addEventBtn = page.getByTestId('add-event-btn');

  await expect(addEventBtn).toBeVisible();

  await addEventBtn.click();

  // Verify success toast
  await expect(
    page.getByText('Event created!')
  ).toBeVisible({ timeout: 5000 });
  await page.goto('https://eventhub.rahulshettyacademy.com/events');

  const eventTitle = 'Test event 1';

  const eventCards = page.getByTestId('event-card');

  await expect(eventCards.first()).toBeVisible();

  const targetCard = eventCards.filter({
  has: page.getByText(eventTitle, { exact: true })
});

await expect(targetCard).toBeVisible({ timeout: 5000 });

const seatText = await targetCard
  .locator('text=/seats?/i')
  .first()
  .innerText();

const seatsBeforeBooking = Number(
  seatText.match(/\d+/)[0]
);

console.log('Seats before booking:', seatsBeforeBooking);
  await expect(page.getByRole('main')).toContainText('Book Now');
   //await page.getByRole('article').filter({ hasText: 'FestivalTest event 1Thu, 10' }).getByTestId('book-now-btn').toBeVisible();
  await page.getByRole('article').filter({ hasText: 'FestivalTest event 1Thu, 10' }).getByTestId('book-now-btn').click();
    
  await expect(page.locator('#ticket-count')).toHaveText('1');
  console.log('Ticket count:', await page.locator('#ticket-count').innerText());
  await page.getByLabel('Full Name').fill("Nithya");
  await page.getByLabel('Email').fill("nithya.andiappan8@gmail.com");
  await page.getByPlaceholder('+91 98765 43210').fill("9952094640");
  await expect (page.getByRole('button',{name:"Confirm Booking"})).toBeVisible();
  await expect (page.getByRole('button',{name:"Confirm Booking"})).toBeEnabled();
  await page.getByRole('button',{name:"Confirm Booking"}).click();
  const bookingRefElement = page.getByText(/^T-/);
  await expect(bookingRefElement).toBeVisible();
  const bookingRef = (await bookingRefElement.innerText()).trim();
  console.log('Booking Ref:', bookingRef);
  //Naviigate to my bookings
  const viewMyBookingsBtn = page.getByRole('button', {
  name: 'View My Bookings'
});

await expect(viewMyBookingsBtn).toBeEnabled();
await viewMyBookingsBtn.click();

// Verify URL
await expect(page).toHaveURL(/\/bookings$/);

// Get all booking cards
const bookingCards = page.getByTestId('booking-card');

await expect(bookingCards.first()).toBeVisible();

const count = await bookingCards.count();

console.log(`Total bookings found: ${count}`);

// Print all booking IDs
for (let i = 0; i < count; i++) {
  const card = bookingCards.nth(i);

  const cardText = await card.innerText();

  const bookingId = cardText.match(/T-[A-Z0-9]+/)?.[0];

  console.log(`Booking ID ${i + 1}: ${bookingId}`);
}

// Find the booking card for the booking just created
const matchedCard = bookingCards.filter({
  hasText: bookingRef
});

// Assertions
await expect(matchedCard).toHaveCount(1);
await expect(matchedCard).toBeVisible();
await expect(matchedCard).toContainText(bookingRef);
await expect(matchedCard).toContainText(eventTitle);

console.log(
  `Verified booking ${bookingRef} belongs to event "${eventTitle}"`
);
  //Naviagate to event page
 // Navigate back to Events page
await page.goto('https://eventhub.rahulshettyacademy.com/events');

await expect(page).toHaveURL(/\/events$/);

// Locate event card again
const eventCards1 = page.getByTestId('event-card');

await expect(eventCards1.first()).toBeVisible();

const targetCard1 = eventCards1.filter({
  has: page.getByText(eventTitle, { exact: true })
});

await expect(targetCard1).toBeVisible();

// Read seat count again
const seatTextAfter = await targetCard1
  .locator('text=/seats?/i')
  .first()
  .innerText();

const seatsAfterBooking = Number(
  seatTextAfter.match(/\d+/)[0]
);

console.log('Seats after booking:', seatsAfterBooking);

// Verify inventory reduced by 1
expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1);
console.log ('Booking successful.Seats reduced from '+seatsBeforeBooking+' to '+seatsAfterBooking+'.');

});
  

