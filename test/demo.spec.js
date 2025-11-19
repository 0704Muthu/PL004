import { test,expect } from '@playwright/test';

test.only('validation', async ({ page }) => {
  await page.goto('https://www.instagram.com');
  //Static Wait
  await page.waitForTimeout(5000);
  
});


test('validation1', async ({ page }) => {
  await page.goto('https://www.amazon.in');
  await page.waitForTimeout(5000);
  var title = await page.title();
  expect(page.url()).toBe("https://www.amazon.in/");
  expect(title).toBe("Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in");
});

test('Locators', async ({ page }) => {
  await page.goto('https://www.facebook.com');

  const fb = await page.locator('//h2[@class="_8eso"]');
  console.log("Facebook heading text: " + await fb.innerText());

  const email =await page.locator('//input[@id="email"]');
  console.log("Email attribute value: " + await email.getAttribute("name"));  
  await email.fill("Greens");
  await page.waitForTimeout(2000);

  //input[@id="pass"]
  await page.locator('//input[@id="pass"]').fill("Greens");
  await page.waitForTimeout(2000);

  //button[@name="login"]
  const loginButton = await page.locator('//button[@name="login"]');
  console.log("Login button is displayed: " + await loginButton.isVisible());
  console.log("Login button is enabled: " + await loginButton.isEnabled());
  console.log("Login button text: " + await loginButton.innerText());
  await loginButton.click();
  
  await page.waitForTimeout(5000);
  // webelement methods
  //innertext(),isenabled(),isvisible(),getattribute()  

});

test('dropdown', async ({ page }) => {
 await page.goto('https://www.letcode.in/dropdowns');
 const fruits = await page.locator('#fruits');
 console.log("Fruits dropdown is displayed: " + await fruits.isVisible());
 console.log("Fruits dropdown is enabled: " + await fruits.isEnabled());
 //select by index
 await fruits.selectOption({index:2});
 await page.waitForTimeout(2000);

});

test('allElementtext', async ({ page }) => {
  await page.goto('https://www.amazon.in/');

  const mobile= await page.locator("//a[text()='Mobiles']");
  console.log("Mobile link is displayed: " + await mobile.isVisible());
  console.log("Mobile link is enabled: " + await mobile.isEnabled());
  await mobile.click();

  await page.locator("//span[text()='Mobile Broadband Devices']").click();
  const data = page.locator("//div[@class='a-section octopus-pc-asin-title']");
  await data.first().waitFor();
  const totalCount = await data.count();
  console.log("Total count of mobiles: " + totalCount);
  const allTexts = await data.allInnerTexts();
  console.log(allTexts);

  await page.waitForTimeout(6000);

});


test('screenshot', async ({ page }) => {
  //await page.goto('https://www.amazon.in/');
  //await page.waitForTimeout(6000);
  // full page screenshot
  //await page.screenshot({path:'amazon.png',fullPage:true});
  //viewport screenshot
  //await page.screenshot({path:'amazon_viewport.png'});
  //element screenshot
  //const logo = await page.locator('#nav-logo-sprites');
  //await logo.screenshot({path:'C:\\Users\\kutty\\Documents\\playwrightTestingPl\\screenshots\\amazon_logo.png'});

  //flipkart full page screenshot
  await page.goto('https://www.bigbasket.com/');
  await page.waitForTimeout(6000);
  await page.screenshot({path:'C:\\Users\\kutty\\Documents\\playwrightTestingPl\\screenshots\\bigbasket.png',fullPage:true});
});

test('Frame', async ({ page }) => {
  await page.goto('https://letcode.in/frame');
  //outer frame
  const outer = page.frameLocator('#firstFr');

  await outer.locator('//input[@name="fname"]').fill('Greens');
  
  await page.waitForTimeout(2000);
  //outer frame
  const inner = outer.frameLocator('//iframe[@src="innerframe"]');

  await inner.locator('//input[@name="email"]').fill('GreensAvadi@gmail.com');

  await page.waitForTimeout(2000);
  
  await outer.locator('//input[@name="lname"]').fill('Technology');


 

});





test('MouseAction', async ({ page }) => {
  await page.goto('https://www.amazon.in/');

  // Right-click on "Mobiles" tab
  // await page.locator('a[data-csa-c-content-id="nav_cs_mobiles"]').click({ button: 'right' });

  await page.mouse.move(200,300);

  await page.mouse.down({button:'right'});

  await page.waitForTimeout(6000);
});

// windows handling


test('WindowHandling', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.getByRole('link', { name: 'Mobiles' }).click({
    button: 'right'
  });

  await page.waitForTimeout(6000);
  await page.getByRole('link', { name: 'Today\'s Deals' }).click({
    button: 'right'
  });
  await page.keyboard.down('Control');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(6000);
  await page2.goto('https://www.amazon.in/deals?ref_=nav_cs_gb');
  await page.waitForTimeout(6000);
  await page1.getByRole('link', { name: 'Mobile Accessories' }).click();
  await page1.getByRole('link', { name: 'OnePlus Bullets Z2 Bluetooth' }).click();
  await page1.goto('https://www.amazon.in/Oneplus-Bluetooth-Wireless-Earphones-Bombastic/dp/B09TVVGXWS/ref=s9_acsd_al_ot_c2_x_0_t?_encoding=UTF8&pf_rd_m=A21TJRUUN4KGV&pf_rd_s=merchandised-search-6&pf_rd_r=6EW5GZ8A8K0Q4N2M1W5C&pf_rd_p=2ef914cc-0faa-4911-8cfc-bddf081f0dc6&pf_rd_t=&pf_rd_i=1389402031&th=1');
});

//cucumber framework
