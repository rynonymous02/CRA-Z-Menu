# Google Apps Script Deployment Instructions

## How to deploy your checkout script:

1. Go to [Google Apps Script](https://script.google.com/)
2. Create a new project
3. Copy and paste the content from `code-checkout.gs` file into the script editor
4. Click on the "Deploy" button in the top menu
5. Select "New deployment"
6. Choose "Web app" as the deployment type
7. Set the following options:
   - Execute as: Me
   - Who has access: Anyone (or "Anyone with Google" if you prefer more security)
8. Click "Deploy"
9. Copy the deployment URL that appears
10. Replace "YOUR_DEPLOYMENT_ID" in your `script.js` file with the actual deployment ID from the URL

## Database Structure

The script will save the following data to your Google Spreadsheet:
- Timestamp: When the order was placed
- Products: Formatted as "quantity product_name" (e.g., "2 Es Pisang Creamy, 3 Es Coklat Creamy")
- Total Price: The calculated total price of the order

## Important Notes:
- The deployment URL will look like: `https://script.google.com/macros/s/abcdefghijklmnopqrstuvwxyz/exec`
- Make sure to update the spreadsheet URL in the Google Apps Script if you're using a different spreadsheet
- For security reasons, you might want to restrict access to "Anyone with Google account" instead of "Anyone"
- Test the deployment using the test-checkout.html file before using it in production

## Updating the script.js file:
In your `script.js` file, find this line:
```javascript
const scriptURL = "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec";
```
And replace YOUR_DEPLOYMENT_ID with the actual ID from your deployment URL.