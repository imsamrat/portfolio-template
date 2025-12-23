This project uses EmailJS to send contact form submissions directly to your Gmail.

### HOW TO CONFIGURE EMAIL:
1. Go to https://www.emailjs.com/ and create a FREE account.
2. In the EmailJS Dashboard:
   - **Add Service**: Click "Add New Service" -> Select "Gmail". (Note the Service ID, e.g., `service_xyz`)
   - **Add Template**: Click "Email Templates" -> "Create New Template".
     - In the template, map the variables:
       - Subject: `New Message from Portfolio: {{user_name}}`
       - Content: `{{user_name}} ({{user_email}}) sent a message: {{message}}`
     - Save and note the Template ID (e.g., `template_abc`)
   - **Get Keys**: Go to "Account" (Avatar) -> "Public Key".

3. **Update the Code**:
   - Open `src/components/Contact.jsx`
   - Find lines 14-16:
     ```javascript
     const serviceId = 'YOUR_SERVICE_ID';
     const templateId = 'YOUR_TEMPLATE_ID';
     const publicKey = 'YOUR_PUBLIC_KEY';
     ```
   - Replace with your actual keys.

That's it! Messages will now land in your Gmail.
