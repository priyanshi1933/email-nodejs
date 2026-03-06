const express = require("express");
const app = express();
const nodemailer = require("nodemailer");
const path=require("path");
const port = 3001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: "pd.opash@gmail.com",
    pass: "eupphrlfmsvlqjrb",
  },
});

app.post("/send-email", async (req, res) => {
  const { to, subject, text } = req.body;
  try {
    const info = await transporter.sendMail({
      from: '"Priyanshi Danecha" <pd.opash@gmail.com>',
      to: to,
      subject: subject,
      text: text,
      attachments:[
        {
            filename:'data.pdf',
            path:path.join(__dirname,'files','data.pdf')
        },
      ]
    });
    res.json({ message: "Email Send Successfully", info });
  } catch (error) {
    res.status(500).json({ message: "Failed to send email", error });
  }
});

app.get("/", (req, res) => {
  res.render("mailpage");
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
