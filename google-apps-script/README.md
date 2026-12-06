# Google Sheet enquiry endpoint

`Code.gs` is configured for the supplied Good Vision Events Management sheet:

`1IbbxiJ74IurJxWIXFHS1RsnHWTj4OhtHN2AXwE-EVhw`

## One-time setup

1. Open the spreadsheet and go to **Extensions → Apps Script**.
2. Paste the contents of `Code.gs` into the Apps Script editor and save it.
3. Select **Deploy → New deployment**.
4. Choose **Web app**.
5. Set **Execute as** to **Me** and **Who has access** to **Anyone**.
6. Deploy, authorize the script, and copy the web-app URL ending in `/exec`.
7. Put that URL in the project `.env` file:

```env
VITE_ENQUIRY_ENDPOINT=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

8. Rebuild and redeploy the website.

The first sheet tab receives a header row automatically when it is empty. Every valid form submission appends one row with timestamp, contact details, event information, budget, and requirements.
