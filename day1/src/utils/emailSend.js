import { Resend } from "resend";
import config from "../config/config.js";

const resend = new Resend(config.resendApiKey);

const SendEmail = async ({
  from = "onboarding@resend.dev",
  to,
  subject,
  html,
}) => {

  const { data, error } = await resend.emails.send({
    from,
    to,
    subject,
    html,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

 
// import { Resend } from 'resend';

// const resend = new Resend('re_7t1679cR_Ho31zqj3MG32TE62uvd3qofm');

// resend.emails.send({
//   from: 'onboarding@resend.dev',
//   to: 'sunilkathayat41@gmail.com',
//   subject: 'Hello World',
//   html: '<p>Congrats on sending your <strong>first email</strong>!</p>'
// });

export default SendEmail;
