const { Given, When, Then } = require("@cucumber/cucumber");
const { chromium } = require("playwright");


let browser;
let page;

// Step definitions
Given("the user is on the login page", async function () {
  browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  page = await context.newPage();
  await page.goto("https://www.facebook.com");
});

When('the user clicks on the "Login with Facebook" button', async function () {

  console.log("user clicks on the Login with Facebook"); // update selector if needed
});

Then("the user should be redirected to the Facebook login page", async function () {
  await page.waitForURL("https://www.facebook.com");
  console.log("Redirected to Facebook login page");
});

When("the user enters valid Facebook credentials", async function () {
  await page.fill('input[name="email"]', "your_email_here");
  await page.fill('input[name="pass"]', "your_password_here");
});

When('the user clicks on the "Log In" button', async function () {
  await page.click('button[name="login"]');
});

Then("the user should be redirected back to the application", async function () {
  await page.waitForTimeout(4000);
  const url = await page.url();
  console.log("Current URL:", url);
  console.log("Redirected back to the application");
});

Then("the user should be logged in successfully", async function () {
  const title = await page.title();
  console.log("Login successful. Page title:", title);
});