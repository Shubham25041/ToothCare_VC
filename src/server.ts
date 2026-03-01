import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import {join} from 'node:path';
import Database from 'better-sqlite3';
import { Resend } from 'resend';
import twilio from 'twilio';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

// Middleware to parse JSON bodies
app.use(express.json());

// Initialize SQLite Database
const db = new Database('bookings.db');
db.exec(`
  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fullName TEXT NOT NULL,
    phoneNumber TEXT NOT NULL,
    emailAddress TEXT NOT NULL,
    preferredDate TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Lazy initialization for SDKs to prevent crashes if keys are missing
let resendClient: Resend | null = null;
function getResend() {
  if (!resendClient && process.env['RESEND_API_KEY']) {
    resendClient = new Resend(process.env['RESEND_API_KEY']);
  }
  return resendClient;
}

let twilioClient: twilio.Twilio | null = null;
function getTwilio() {
  if (!twilioClient && process.env['TWILIO_ACCOUNT_SID'] && process.env['TWILIO_AUTH_TOKEN']) {
    twilioClient = twilio(process.env['TWILIO_ACCOUNT_SID'], process.env['TWILIO_AUTH_TOKEN']);
  }
  return twilioClient;
}

/**
 * Handle Booking API
 */
app.post('/api/bookings', async (req, res): Promise<void> => {
  try {
    const { fullName, phoneNumber, emailAddress, preferredDate } = req.body;

    if (!fullName || !phoneNumber || !emailAddress || !preferredDate) {
      res.status(400).json({ error: 'All fields are required' });
      return;
    }

    // Insert into database
    const stmt = db.prepare('INSERT INTO bookings (fullName, phoneNumber, emailAddress, preferredDate) VALUES (?, ?, ?, ?)');
    const info = stmt.run(fullName, phoneNumber, emailAddress, preferredDate);
    const bookingId = info.lastInsertRowid;

    const resend = getResend();
    const twilioClient = getTwilio();
    const adminEmail = process.env['ADMIN_EMAIL'] || 'hello@toothcarestudio.com';

    // Format date and time for emails
    let formattedDate = preferredDate;
    try {
      const dateObj = new Date(preferredDate);
      if (!isNaN(dateObj.getTime())) {
        formattedDate = dateObj.toLocaleString('en-GB', {
          day: '2-digit', month: '2-digit', year: 'numeric',
          hour: '2-digit', minute: '2-digit'
        });
      }
    } catch (e) {
      // Ignore parsing errors
    }

    // Send Email Confirmation (if configured)
    if (resend) {
      // To User
      const userEmailResponse = await resend.emails.send({
        from: 'ToothCare Studio <onboarding@resend.dev>', // Use verified domain in production
        to: emailAddress,
        subject: 'Your Smile Consultation is Confirmed',
        html: `<p>Hi ${fullName},</p><p>Thank you for booking a smile consultation with ToothCare Studio. We have received your request for <strong>${formattedDate}</strong>.</p><p>Our team will contact you shortly at ${phoneNumber} to confirm the exact time.</p><p>Best,<br>ToothCare Studio Team</p>`
      });
      
      if (userEmailResponse.error) {
        console.error('Failed to send email to user:', userEmailResponse.error);
      } else {
        console.log(`Confirmation email sent to user: ${emailAddress}`);
      }

      // To Admin
      const adminEmailResponse = await resend.emails.send({
        from: 'ToothCare Studio <onboarding@resend.dev>',
        to: adminEmail,
        subject: 'New Consultation Booking',
        html: `<p>New booking received:</p><ul><li>Name: ${fullName}</li><li>Email: ${emailAddress}</li><li>Phone: ${phoneNumber}</li><li>Date: ${formattedDate}</li></ul>`
      });

      if (adminEmailResponse.error) {
        console.error('Failed to send email to admin:', adminEmailResponse.error);
      } else {
        console.log(`Notification email sent to admin: ${adminEmail}`);
      }
    } else {
      console.log('RESEND_API_KEY is not configured. Skipping email confirmation.');
    }

    // Send SMS Confirmation (if configured)
    if (twilioClient && process.env['TWILIO_PHONE_NUMBER']) {
      try {
        await twilioClient.messages.create({
          body: `Hi ${fullName}, your smile consultation at ToothCare Studio on ${preferredDate} is received. We'll call you shortly to confirm the time!`,
          from: process.env['TWILIO_PHONE_NUMBER'],
          to: phoneNumber
        });
      } catch (smsError) {
        console.error('Failed to send SMS:', smsError);
      }
    }

    let warning;
    if (!resend) {
      warning = 'Booking confirmed, but emails were not sent because RESEND_API_KEY is not configured in the environment variables.';
    }

    res.status(201).json({ success: true, bookingId, message: 'Booking confirmed successfully!', warning });
  } catch (error) {
    console.error('Booking error:', error);
    res.status(500).json({ error: 'An error occurred while processing your booking.' });
  }
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
