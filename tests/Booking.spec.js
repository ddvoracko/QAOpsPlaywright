import {test,expect} from '@playwright/test';
import console from 'node:console';

test('Single ticket booking is eligible for refund', async({page}) => {
    const BASE_URL = 'https://eventhub.rahulshettyacademy.com';
    await page.goto(BASE_URL);
    await page.locator('#email').fill('denisdvoracko@gmail.com');
    await page.locator('#password').fill('Nikolina1607!');
    await page.locator('#login-btn').click();

    await page.locator('#nav-events').click();
    const firstCard = page.locator('[data-testid="event-card"]').first()
    await expect(firstCard).toBeVisible();
    await firstCard.locator('[data-testid="book-now-btn"]').click();
    await page.locator('#customerName').fill('Denis Dvoracko');
    await page.locator('#customer-email').fill('denisdvoracko@gmail.com');
    await page.locator('#phone').fill('+91 98765 43210');
    await page.locator('.confirm-booking-btn').click();

    await page.locator('#nav-bookings').click();
    await expect(page).toHaveURL(`${BASE_URL}/bookings`);
    await page.locator('#booking-card').first().locator('.border-gray-300').click();
    const textBookingInfo= page.locator('.text-base',{hasText:"Booking Information"})
    await expect(textBookingInfo).toHaveText('Booking Information');

    const bookingRef= await page.locator('.font-mono').first().textContent();
    console.log(`Refe booking num:${bookingRef}`);
    const eventTitle = await page.locator('.text-2xl').textContent();
    console.log(`Title booked event: ${eventTitle}`);
    const firstLetterB = bookingRef.trim().charAt(0);
    const firstLetterT = eventTitle.trim().charAt(0);
    await expect(firstLetterB).toBe(firstLetterT);

    await page.locator('#check-refund-btn').click();
    await expect(page.locator('#refund-spinner')).toBeVisible();
    await expect(page.locator('#refund-spinner')).not.toBeVisible({timeout: 6000});

    await expect(page.locator('#refund-result')).toBeVisible();
    await expect(page.locator('#refund-result')).toContainText('Eligible');
    await expect(page.locator('#refund-result')).toContainText(' Single-ticket bookings qualify for a full refund.');
})