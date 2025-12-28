const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
const PORT = 3000;

// ---------------- MIDDLEWARE ----------------
app.use(cors());
app.use(express.json());

// ---------------- TEST ----------------
app.get("/", (req, res) => {
  res.send("✅ JagdambaTiles backend running");
});

// ---------------- EMAIL SETUP ----------------
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "amankumar829273@gmail.com",
    pass: "ffpl kylv qkhb qgmt"
  }
});

// ---------------- ORDER API ----------------
app.post("/send-order", async (req, res) => {
  try {
    const { name, phone, email, address, items, total, discount, finalTotal } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false });
    }

    const itemsHtml = items.map(i => `
      <li>${i.product} – ${i.quantity} SqFt – ₹${i.cost}</li>
    `).join("");

    await transporter.sendMail({
      from: "JagdambaTiles <amankumar829273@gmail.com>",
      to: "amanmorya878979@gmail.com",
      subject: "📦 New Tile Order",
      html: `
        <h3>Customer: ${name}</h3>
        <p>Phone: ${phone}</p>
        <p>Email: ${email}</p>
        <p>Address: ${address}</p>
        <ul>${itemsHtml}</ul>
        <p>Total: ₹${total}</p>
        <p>Discount: ₹${discount}</p>
        <h3>Final: ₹${finalTotal}</h3>
      `
    });

    await transporter.sendMail({
      from: "JagdambaTiles <amanmorya878979@gmail.com>",
      to: email,
      subject: "🧾 Order Confirmation",
      html: `
        <h2>Thank you ${name}</h2>
        <ul>${itemsHtml}</ul>
        <h3>Final Amount: ₹${finalTotal}</h3>
      `
    });

    res.json({ success: true });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

// ---------------- START ----------------
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
