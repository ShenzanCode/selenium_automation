const { Builder, Browser, By, Key, until } = require('selenium-webdriver');
const fs = require('fs');

(async function example() {
  let driver = await new Builder().forBrowser(Browser.CHROME).build();
  try {
    let query = "laptop";
    let file=0;
    await driver.get(`https://www.amazon.com/s?k=${query}&ref=nb_sb_noss`);

    // Wait until product cards are loaded
    await driver.wait(until.elementsLocated(By.className("puis-card-container")), 10000);

    let elements = await driver.findElements(By.className("puis-card-container"));

    console.log(`Found ${elements.length} products`);

    let index = 1;
    for (const element of elements) {
        console.log(`\n--- Product ${index} ---`);
        
        // Get product image
        try {
            const imageElement = await element.findElement(By.css("img.s-image"));
            const imageUrl = await imageElement.getAttribute("src");
            console.log(`Image URL: ${imageUrl}`);
        } catch (e) {
            console.log("Could not find image");
        }
        // Get product title
        try {
            const titleElement = await element.findElement(By.css("h2 a span"));
            const title = await titleElement.getText();
            console.log(`Title: ${title}`);
            
            // Get product link
            const link = await titleElement.getAttribute("href");
            console.log(`Product URL: ${link}`);
        } catch (e) {
            console.log("Could not find title/link");
        }

        // Get price
        try {
            const priceWhole = await element.findElement(By.className("a-price-whole")).getText();
            const priceFraction = await element.findElement(By.className("a-price-fraction")).getText();
            console.log(`Price: $${priceWhole}.${priceFraction}`);
        } catch (e) {
            console.log("Price not available");
        }

        // Get rating
        try {
            const rating = await element.findElement(By.css("[class*='a-star-']")).getAttribute("class");
            const ratingText = await element.findElement(By.css("[class*='a-star-'] + span")).getText();
            console.log(`Rating: ${ratingText}`);
        } catch (e) {
            console.log("Rating not available");
        }

        // Check if item has Prime shipping
        try {
            const primeElement = await element.findElement(By.css("[aria-label*='Prime']"));
            console.log("Prime Shipping: Yes");
        } catch (e) {
            console.log("Prime Shipping: No");
        }
        // Get product description
        try {
            const descriptionElement = await element.findElement(By.css(".a-row.a-size-base.a-color-secondary"));
            const description = await descriptionElement.getText();
            console.log(`Description: ${description}`);
        } catch (e) {
            console.log("Description not available");
        }
        // Save to files if needed
        fs.writeFileSync(`item_${index}.txt`, await element.getText());
        const html = await element.getAttribute('outerHTML');
        fs.writeFileSync(`item_${index}.html`, html);

        index++;
    }

    await driver.sleep(3000);
  } catch (err) {
    console.error("Error:", err);
  } finally {
    await driver.quit();
  }
})();
