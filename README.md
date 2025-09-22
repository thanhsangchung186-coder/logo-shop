LogoShop - Demo (VNPay)
=======================

This is a demo e-commerce project for selling logos (static frontend + Node.js backend).
Changed per request:
- Target OS mentioned: **Windows 11**
- Payment gateway: **VNPay** (redirect payment URL & IPN/Return endpoints)

IMPORTANT:
- This demo uses in-memory order storage (NOT for production).
- For production, use a proper DB and secure storage for secrets.
- Replace the VNPay credentials (vnp_TmnCode and vnp_HashSecret) in .env.

Run locally (Windows 11 / any OS with Node.js):
1. Install Node.js LTS (e.g. 18.x or 20.x). On Windows 11 use the official installer from https://nodejs.org
2. In a terminal:
   cd server
   npm install
   npm start
3. Open http://localhost:3000

VNPay notes:
- Use Sandbox: https://sandbox.vnpayment.vn for testing.
- Configure vnp_ReturnUrl and vnp_TmnCode / vnp_HashSecret in your VNPay merchant sandbox.
