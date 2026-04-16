const Admission = require('../models/Admission');
const sendMail = require('../config/mailer');

exports.createAdmission = async (req, res, next) => {
  try {
    const { studentName, parentName, email, phone, class: cls, location } = req.body;

    const admission = await Admission.create({ studentName, parentName, email, phone, class: cls, location });

    // Send confirmation email to parent
    await sendMail(
      email,
      'Admission Application Received – Aionpixel School',
      `
      <div style="font-family:sans-serif;max-width:600px;margin:auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px">
        <h2 style="color:#1e40af">Aionpixel School</h2>
        <p>Dear <strong>${parentName}</strong>,</p>
        <p>Thank you for submitting an admission application for <strong>${studentName}</strong>. We have received your application and our admissions team will review it shortly.</p>
        <table style="width:100%;border-collapse:collapse;margin:20px 0">
          <tr style="background:#f3f4f6"><td style="padding:10px;font-weight:bold">Student Name</td><td style="padding:10px">${studentName}</td></tr>
          <tr><td style="padding:10px;font-weight:bold">Class Applied</td><td style="padding:10px">${cls}</td></tr>
          <tr style="background:#f3f4f6"><td style="padding:10px;font-weight:bold">Phone</td><td style="padding:10px">${phone}</td></tr>
          <tr><td style="padding:10px;font-weight:bold">Location</td><td style="padding:10px">${location}</td></tr>
          <tr style="background:#f3f4f6"><td style="padding:10px;font-weight:bold">Status</td><td style="padding:10px;color:#d97706;font-weight:bold">Pending Review</td></tr>
        </table>
        <p>We will contact you within <strong>3–5 business days</strong>.</p>
        <p style="color:#6b7280;font-size:13px">Aionpixel School | info@aionpixel.edu | +1 234 567 8900</p>
      </div>
      `
    );

    res.status(201).json({ success: true, message: 'Application submitted! Confirmation email sent.', data: admission });
  } catch (err) { next(err); }
};

exports.getAllAdmissions = async (req, res, next) => {
  try {
    const admissions = await Admission.find().sort({ createdAt: -1 });
    res.json({ success: true, data: admissions });
  } catch (err) { next(err); }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const admission = await Admission.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!admission) return res.status(404).json({ success: false, message: 'Application not found' });
    res.json({ success: true, data: admission });
  } catch (err) { next(err); }
};
