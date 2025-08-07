export const pushNotification = (userId, message) => {
  console.log(`Push notification to ${userId}: ${message}`);
};

export const sendEmail = (email, subject, body) => {
  console.log(`Send email to ${email}: ${subject} - ${body}`);
};