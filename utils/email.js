const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendLoginNotification = async (userEmail) => {
  try {
    const info = await transporter.sendMail({
      from: `"Diamond Inventory" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: "Successful Login",
      text: "You have successfully logged into your Diamond Inventory account.",
      html: "<b>You have successfully logged into your Diamond Inventory account.</b>",
    });

    console.log("Message sent: %s", info.messageId);
  } catch (error) {
    console.error("Error sending email:", error);
  }
};

const sendDiamondAddedNotification = async (diamond) => {
  try {
    const info = await transporter.sendMail({
      from: `"Diamond Inventory" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: "New Diamond Added",
      text: `A new diamond has been added to the inventory: ${JSON.stringify(diamond)}`,
      html: `<b>A new diamond has been added to the inventory:</b><pre>${JSON.stringify(diamond, null, 2)}</pre>`,
    });

    console.log("Message sent: %s", info.messageId);
  } catch (error) {
    console.error("Error sending email:", error);
  }
}

const sendDiamondUpdatedNotification = async (diamond) => {
  try {
    const info = await transporter.sendMail({
      from: `"Diamond Inventory" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: "Diamond Updated",
      text: `A diamond has been updated in the inventory: ${JSON.stringify(diamond)}`,
      html: `<b>A diamond has been updated in the inventory:</b><pre>${JSON.stringify(diamond, null, 2)}</pre>`,
    });

    console.log("Message sent: %s", info.messageId);
  } catch (error) {
    console.error("Error sending email:", error);
  }
}

const sendDiamondDeletedNotification = async (diamond) => {
  try {
    const info = await transporter.sendMail({
      from: `"Diamond Inventory" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: "Diamond Deleted",
      text: `A diamond has been deleted from the inventory: ${JSON.stringify(diamond)}`,
      html: `<b>A diamond has been deleted from the inventory:</b><pre>${JSON.stringify(diamond, null, 2)}</pre>`,
    });

    console.log("Message sent: %s", info.messageId);
  } catch (error) {
    console.error("Error sending email:", error);
  }
}

module.exports = { sendLoginNotification, sendDiamondAddedNotification, sendDiamondUpdatedNotification, sendDiamondDeletedNotification };
