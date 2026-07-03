import { chromium, test } from '@playwright/test'; 
//to improt chromium browser from playwright
/*test is a function which is used to define a test case in playwright. It takes two arguments, 
the first argument is the name of the test case and the second argument is an async function which contains the test steps.*/

test("launchWeb", async () => {
    const browser= await chromium.launch({ channel : 'msedge', headless: false }); //chromium.launch() is a method that launches a new instance of the Chromium browser. 
    //The headless option is set to false, which means that the browser will be launched in a visible window.    
    const context =await browser.newContext(); //browser.newContext() is a method that creates a new browser context. A browser context is an isolated environment in which you can run your tests. 
    //Each context has its own cookies, local storage, and cache. This allows you to run multiple tests in parallel without interfering with each other.
    const page = await context.newPage(); //context.newPage() is a method that creates a new page in the browser context. A page is a single tab in the browser. 
    //You can use the page object to interact with the web page, such as clicking buttons, filling out forms, and taking screenshots.

    await page.goto("https://www.flipkart.com/"); //page.goto() is a method that navigates the page to a specified URL. In this case, it navigates to the Flipkart website.

    const Title = await page.title(); //page.title() is a method that retrieves the title of the current page. 
    // The title is the text that appears in the browser's title bar or tab.
    console.log("Title of the page is : " + Title);  //The title of the page is printed to the console using console.log().

    const URL = page.url(); //page.url() is a method that retrieves the current URL of the page.
    console.log("URL of the page is : " + URL); //The URL of the page is printed to the console using console.log().

    await browser.close(); //browser.close() is a method that closes the browser instance. This is important to free up system resources and ensure that the test environment is clean for the next test case.
});
