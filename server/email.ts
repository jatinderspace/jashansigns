// Resend email integration
import { Resend } from 'resend';

let connectionSettings: any;

async function getCredentials() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=resend',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  if (!connectionSettings || (!connectionSettings.settings.api_key)) {
    throw new Error('Resend not connected');
  }
  return {
    apiKey: connectionSettings.settings.api_key, 
    fromEmail: connectionSettings.settings.from_email
  };
}

// Get fresh Resend client (tokens expire, don't cache)
async function getResendClient() {
  const { apiKey, fromEmail } = await getCredentials();
  return {
    client: new Resend(apiKey),
    // Use Resend's verified testing email since custom domains need verification
    // The fromEmail from connection may be a gmail which isn't verified
    fromEmail: 'JASHAN SIGNS <onboarding@resend.dev>'
  };
}

export async function sendEmail(
  toEmail: string,
  subject: string,
  htmlContent: string
): Promise<boolean> {
  try {
    const { client, fromEmail } = await getResendClient();
    
    console.log(`Attempting to send email to ${toEmail} from ${fromEmail}`);
    
    const result = await client.emails.send({
      from: fromEmail,
      to: toEmail,
      subject,
      html: htmlContent
    });

    if (result.error) {
      console.error("Resend email error:", result.error);
      return false;
    }

    console.log("Email sent successfully via Resend to", toEmail, "- ID:", result.data?.id);
    return true;
  } catch (error) {
    console.error("Failed to send email via Resend:", error);
    return false;
  }
}
