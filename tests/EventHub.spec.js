const {test, expect} = require('@playwright/test');

test('start of testing', async({page}) => {
    const BASE_URL = 'https://eventhub.rahulshettyacademy.com';
    await page.goto(' https://eventhub.rahulshettyacademy.com');
    await page.getByPlaceholder("you@email.com").fill('denisdvoracko@gmail.com');
    await page.getByLabel('Password').fill('Nikolina1607!');
    await page.locator('#login-btn').click();

    await expect(page.locator('.items-end h2')).toBeVisible();

    //step2

    await page.getByRole('button',{name:'Admin'}).click();
    await page.getByRole('navigation').getByRole('link',{name:'Manage Events'}).click();

    const testEvent = Date.now();
    const date = new Date(testEvent);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    const minutes = date.getMinutes();
    const hours = date.getHours();
 
    await page.locator('#event-title-input').fill('Djenka');
    await page.getByPlaceholder('Describe the event…').fill('Test Event');
    await page.locator('#city').fill('Subotica');
    await page.getByLabel('Venue').fill('Denis, Starine Novaka 11');

    await page.getByRole('textbox',{name:'Event Date & Time'}).fill('2026-04-15T10:00');
    await page.locator('[id="price-($)"]').fill('99');
    await page.locator('#total-seats').fill('50');

    await page.locator("#add-event-btn").click();
    await page.waitForTimeout(2000);
    await expect(page.getByText('Event created!')).toBeVisible();
    
    //step3

    await page.locator('#nav-events').click();

    const cards = page.locator('[data-testid="event-card"] h3');
    await expect(cards.first()).toBeVisible();
    const titleCards = await cards.allTextContents();
    console.log(titleCards);

    const eventCard = page.locator('[data-testid="event-card"]').filter({hasText: 'Djenka'}).first();
    await expect(eventCard).toBeVisible({timeout: 5000});

    const seats = await eventCard.locator('.text-xs.text-emerald-600').textContent();
    console.log(`Seats before booking:${seats}`);

    //Step 4
   const bookCard = page.locator('[data-testid="event-card"]').filter({hasText:'Djenka'}).first();
   await bookCard.getByTestId('book-now-btn').click();

   //step 5
   const tiketCount = page.locator('#ticket-count')
   await expect(tiketCount).toHaveText('1');

   await page.locator('#customerName').fill('Denis Dvoracko');
   await page.locator('#customer-email').fill('denisdvoracko@gamil.com');
   await page.locator('#phone').fill('+91 98765 43210');
   await page.locator('.confirm-booking-btn').click();

   //step 6
   await expect(page.locator('.booking-ref')).toBeVisible();

   const textInner = await page.locator('.booking-ref').innerText();
   const trimedText = textInner.trim();
   console.log(`booking ref:${trimedText}`);

   //step 7
   await page.getByRole('button',{name:'View My Bookings'}).click();
   await expect(page).toHaveURL(`${BASE_URL}/bookings`);

   const bookedCards =  page.locator('#booking-card');
   await expect(bookedCards.first()).toBeVisible();

   const refCards= page.locator('#booking-card').locator('.booking-ref');
   const refcounts = await refCards.count();

   for(let i=0; i<refcounts; i++) 
   {
    const locator = refCards.nth(i);
    const refText = (await locator.textContent()).trim();

    if(refText === trimedText) 
    {
        await expect(locator).toBeVisible();
        console.log(refText);
        await expect(locator).toHaveText(trimedText);
    }
   }

   //step 8
   await page.locator('#nav-events').click();
   await expect(page.locator('#event-card').first()).toBeVisible();

   await expect(eventCard).toBeVisible({timeout: 2000});
    const seatsAfterBookingText = await eventCard.locator('.text-xs.text-emerald-600').textContent();
    const seatsAfterBooking = seatsAfterBookingText ? parseInt(seatsAfterBookingText.match(/\d+/)[0], 10) : 0;
    await expect(seatsAfterBooking).toBe(seats - 1);

  
    // await page.pause();
})