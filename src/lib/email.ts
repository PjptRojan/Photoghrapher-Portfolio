import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: SendEmailParams) {
  try {
    const data = await resend.emails.send({
      from: "Photography Studio <onboarding@resend.dev>",
      to,
      subject,
      html,
    });
    return { success: true, data };
  } catch (error) {
    console.error("Failed to send email:", error);
    return { success: false, error };
  }
}

export function getConfirmationEmailHtml(name: string, eventType: string) {
  return `
    <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #f5f5f5; padding: 40px;">
      <div style="text-align: center; border-bottom: 1px solid #c9a84c; padding-bottom: 20px; margin-bottom: 30px;">
        <h1 style="color: #c9a84c; font-size: 28px; margin: 0;">Thank You, ${name}</h1>
      </div>
      <p style="font-size: 16px; line-height: 1.8; color: #d4d4d4;">
        We've received your inquiry for <strong style="color: #c9a84c;">${eventType}</strong> photography. 
        Our team will review your request and get back to you within 24 hours.
      </p>
      <p style="font-size: 16px; line-height: 1.8; color: #d4d4d4;">
        We're excited about the possibility of capturing your special moments!
      </p>
      <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #333;">
        <p style="color: #666; font-size: 12px;">© Photography Studio. All rights reserved.</p>
      </div>
    </div>
  `;
}

export function getNotificationEmailHtml(
  name: string,
  email: string,
  phone: string | null,
  eventType: string,
  eventDate: string | null,
  message: string
) {
  return `
    <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #f5f5f5; padding: 40px;">
      <div style="text-align: center; border-bottom: 1px solid #c9a84c; padding-bottom: 20px; margin-bottom: 30px;">
        <h1 style="color: #c9a84c; font-size: 28px; margin: 0;">New Inquiry Received</h1>
      </div>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 12px 0; color: #999; width: 120px;">Name</td>
          <td style="padding: 12px 0; color: #f5f5f5;">${name}</td>
        </tr>
        <tr>
          <td style="padding: 12px 0; color: #999;">Email</td>
          <td style="padding: 12px 0; color: #f5f5f5;">${email}</td>
        </tr>
        <tr>
          <td style="padding: 12px 0; color: #999;">Phone</td>
          <td style="padding: 12px 0; color: #f5f5f5;">${phone || "N/A"}</td>
        </tr>
        <tr>
          <td style="padding: 12px 0; color: #999;">Event Type</td>
          <td style="padding: 12px 0; color: #c9a84c;">${eventType}</td>
        </tr>
        <tr>
          <td style="padding: 12px 0; color: #999;">Event Date</td>
          <td style="padding: 12px 0; color: #f5f5f5;">${eventDate || "Not specified"}</td>
        </tr>
      </table>
      <div style="margin-top: 20px; padding: 20px; background: #1a1a1a; border-radius: 8px;">
        <p style="color: #999; margin: 0 0 8px 0;">Message:</p>
        <p style="color: #f5f5f5; margin: 0; line-height: 1.6;">${message}</p>
      </div>
    </div>
  `;
}
