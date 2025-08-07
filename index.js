// Import required Selenium WebDriver modules
const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

/**
 * This function demonstrates a basic Selenium WebDriver test
 * It performs the following steps:
 * 1. Opens a Chrome browser
 * 2. Navigates to Google.com
 * 3. Waits for 3 seconds to show the page
 * 4. Closes the browser
 */
async function testSelenium() {
    // Declare the driver variable that will control the browser
    let driver;
    
    try {
        // Create a new Chrome browser instance
        // Builder() is a class that helps create new WebDriver instances
        driver = await new Builder()
            .forBrowser('chrome')  // Specify we want to use Chrome
            .build();             // Create the browser instance
        
        // Log the start of our test
        console.log('Opening browser...');
        
        // Navigate to Google.com
        // driver.get() is used to navigate to a specific URL
        await driver.get('https://www.google.com');
        console.log('Successfully opened Google!');
        
        // Wait for 3000 milliseconds (3 seconds) to keep the browser open
        // This allows us to see that the page has loaded correctly
        await driver.sleep(3000);
        
    } catch (error) {
        // If any error occurs during the test, log it to the console
        console.error('An error occurred:', error);
        
    } finally {
        // The finally block ensures the browser is closed even if an error occurs
        if (driver) {
            // quit() closes the browser and ends the WebDriver session
            await driver.quit();
            console.log('Browser closed.');
        }
    }
}

// Execute the test function
testSelenium();
