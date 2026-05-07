const { test, expect } = require("@playwright/test");
const { request } = require("node:http");
const { text } = require("node:stream/consumers");

const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const API_URL = 'https://api.eventhub.rahulshettyacademy.com/api';
const loginGmail = {
  email: "denisdvoracko@gmail.com",
  password: "Nikolina1607!",
};
const loginYahoo = {
  email: "denisdvoracko@yahoo.com",
  password: "Nikolina1607!",
};

async function Login(page, user) {
  await page.goto(`${BASE_URL}/login`);
  await page.locator("#email").fill(user.email);
  await page.locator("#password").fill(user.password);
  await page.locator('#login-btn').click();
  await expect(page.getByRole('heading', { name: 'Featured Events' })).toContainText('Featured Events');
}

test('Login as yahoo user via Api', async({page ,request}) => {
    const resLoginYahoo = await request.post(
            `${API_URL}/auth/login`,
                {data:{
                    email: "denisdvoracko@yahoo.com",
                    password: "Nikolina1607!",
                    }});
   
    expect(resLoginYahoo.ok()).toBeTruthy();
     const resYahooToken = await resLoginYahoo.json();
     const tokenYahoo = resYahooToken.token;
    console.log(tokenYahoo);
   
//SETP 2
    const getEventCard = await request.get(
        `${API_URL}/events`,
        {headers: {
            Authorization: `Bearer ${tokenYahoo}`},
            'Content-Type': 'application/json'}
    );

    await expect(getEventCard.ok()).toBeTruthy();

    const eventRes = await getEventCard.json();
    const eventId = eventRes.data[0].id;
    console.log(`EventID: ${eventId}`);

    //STEP 3

    const yahooBooking = await request.post(
        `${API_URL}/bookings`,
        {headers: 
            {Authorization: `Bearer ${tokenYahoo}`,
            'Content-Type': 'application/json'},
         data:{
            eventId,
            customerName: 'Denis',
            customerEmail: loginYahoo.email,
            customerPhone: '9999999999',
            quantity: 1,}
        });

        await expect(yahooBooking.ok()).toBeTruthy();
        const bookingId = await yahooBooking.json();
        const yahooBookingId = bookingId.data.id;
        console.log(`BookingID:${yahooBookingId}`);

        //step 4 
        await Login(page, loginGmail);
        await page.goto(`${BASE_URL}/bookings/${yahooBookingId}`,{
           waitUntil: 'networkidle' 
        });

        await page.pause();
        await expect(page.getByText('Access Denied')).toBeVisible();
        await expect(page.getByText('You are not authorized ')).toBeVisible();
});
