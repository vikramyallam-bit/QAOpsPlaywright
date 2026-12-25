import {test,expect} from '@playwright/test';

test("Full booking flow with event creation",async({page})=>{

    await page.goto('https://eventhub.rahulshettyacademy.com');
    await page.locator("#email").fill("gopi.guntupalli18@gmail.com");
    await page.locator("#password").fill("Gopi@659");
    await page.getByRole("button",{name:"Sign In"}).click();
    await page.getByText("Browse Events →").isVisible();
    //another time
      await page.getByText("Browse Events →").isVisible();
    await page.locator(".relative button.flex").click();
    //await page.locator("//a[text='Manage Events']").click();
    await page.getByRole('navigation').getByRole('link', { name: 'Manage Events' }).click();
    const eventTitle = `Test Event ${Date.now()}`;
    await page.locator("#event-title-input").fill(eventTitle);
    await page.getByPlaceholder("Describe the event…").fill("This event is about Ai awaraness ");
    await page.locator("#category").selectOption("Conference");
    await page.locator("#city").fill("Hyderabad");
    await page.getByLabel("Venue").fill("SlipRamam ,hyderabad ");
    await page.getByLabel("Event Date & Time").fill("2026-09-30T21:57");
    await page.getByLabel("Price ($)").fill("500");
    await page.getByLabel("Total Seats").fill("200");
    await page.getByLabel("Image URL (optional)").fill("https://ntr.com");
    await page.getByRole("Button",{name:"+ Add Event"}).click();
    await page.getByText("Event created!").isVisible();
   //await page.pause();
   await page.reload();
   await page.waitForLoadState('networkidle');
    const list_events=await page.locator("//*[@id='event-table-row']/td[1]")
    const count=await page.locator("//*[@id='event-table-row']/td[1]").count();
    const table=await page.locator("#event-table-row");
    const rows=await page.locator("#event-table-row").allTextContents();
    console.log(rows);
   /*for(let i=0;i<count;++i)
    {

         if(await table.nth(i).locator('td').nth(1).getByText()===eventTitle)
         {
                 

            await table.nth(i).locator('td').nth(1).click();

         }     
        
   }*/
    //await page.pause();
    await page.getByText("Home").click();
    await page.getByText("Browse Events →").click();
     await page.waitForLoadState('networkidle');
     //await page.waitForTimeout(10000);
     await page.locator("[data-testid='event-card'] h3").first().waitFor();
    const eventsname=await page.locator("[data-testid='event-card'] h3").allTextContents();
   
    const eventscount=await page.locator("[data-testid='event-card'] h3").count();
    
    console.log(eventsname);
    console.log(eventscount);
     console.log(eventsname);
    
    for(let i=0;i<eventscount;i++)
    {
          
        if(await page.locator("[data-testid='event-card'] h3").nth(i).textContent()===eventTitle)
        {
             await page.locator("[data-testid='event-card'] h3").nth(i).click();
             break;

        }
    }
     await page.getByPlaceholder("Your full name").waitFor();
     await page.getByLabel("Full Name").fill("Krishna");
     await page.getByLabel("Email").fill("krishna8@gmail.com");
     await page.getByLabel("Phone Number").fill("7546812365");
    await page.getByRole("button",{name:"Confirm Booking"}).click();
    await page.getByText("Booking Confirmed! 🎉").isVisible();

     await page.locator("#nav-events").click();
     await page.waitForLoadState('networkidle');
     await page.waitForTimeout(10000);

     const eventscount1=await page.locator("[data-testid='event-card'] h3").count();
    
    console.log(eventsname);
    console.log(eventscount1);
    
    for(let i=0;i<eventscount1;i++)
    {
          
        if(await page.locator("[data-testid='event-card'] h3").nth(i).textContent()===eventTitle)
        {
            const seatsText = await page.locator('span.text-emerald-600').nth(i).textContent();
            const seats = seatsText.trim().split(" ")[0];
            await expect(seats).toEqual("199");
            break;

        }
    }
    




})