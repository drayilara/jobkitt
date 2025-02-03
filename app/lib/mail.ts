import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "mail.privateemail.com",
  port: 465,
  secure: true,
  auth: {
    user: "sodiq@jobkitt.com",
    pass: "banqo1600" /*  change this */,
  },
});


export async function sendSignupEmail(to, name) {
  try {
    const greetingName = name ? name : "there";

    const info = await transporter.sendMail({
      from: '"Sodiq" <sodiq@jobkitt.com>',
      to,
      subject: "Welcome to Jobkitt!", 
      html: `<p>Hello ${greetingName},</p><p>Welcome to Jobkitt! We’re excited to have you on board.</p>`, 
    });

    console.log("Info: ", info);
  } catch (error) {
    console.error("Error sending email: ", error);
    throw new Error("Failed to send email.");
  }
}