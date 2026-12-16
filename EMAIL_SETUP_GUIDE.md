# Email Setup Guide - Direct Email Sending

Your contact form will send emails **directly** without opening any email app. Follow these simple steps:

## Step 1: Get Your Access Key (Takes 2 minutes)

1. Go to: **https://web3forms.com/**
2. Enter your email: **pranavkapratwar106@gmail.com**
3. Click **"Get Access Key"**
4. Check your email inbox (pranavkapratwar106@gmail.com)
5. Copy the **Access Key** from the email (looks like: `abc123-def456-ghi789`)

## Step 2: Update the Code

1. Open file: `js/main.js`
2. Find line ~361: `formData.append('access_key', 'YOUR_WEB3FORMS_ACCESS_KEY');`
3. Replace `YOUR_WEB3FORMS_ACCESS_KEY` with your actual key

**Example:**
```javascript
// Before:
formData.append('access_key', 'YOUR_WEB3FORMS_ACCESS_KEY');

// After:
formData.append('access_key', 'abc123-def456-ghi789');
```

## Step 3: Save and Test!

1. Save the `main.js` file
2. Refresh your portfolio website
3. Fill out the contact form
4. Click **"Send via email"**
5. ✅ Email arrives directly at pranavkapratwar106@gmail.com

## How It Works

- ✅ **100% Free** - 250 emails/month
- ✅ **No registration** needed - just verify your email
- ✅ **Direct sending** - no email app opens
- ✅ **Fast delivery** - emails arrive in seconds
- ✅ **Works everywhere** - all browsers and devices

## What the Email Looks Like

**To:** pranavkapratwar106@gmail.com  
**Subject:** Portfolio Contact from [Name]  
**Body:**
```
Name: Omkar
Email: kapratwarpranav2005@gmail.com
Message: hello i want to talk you
```

## Troubleshooting

**❌ "Failed to send" error?**
- Check if you replaced `YOUR_WEB3FORMS_ACCESS_KEY` with your real key
- Make sure you verified your email (check spam folder)
- Clear browser cache and try again

**❌ Not receiving emails?**
- Check spam/junk folder
- Verify the access key is for pranavkapratwar106@gmail.com
- Make sure you saved the main.js file

**❌ Still not working?**
- Open browser console (F12) and check for errors
- Make sure the access key has no extra spaces

## Need Help?

Web3Forms Docs: https://docs.web3forms.com/

---

**Current Settings:**
- Recipient: pranavkapratwar106@gmail.com
- Monthly limit: 250 emails (free)
- Delivery time: Instant

To change recipient email, update `email` in `js/data.js` file.
