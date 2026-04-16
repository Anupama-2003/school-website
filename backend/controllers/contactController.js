const Contact = require('../models/Contact');
const sendMail = require('../config/mailer');

exports.createContact = async (req, res, next) => {
  try {
    const { name, email, phone, subject, enquiryType, message } = req.body;

    const contact = await Contact.create({ name, email, phone, subject, enquiryType, message });

    // 1. Notify admin
    await sendMail(
      process.env.MAIL_USER,
      `📬 New Enquiry: ${subject}`,
      `
      <div style="font-family:sans-serif;max-width:600px;margin:auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px">
        <h2 style="color:#1e40af;margin-bottom:4px">New Contact Enquiry</h2>
        <p style="color:#6b7280;font-size:13px;margin-top:0">Received on ${new Date().toLocaleString()}</p>
        <table style="width:100%;border-collapse:collapse;margin:16px 0">
          <tr style="background:#f3f4f6"><td style="padding:10px;font-weight:bold;width:140px">Name</td><td style="padding:10px">${name}</td></tr>
          <tr><td style="padding:10px;font-weight:bold">Email</td><td style="padding:10px"><a href="mailto:${email}">${email}</a></td></tr>
          <tr style="background:#f3f4f6"><td style="padding:10px;font-weight:bold">Phone</td><td style="padding:10px">${phone || 'Not provided'}</td></tr>
          <tr><td style="padding:10px;font-weight:bold">Enquiry Type</td><td style="padding:10px">${enquiryType}</td></tr>
          <tr style="background:#f3f4f6"><td style="padding:10px;font-weight:bold">Subject</td><td style="padding:10px">${subject}</td></tr>
          <tr><td style="padding:10px;font-weight:bold;vertical-align:top">Message</td><td style="padding:10px">${message}</td></tr>
        </table>
        <a href="mailto:${email}" style="background:#1e40af;color:white;padding:10px 24px;border-radius:8px;text-decoration:none;font-weight:bold;display:inline-block">
          Reply to ${name}
        </a>
      </div>
      `
    );

    // 2. Confirmation to sender
    await sendMail(
      email,
      'We received your message – Aionpixel School',
      `
      <div style="font-family:sans-serif;max-width:600px;margin:auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px">
        <h2 style="color:#1e40af">BrightFuture School</h2>
        <p>Dear <strong>${name}</strong>,</p>
        <p>Thank you for reaching out to us. We have received your enquiry and will get back to you within <strong>1–2 business days</strong>.</p>
        <div style="background:#f3f4f6;border-radius:8px;padding:16px;margin:16px 0">
          <p style="margin:0 0 6px"><strong>Subject:</strong> ${subject}</p>
          <p style="margin:0 0 6px"><strong>Enquiry Type:</strong> ${enquiryType}</p>
          <p style="margin:0;color:#6b7280;font-size:13px">"${message}"</p>
        </div>
        <p>If your matter is urgent, please call us at <strong>+1 234 567 8900</strong>.</p>
        <p style="color:#6b7280;font-size:13px;margin-top:24px">Aionpixel School | info@aionpixel.edu | 123 School Lane, City</p>
      </div>
      `
    );

    res.status(201).json({ success: true, message: 'Enquiry submitted successfully. Confirmation email sent.', data: contact });
  } catch (err) { next(err); }
};

exports.getAllContacts = async (req, res, next) => {
  try {
    const { status, enquiryType } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (enquiryType) filter.enquiryType = enquiryType;
    const contacts = await Contact.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, total: contacts.length, data: contacts });
  } catch (err) { next(err); }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!contact) return res.status(404).json({ success: false, message: 'Enquiry not found' });
    res.json({ success: true, data: contact });
  } catch (err) { next(err); }
};
