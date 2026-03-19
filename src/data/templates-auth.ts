import type { FlowTemplate } from '../types';
import { v4 as uuidv4 } from 'uuid';
function id() { return uuidv4(); }

export const authTemplates: FlowTemplate[] = [
  // #36 — Verification OTP (SecureApp, ecommerce)
  {
    id: id(),
    name: 'Verification OTP',
    description: 'OTP verification flow for new user sign-up with 2FA setup and welcome discount offer.',
    category: 'authentication',
    industry: 'ecommerce',
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: 'Hello! We received a request to verify your account.\n\nYour verification code is: *847293*\n\nPlease enter this code in the app to complete your registration. If you did not request this code, tap the button below to secure your account.',
        header: 'Verification Code',
        footer: 'Code expires in 10 minutes. Do not share this code.',
        buttons: [
          { id: id(), type: 'quick_reply', label: "I Didn't Request This" },
          { id: id(), type: 'quick_reply', label: 'Resend Code' },
        ],
        timestamp: '10:02 AM',
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Resend Code',
        timestamp: '10:03 AM',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: 'Account verified! Welcome to *SecureApp* \u2014 your trusted shopping destination.\n\nYour email and phone number have been confirmed. For enhanced security, we recommend setting up Two-Factor Authentication (2FA) on your account.',
        header: 'Account Verified',
        footer: 'SecureApp — Shop with confidence.',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Set Up 2FA' },
          { id: id(), type: 'cta_url', label: 'Start Shopping', value: 'https://secureapp.example.com/shop' },
        ],
        timestamp: '10:04 AM',
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Set Up 2FA',
        timestamp: '10:05 AM',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Two-Factor Authentication Enabled*\n\nYour account is now fully secured with 2FA. You will receive a verification code each time you log in from a new device.\n\n*Security Summary:*\n\u2022 Email verified\n\u2022 Phone verified\n\u2022 2FA enabled\n\nNew user? Here\'s 20% off your first order: *WELCOME20*\n\nStart exploring thousands of products with fast, secure checkout.',
        header: 'Security Setup Complete',
        footer: 'SecureApp — Your security is our priority.',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Shop Now & Save 20%', value: 'https://secureapp.example.com/shop?promo=WELCOME20' },
        ],
        timestamp: '10:06 AM',
      },
    ],
    businessProfile: {
      name: 'SecureApp',
      avatarUrl: 'https://ui-avatars.com/api/?name=SecureApp&background=4A90D9&color=fff',
      isVerified: true,
    },
  },

  // #37 — Login Code (SecureBank, finance)
  {
    id: id(),
    name: 'Login Code',
    description: 'Login OTP flow with device/location details, session info, and cross-sell for automatic savings.',
    category: 'authentication',
    industry: 'finance',
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: 'A login attempt was detected on your *SecureBank* account.\n\nYour login code is: *529164*\n\n*Device:* Chrome on MacBook Pro\n*Location:* San Francisco, CA\n*IP Address:* 192.168.x.x\n*Time:* March 16, 2026 at 9:45 AM PST\n\nIf this was you, tap *Verify* to continue. If you did not attempt to log in, tap *This Wasn\'t Me* immediately to secure your account.',
        header: 'Login Code',
        footer: 'Never share this code with anyone.',
        buttons: [
          { id: id(), type: 'quick_reply', label: "This Wasn't Me" },
          { id: id(), type: 'quick_reply', label: 'Verify' },
        ],
        timestamp: '9:45 AM',
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Verify',
        timestamp: '9:46 AM',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Login Successful*\n\nYou are now logged in from *Chrome on MacBook Pro*.\n\n*Session Details:*\n\u2022 Session ID: SB-2026-0316-7842\n\u2022 Started: 9:46 AM PST\n\u2022 Location: San Francisco, CA\n\u2022 Expires: 11:46 AM PST\n\nFor faster, more secure access next time, enable biometric login on your device.',
        header: 'Welcome Back',
        footer: 'SecureBank — Protecting your finances 24/7.',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'View Account Summary' },
          { id: id(), type: 'quick_reply', label: 'Enable Biometric Login' },
        ],
        timestamp: '9:46 AM',
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'View Account Summary',
        timestamp: '9:47 AM',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Your Account Summary*\n\nHere are your current balances as of March 16, 2026:\n\n*Savings Account* (****4821)\nBalance: *$12,450.00*\nAPY: 4.25%\n\n*Checking Account* (****7293)\nBalance: *$3,870.55*\nLast Transaction: -$42.50 at Whole Foods\n\n*Fixed Deposit* (****1056)\nBalance: *$25,000.00*\nMaturity: June 15, 2026\nRate: 5.10%\n\n_Total Portfolio: *$41,320.55*_\n\nSet up automatic savings and grow your wealth 3x faster with our *SmartSave* feature \u2014 automatically move spare change from every transaction into your savings.',
        header: 'Account Summary',
        footer: 'SecureBank — Your money, always secure.',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Activate SmartSave', value: 'https://securebank.example.com/smartsave' },
        ],
        timestamp: '9:48 AM',
      },
    ],
    businessProfile: {
      name: 'SecureBank',
      avatarUrl: 'https://ui-avatars.com/api/?name=SecureBank&background=1B5E20&color=fff',
      isVerified: true,
    },
  },

  // #38 — Transaction 2FA (PaySecure, finance)
  {
    id: id(),
    name: 'Transaction 2FA',
    description: 'Two-factor approval for high-value bank transfer with receipt delivery and notification settings.',
    category: 'authentication',
    industry: 'finance',
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: 'A high-value transfer requires your approval.\n\nYour approval code: *391057*\n\n*Transfer Details:*\n\u2022 Amount: *$5,000.00*\n\u2022 Recipient: *John Smith*\n\u2022 Recipient Bank: Chase Bank\n\u2022 Account ending: ****8834\n\u2022 Reference: TXN-20260316-5291\n\u2022 Initiated: March 16, 2026 at 2:30 PM\n\nPlease review the details above carefully. If this transfer is correct, tap *Approve Transfer*. If you did not initiate this transaction, tap *Block Transaction* or call us immediately.',
        header: 'Transaction Approval',
        footer: 'Do not share this code. PaySecure will never ask for your code via call or email.',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Approve Transfer' },
          { id: id(), type: 'quick_reply', label: 'Block Transaction' },
          { id: id(), type: 'cta_phone', label: 'Call Bank', value: '+18005551234' },
        ],
        timestamp: '2:30 PM',
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Approve Transfer',
        timestamp: '2:31 PM',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Transfer Completed Successfully*\n\nYour transfer of *$5,000.00* to *John Smith* has been processed.\n\n*Confirmation Details:*\n\u2022 Reference #: TXN-20260316-5291\n\u2022 Status: Completed\n\u2022 Timestamp: March 16, 2026 at 2:31 PM\n\u2022 Estimated Arrival: 1-2 business days\n\u2022 Remaining Daily Limit: $15,000.00\n\nYou can view your full transaction receipt or adjust your daily transfer limits from your settings.',
        header: 'Transfer Confirmed',
        footer: 'PaySecure — Fast, safe, and reliable transfers.',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View Receipt', value: 'https://paysecure.example.com/receipt/TXN-20260316-5291' },
          { id: id(), type: 'quick_reply', label: 'Set Transfer Limits' },
        ],
        timestamp: '2:31 PM',
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'View Receipt',
        timestamp: '2:32 PM',
      },
      {
        id: id(),
        sender: 'business',
        type: 'document',
        content: 'Here is your official transaction receipt for the transfer of *$5,000.00* to *John Smith*.\n\n*Document:* Transaction_Receipt_TXN-20260316-5291.pdf\n*Size:* 124 KB\n\nThis receipt contains full transaction details including sender and recipient information, timestamps, and authorization codes.\n\nEnable instant notifications for all transactions so you never miss an important update on your account activity.',
        mediaUrl: 'https://paysecure.example.com/documents/Transaction_Receipt_TXN-20260316-5291.pdf',
        mediaType: 'application/pdf',
        header: 'Transaction Receipt',
        footer: 'PaySecure — Keep your records secure.',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Notification Settings', value: 'https://paysecure.example.com/settings/notifications' },
        ],
        timestamp: '2:32 PM',
      },
    ],
    businessProfile: {
      name: 'PaySecure',
      avatarUrl: 'https://ui-avatars.com/api/?name=PaySecure&background=0D47A1&color=fff',
      isVerified: true,
    },
  },
];
