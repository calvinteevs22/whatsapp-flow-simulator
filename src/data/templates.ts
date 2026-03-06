import type { FlowTemplate } from '../types';
import { v4 as uuidv4 } from 'uuid';

function id() { return uuidv4(); }

export const templates: FlowTemplate[] = [
  // MARKETING - E-commerce
  {
    id: id(),
    name: 'Product Launch',
    description: 'Announce a new product with hero image and Shop Now CTA',
    category: 'marketing',
    industry: 'ecommerce',
    businessProfile: { name: 'StyleHub', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'image', content: '🆕 *New Arrival!*\n\nIntroducing the Urban Classic Sneakers - comfort meets style.\n\nAvailable now in 5 colors. Starting at $89.99',
        header: 'NEW COLLECTION', footer: 'Reply STOP to unsubscribe',
        mediaUrl: '', timestamp: '10:30',
        buttons: [
          { id: id(), type: 'cta_url', label: '🛍️ Shop Now', value: 'https://example.com/shop' },
          { id: id(), type: 'quick_reply', label: 'View Colors' },
        ],
      },
      { id: id(), sender: 'user', type: 'text', content: 'View Colors', timestamp: '10:31' },
      {
        id: id(), sender: 'business', type: 'text',
        content: 'Great choice! Our Urban Classic comes in:\n\n⚪ Cloud White\n⚫ Midnight Black\n🔵 Ocean Blue\n🟢 Forest Green\n🔴 Cherry Red\n\nWhich one catches your eye?',
        timestamp: '10:31',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Ocean Blue' },
          { id: id(), type: 'quick_reply', label: 'Midnight Black' },
          { id: id(), type: 'quick_reply', label: 'Cloud White' },
        ],
      },
    ],
  },

  // MARKETING - E-commerce Flash Sale
  {
    id: id(),
    name: 'Flash Sale',
    description: '24-hour sale announcement with urgency-driven messaging',
    category: 'marketing',
    industry: 'ecommerce',
    businessProfile: { name: 'MegaMart', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'image', content: '⚡ *FLASH SALE - 50% OFF EVERYTHING!* ⚡\n\nFor the next 24 hours only!\n\nUse code: FLASH50 at checkout.\nMin. order $25. T&C apply.',
        header: 'FLASH SALE', footer: 'Offer ends at midnight',
        timestamp: '09:00',
        buttons: [
          { id: id(), type: 'cta_url', label: '🛒 Shop Sale', value: 'https://example.com/sale' },
          { id: id(), type: 'quick_reply', label: '📂 Categories' },
          { id: id(), type: 'quick_reply', label: '⏰ Remind Me' },
        ],
      },
      { id: id(), sender: 'user', type: 'text', content: '📂 Categories', timestamp: '09:01' },
      {
        id: id(), sender: 'business', type: 'text',
        content: 'Here are our top sale categories:\n\n👕 Fashion - Up to 60% off\n📱 Electronics - Up to 50% off\n🏠 Home & Living - Up to 45% off\n💄 Beauty - Up to 55% off',
        timestamp: '09:01',
        listSections: [
          {
            title: 'Shop by Category',
            items: [
              { id: id(), title: 'Fashion', description: 'Up to 60% off clothing & accessories' },
              { id: id(), title: 'Electronics', description: 'Up to 50% off gadgets & devices' },
              { id: id(), title: 'Home & Living', description: 'Up to 45% off furniture & decor' },
              { id: id(), title: 'Beauty', description: 'Up to 55% off skincare & makeup' },
            ],
          },
        ],
        listButtonLabel: 'Browse Categories',
      },
    ],
  },

  // MARKETING - Travel
  {
    id: id(),
    name: 'Trip Deal',
    description: 'Destination travel deal with booking CTA',
    category: 'marketing',
    industry: 'travel',
    businessProfile: { name: 'WanderTravel', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'image',
        content: '🌴 *Escape to Bali!*\n\nAll-inclusive package from *$799/person*\n\n✈️ Round-trip flights\n🏨 5-night luxury resort stay\n🍽️ Daily breakfast & dinner\n🏄 Free water sports\n\nLimited spots for Dec 2024!',
        header: 'EXCLUSIVE DEAL', footer: 'Terms & conditions apply',
        timestamp: '11:00',
        buttons: [
          { id: id(), type: 'cta_url', label: '📅 Book Now', value: 'https://example.com/book' },
          { id: id(), type: 'quick_reply', label: 'More Details' },
          { id: id(), type: 'quick_reply', label: 'Other Destinations' },
        ],
      },
    ],
  },

  // MARKETING - Finance
  {
    id: id(),
    name: 'Investment Update',
    description: 'Portfolio performance update with CTA to view details',
    category: 'marketing',
    industry: 'finance',
    businessProfile: { name: 'WealthVault', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'text',
        content: '📈 *Your Portfolio Update*\n\nHi! Your investment portfolio grew *+12.5%* this quarter! 🎉\n\n💰 Total Value: $45,230\n📊 Best Performer: Tech Fund (+18.2%)\n📉 Needs Attention: Bonds (-2.1%)\n\nWant to rebalance or learn more?',
        header: 'Q4 PERFORMANCE', timestamp: '08:00',
        buttons: [
          { id: id(), type: 'cta_url', label: '📊 View Details', value: 'https://example.com/portfolio' },
          { id: id(), type: 'quick_reply', label: 'Rebalance' },
          { id: id(), type: 'quick_reply', label: 'Talk to Advisor' },
        ],
      },
    ],
  },

  // MARKETING - Food
  {
    id: id(),
    name: 'Weekly Menu',
    description: 'Restaurant weekly specials with ordering options',
    category: 'marketing',
    industry: 'food',
    businessProfile: { name: 'Bella Cucina', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'image',
        content: "🍝 *This Week's Specials!*\n\n🥗 Mediterranean Bowl - $12.99\n🍕 Truffle Mushroom Pizza - $16.99\n🥩 Wagyu Steak Plate - $28.99\n🍰 Tiramisu - $8.99\n\nFree delivery on orders over $30! 🛵",
        header: 'WEEKLY SPECIALS', footer: 'Available Mon-Sat, 11am-10pm',
        timestamp: '10:00',
        buttons: [
          { id: id(), type: 'cta_url', label: '🍽️ Order Now', value: 'https://example.com/order' },
          { id: id(), type: 'quick_reply', label: 'Full Menu' },
        ],
      },
    ],
  },

  // MARKETING - Healthcare
  {
    id: id(),
    name: 'Health Tips',
    description: 'Health awareness campaign with checkup booking',
    category: 'marketing',
    industry: 'healthcare',
    businessProfile: { name: 'HealthFirst Clinic', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'text',
        content: '💚 *Stay Healthy This Season!*\n\nDid you know? Regular health checkups can detect 90% of conditions early.\n\n🩺 Annual checkup: $99 (was $149)\n🧪 Full blood panel included\n📋 Personalized health report\n\nSpecial offer valid through this month!',
        timestamp: '09:00',
        buttons: [
          { id: id(), type: 'cta_url', label: '📅 Book Checkup', value: 'https://example.com/book' },
          { id: id(), type: 'quick_reply', label: 'Learn More' },
        ],
      },
    ],
  },

  // MARKETING - Automotive
  {
    id: id(),
    name: 'New Model Launch',
    description: 'New car model announcement with test drive booking',
    category: 'marketing',
    industry: 'automotive',
    businessProfile: { name: 'AutoPrime', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'image',
        content: '🚗 *The All-New Zenith EV is Here!*\n\n⚡ 400-mile range\n🏎️ 0-60 in 3.2 seconds\n🛡️ 5-star safety rating\n💰 Starting from $42,990\n\nBe among the first to experience it!',
        header: 'NEW MODEL', timestamp: '10:00',
        buttons: [
          { id: id(), type: 'cta_url', label: '🚗 Book Test Drive', value: 'https://example.com/test-drive' },
          { id: id(), type: 'quick_reply', label: 'Specs & Features' },
          { id: id(), type: 'quick_reply', label: 'Financing Options' },
        ],
      },
    ],
  },

  // MARKETING - Real Estate
  {
    id: id(),
    name: 'Property Listing',
    description: 'Property listing with visit scheduling',
    category: 'marketing',
    industry: 'realestate',
    businessProfile: { name: 'DreamHome Realty', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'image',
        content: '🏠 *3BR Luxury Apartment in Downtown*\n\n📍 Marina District, San Francisco\n📐 1,850 sq ft\n🛏️ 3 Bed / 2 Bath\n🅿️ 2 Parking spots\n💰 $4,200/month\n\nStunning bay views, modern finishes, gym & pool access.',
        header: 'NEW LISTING', footer: 'Available from Jan 1, 2025',
        timestamp: '14:00',
        buttons: [
          { id: id(), type: 'cta_url', label: '📅 Schedule Visit', value: 'https://example.com/visit' },
          { id: id(), type: 'quick_reply', label: 'More Photos' },
          { id: id(), type: 'quick_reply', label: 'Similar Listings' },
        ],
      },
    ],
  },

  // MARKETING - Education
  {
    id: id(),
    name: 'Course Promo',
    description: 'Online course promotion with registration',
    category: 'marketing',
    industry: 'education',
    businessProfile: { name: 'LearnPro Academy', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'text',
        content: '🎓 *Master Data Science in 12 Weeks!*\n\n📚 What you\'ll learn:\n• Python & SQL fundamentals\n• Machine Learning algorithms\n• Real-world projects\n• Industry certification\n\n👨‍🏫 Led by ex-Google engineers\n💵 Early bird: *$499* (was $899)\n\n⏰ Next cohort starts Jan 15!',
        header: 'NEW COURSE', timestamp: '12:00',
        buttons: [
          { id: id(), type: 'cta_url', label: '📝 Register Now', value: 'https://example.com/register' },
          { id: id(), type: 'quick_reply', label: 'Syllabus' },
          { id: id(), type: 'quick_reply', label: 'Free Preview' },
        ],
      },
    ],
  },

  // UTILITY - E-commerce Order Confirmation
  {
    id: id(),
    name: 'Order Confirmation',
    description: 'Order confirmed → shipping update → delivered flow',
    category: 'utility',
    industry: 'ecommerce',
    businessProfile: { name: 'ShopExpress', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'text',
        content: '✅ *Order Confirmed!*\n\nOrder #SE-78234\n\n📦 Items:\n1x Premium Wireless Headphones - $79.99\n1x Phone Case - $14.99\n\n💰 Total: $94.98\n📍 Delivery to: 123 Main St\n🚚 Estimated: 3-5 business days',
        header: 'ORDER CONFIRMATION', footer: 'Thank you for shopping with us!',
        timestamp: '14:23',
        buttons: [
          { id: id(), type: 'cta_url', label: '📋 View Order', value: 'https://example.com/order/78234' },
          { id: id(), type: 'quick_reply', label: 'Track Package' },
        ],
      },
      {
        id: id(), sender: 'business', type: 'text',
        content: '🚚 *Shipping Update*\n\nYour order #SE-78234 has been shipped!\n\n📦 Carrier: FedEx\n🔢 Tracking: FX928374651\n📍 Status: In transit\n📅 Expected: Tomorrow by 6 PM',
        timestamp: '09:15',
        buttons: [
          { id: id(), type: 'cta_url', label: '📍 Track Shipment', value: 'https://example.com/track' },
        ],
      },
      {
        id: id(), sender: 'business', type: 'text',
        content: '🎉 *Delivered!*\n\nYour order #SE-78234 has been delivered!\n\n📍 Left at: Front door\n📸 Photo confirmation available\n\nWe hope you love your purchase!',
        timestamp: '17:42',
        buttons: [
          { id: id(), type: 'quick_reply', label: '⭐ Rate Order' },
          { id: id(), type: 'quick_reply', label: '🔄 Return Item' },
          { id: id(), type: 'quick_reply', label: '💬 Get Help' },
        ],
      },
    ],
  },

  // UTILITY - Travel Booking
  {
    id: id(),
    name: 'Booking Confirmation',
    description: 'Flight booking → check-in reminder → boarding pass',
    category: 'utility',
    industry: 'travel',
    businessProfile: { name: 'SkyWings Airlines', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'text',
        content: '✈️ *Booking Confirmed!*\n\n🔖 PNR: SW-4829\n\n📅 Dec 20, 2024\n🛫 NYC (JFK) → LAX\n⏰ Departure: 08:30 AM\n💺 Seat: 12A (Window)\n👤 Calvin Tee\n\n✅ 1 checked bag included',
        header: 'FLIGHT BOOKING', timestamp: '15:00',
        buttons: [
          { id: id(), type: 'cta_url', label: '📋 View Booking', value: 'https://example.com/booking' },
          { id: id(), type: 'quick_reply', label: 'Add Services' },
        ],
      },
      {
        id: id(), sender: 'business', type: 'text',
        content: '🔔 *Check-in Open!*\n\nYour flight SW-4829 departs in 24 hours.\n\n📅 Dec 20, 2024 at 08:30 AM\n🛫 JFK → LAX\n\nCheck in now to confirm your seat and save time at the airport.',
        timestamp: '08:30',
        buttons: [
          { id: id(), type: 'cta_url', label: '✅ Check In Now', value: 'https://example.com/checkin' },
          { id: id(), type: 'quick_reply', label: 'Change Seat' },
        ],
      },
      {
        id: id(), sender: 'business', type: 'text',
        content: '🎫 *Boarding Pass Ready!*\n\n👤 Calvin Tee\n✈️ SW-4829 | JFK → LAX\n📅 Dec 20, 2024\n⏰ Gate: B42 | Boarding: 08:00 AM\n💺 Seat: 12A\n\nShow this at security and boarding.',
        timestamp: '09:00',
        buttons: [
          { id: id(), type: 'cta_url', label: '📲 Mobile Boarding Pass', value: 'https://example.com/pass' },
        ],
      },
    ],
  },

  // UTILITY - Finance Transaction Alert
  {
    id: id(),
    name: 'Transaction Alert',
    description: 'Transaction notification with statement access',
    category: 'utility',
    industry: 'finance',
    businessProfile: { name: 'SecureBank', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'text',
        content: '🔔 *Transaction Alert*\n\n💳 $234.50 debited from a/c ****4829\n\n📍 Amazon.com\n📅 Dec 15, 2024 at 2:34 PM\n💰 Available Balance: $3,421.08\n\nIf this wasn\'t you, contact us immediately.',
        header: 'DEBIT ALERT', timestamp: '14:34',
        buttons: [
          { id: id(), type: 'cta_url', label: '📊 View Statement', value: 'https://example.com/statement' },
          { id: id(), type: 'quick_reply', label: '🚫 Not Me' },
          { id: id(), type: 'quick_reply', label: '✅ Looks Good' },
        ],
      },
    ],
  },

  // UTILITY - Healthcare Appointment
  {
    id: id(),
    name: 'Appointment Reminder',
    description: 'Appointment reminder with confirm/reschedule options',
    category: 'utility',
    industry: 'healthcare',
    businessProfile: { name: 'MediCare Plus', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'text',
        content: '📅 *Appointment Reminder*\n\nHi! This is a reminder for your upcoming appointment:\n\n👨‍⚕️ Dr. Sarah Johnson\n🏥 Cardiology - Room 204\n📅 Dec 18, 2024 at 10:30 AM\n📍 MediCare Plus, 456 Health Ave\n\nPlease arrive 15 minutes early with your ID.',
        header: 'APPOINTMENT', timestamp: '09:00',
        buttons: [
          { id: id(), type: 'quick_reply', label: '✅ Confirm' },
          { id: id(), type: 'quick_reply', label: '🔄 Reschedule' },
          { id: id(), type: 'quick_reply', label: '❌ Cancel' },
        ],
      },
      { id: id(), sender: 'user', type: 'text', content: '✅ Confirm', timestamp: '09:02' },
      {
        id: id(), sender: 'business', type: 'text',
        content: "Great! Your appointment is confirmed. ✅\n\nWe'll send you a reminder 1 hour before. See you there!",
        timestamp: '09:02',
      },
    ],
  },

  // UTILITY - Food Order Tracking
  {
    id: id(),
    name: 'Order Tracking',
    description: 'Food order tracking from preparation to delivery',
    category: 'utility',
    industry: 'food',
    businessProfile: { name: 'QuickBite', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'text',
        content: '👨‍🍳 *Order Received!*\n\nOrder #QB-1234\n\n🍔 Double Cheeseburger x2\n🍟 Large Fries x1\n🥤 Cola x2\n\n💰 Total: $28.97\n⏰ Estimated: 30-40 min',
        header: 'ORDER UPDATE', timestamp: '12:30',
      },
      {
        id: id(), sender: 'business', type: 'text',
        content: '🔥 *Being Prepared!*\n\nYour order #QB-1234 is being freshly prepared by the kitchen.\n\n⏰ Updated ETA: 25 min',
        timestamp: '12:35',
      },
      {
        id: id(), sender: 'business', type: 'text',
        content: '🛵 *Out for Delivery!*\n\nYour order is on its way!\n\n👤 Driver: Mike R.\n📞 Contact: Available in-app\n📍 ETA: 12 min',
        timestamp: '12:50',
        buttons: [
          { id: id(), type: 'cta_url', label: '📍 Track Driver', value: 'https://example.com/track' },
        ],
      },
      {
        id: id(), sender: 'business', type: 'text',
        content: '✅ *Delivered!*\n\nYour order #QB-1234 has arrived! Enjoy your meal! 🎉\n\nHow was your experience?',
        timestamp: '13:02',
        buttons: [
          { id: id(), type: 'quick_reply', label: '⭐⭐⭐⭐⭐' },
          { id: id(), type: 'quick_reply', label: '⭐⭐⭐⭐' },
          { id: id(), type: 'quick_reply', label: '😞 Issue' },
        ],
      },
    ],
  },

  // UTILITY - Telecom Plan Renewal
  {
    id: id(),
    name: 'Plan Renewal',
    description: 'Telecom plan expiry notice with renewal/upgrade options',
    category: 'utility',
    industry: 'telecom',
    businessProfile: { name: 'ConnectMobile', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'text',
        content: '📱 *Plan Renewal Notice*\n\nYour *Unlimited Plus* plan expires on Dec 25, 2024.\n\n📊 This month\'s usage:\n• Data: 18.5 GB / 20 GB\n• Calls: 450 min / Unlimited\n• SMS: 120 / 500\n\nRenew now to avoid service interruption.',
        header: 'PLAN EXPIRY', timestamp: '10:00',
        buttons: [
          { id: id(), type: 'quick_reply', label: '🔄 Renew Plan' },
          { id: id(), type: 'quick_reply', label: '⬆️ Upgrade' },
          { id: id(), type: 'quick_reply', label: '📊 Compare Plans' },
        ],
      },
    ],
  },

  // UTILITY - Automotive Service
  {
    id: id(),
    name: 'Service Reminder',
    description: 'Vehicle service due reminder with booking',
    category: 'utility',
    industry: 'automotive',
    businessProfile: { name: 'AutoCare Pro', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'text',
        content: '🔧 *Service Due!*\n\nYour 2023 Tesla Model 3 is due for scheduled maintenance.\n\n📋 Services needed:\n• Tire rotation\n• Brake inspection\n• Software update\n• A/C filter replacement\n\n📅 Recommended by: Dec 30, 2024\n💰 Estimated: $189',
        header: 'SERVICE REMINDER', timestamp: '08:00',
        buttons: [
          { id: id(), type: 'cta_url', label: '📅 Book Appointment', value: 'https://example.com/book' },
          { id: id(), type: 'quick_reply', label: '💰 Get Quote' },
        ],
      },
    ],
  },

  // UTILITY - Education Class Reminder
  {
    id: id(),
    name: 'Class Reminder',
    description: 'Upcoming class notification with join/reschedule options',
    category: 'utility',
    industry: 'education',
    businessProfile: { name: 'LearnPro Academy', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'text',
        content: '📚 *Class Starting Soon!*\n\nYour *Advanced Python* class starts in 1 hour.\n\n👨‍🏫 Instructor: Prof. Davis\n📅 Today at 3:00 PM\n⏱️ Duration: 90 minutes\n📝 Topic: Machine Learning Basics\n\nMake sure you have Jupyter Notebook ready!',
        header: 'CLASS REMINDER', timestamp: '14:00',
        buttons: [
          { id: id(), type: 'cta_url', label: '🖥️ Join Class', value: 'https://example.com/join' },
          { id: id(), type: 'quick_reply', label: '📝 View Materials' },
          { id: id(), type: 'quick_reply', label: '🔄 Reschedule' },
        ],
      },
    ],
  },

  // AUTHENTICATION - OTP
  {
    id: id(),
    name: 'Verification OTP',
    description: 'Standard OTP verification code message',
    category: 'authentication',
    industry: 'ecommerce',
    businessProfile: { name: 'SecureApp', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'text',
        content: '🔐 Your verification code is: *482910*\n\nThis code expires in 10 minutes. Do not share this code with anyone.',
        footer: 'This is an automated message',
        timestamp: '15:23',
        buttons: [
          { id: id(), type: 'quick_reply', label: '📋 Copy Code' },
        ],
      },
    ],
  },

  // AUTHENTICATION - Login
  {
    id: id(),
    name: 'Login Code',
    description: 'Login verification code with one-tap option',
    category: 'authentication',
    industry: 'finance',
    businessProfile: { name: 'SecureBank', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'text',
        content: '🔑 *739201* is your login code for SecureBank.\n\nIf you didn\'t request this, please ignore this message or contact support.',
        footer: 'Do not share this code',
        timestamp: '08:15',
        buttons: [
          { id: id(), type: 'quick_reply', label: '🔐 One-Tap Login' },
        ],
      },
    ],
  },

  // AUTHENTICATION - 2FA
  {
    id: id(),
    name: 'Transaction 2FA',
    description: 'Two-factor authentication for transactions',
    category: 'authentication',
    industry: 'finance',
    businessProfile: { name: 'PaySecure', isVerified: true },
    messages: [
      {
        id: id(), sender: 'business', type: 'text',
        content: '🔒 *Transaction Verification*\n\nUse *581742* to complete your transaction of *$1,250.00* to ABC Corp.\n\nThis code expires in 5 minutes.\n\n⚠️ Never share this code. PaySecure will never ask for it.',
        footer: 'Automated security message',
        timestamp: '11:45',
      },
    ],
  },
];

export function getTemplatesByCategory(category: string): FlowTemplate[] {
  return templates.filter((t) => t.category === category);
}

export function getTemplatesByIndustry(industry: string): FlowTemplate[] {
  return templates.filter((t) => t.industry === industry);
}

export function filterTemplates(category?: string, industry?: string): FlowTemplate[] {
  return templates.filter((t) => {
    if (category && t.category !== category) return false;
    if (industry && t.industry !== industry) return false;
    return true;
  });
}
