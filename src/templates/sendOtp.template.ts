export const sendOtpTemplate = (email: string, otp: string) => {
  return `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>Verifikasi Email - Tiket Eventku</title>
    <style>
      body {
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        background-color: #f5f5f5;
        margin: 0;
        padding: 0;
      }

      .container {
        max-width: 600px;
        margin: 40px auto;
        background-color: #ffffff;
        padding: 32px;
        border-radius: 12px;
        box-shadow: 0 4px 16px rgba(0,0,0,0.08);
      }

      .logo {
        text-align: center;
        margin-bottom: 24px;
      }

      .logo img {
        height: 60px;
        border-radius: 8px;
      }

      h1 {
        color: #111827;
        font-size: 22px;
        text-align: center;
      }

      p {
        color: #374151;
        font-size: 16px;
        line-height: 1.6;
      }

      .otp-box {
        display: inline-block;
        background-color: #eef2ff;
        border: 1px solid #c7d2fe;
        color: #4f46e5;
        font-weight: bold;
        font-size: 24px;
        letter-spacing: 4px;
        padding: 12px 24px;
        border-radius: 8px;
        margin: 20px 0;
      }

      .footer {
        text-align: center;
        color: #9ca3af;
        font-size: 12px;
        margin-top: 32px;
      }

      @media (max-width: 600px) {
        .container {
          padding: 20px;
        }
      }
    </style>
  </head>

  <body>
    <div class="container">
      <div class="logo">
        <img src="https://images.pexels.com/photos/7031723/pexels-photo-7031723.jpeg" alt="Tiket Eventku" />
      </div>

      <h1>Verifikasi Email Kamu</h1>

      <p>Hai <strong>${email}</strong>,</p>
      <p>Terima kasih sudah mendaftar di <strong>Tiket Eventku</strong>! Untuk menyelesaikan proses pendaftaran, silakan gunakan kode OTP di bawah ini:</p>

      <div style="text-align: center;">
        <div class="otp-box">${otp}</div>
      </div>

      <p>Kode ini hanya berlaku selama <strong>5 menit</strong>. Jangan bagikan kode ini kepada siapa pun.</p>

      <p>Salam hangat,<br/>Tim <strong>Tiket Eventku</strong></p>

      <div class="footer">
        &copy; ${new Date().getFullYear()} Tiket Eventku. All rights reserved.
      </div>
    </div>
  </body>
</html>`;
};
