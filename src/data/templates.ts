import type { FlowTemplate } from '../types';
import { v4 as uuidv4 } from 'uuid';

function id() { return uuidv4(); }

export const templates: FlowTemplate[] = [
  // =====================================================================
  // MARKETING TEMPLATES
  // =====================================================================

  // 1. Product Launch (marketing, ecommerce)
  {
    id: id(),
    name: 'Product Launch',
    description: 'Announce a new product with hero image and Shop Now CTA',
    category: 'marketing',
    industry: 'ecommerce',
    businessProfile: { name: 'StyleHub', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: '*New Arrival*\n\nIntroducing the Urban Classic Sneakers — where comfort meets style.\n\nAvailable in 5 colors. Starting at $89.99.\nFree shipping on orders over $50.',
        header: 'NEW COLLECTION',
        footer: 'Reply STOP to unsubscribe',
        mediaUrl: '',
        timestamp: '10:30',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Shop Now', value: 'https://stylehub.com/urban-classic' },
          { id: id(), type: 'quick_reply', label: 'View Colors' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'View Colors',
        timestamp: '10:31',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: 'Great choice! The Urban Classic comes in 5 colors:\n\n1. Cloud White\n2. Midnight Black\n3. Ocean Blue\n4. Forest Green\n5. Cherry Red\n\nWhich color speaks to you?',
        timestamp: '10:31',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Ocean Blue' },
          { id: id(), type: 'quick_reply', label: 'Midnight Black' },
          { id: id(), type: 'quick_reply', label: 'Cloud White' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Ocean Blue',
        timestamp: '10:32',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: 'Added to your cart!\n\n*Urban Classic Sneakers — Ocean Blue*\nSize: US 10\nPrice: $89.99\nShipping: FREE (order over $50)\n\nYour cart total: *$89.99*',
        footer: 'Secure checkout powered by Stripe',
        timestamp: '10:32',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Checkout Now', value: 'https://stylehub.com/checkout' },
          { id: id(), type: 'quick_reply', label: 'Continue Shopping' },
        ],
      },
    ],
  },

  // 2. Flash Sale (marketing, ecommerce)
  {
    id: id(),
    name: 'Flash Sale',
    description: 'Time-limited flash sale with category browsing and discount codes',
    category: 'marketing',
    industry: 'ecommerce',
    businessProfile: { name: 'MegaMart', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: '*FLASH SALE — 50% OFF*\n\nOur biggest sale of the season is LIVE! Up to 50% off across all categories.\n\nEnds tonight at midnight. Don\'t miss out!',
        header: 'FLASH SALE',
        footer: 'Limited stock. While supplies last.',
        mediaUrl: '',
        timestamp: '09:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Shop Sale', value: 'https://megamart.com/flash-sale' },
          { id: id(), type: 'quick_reply', label: 'Categories' },
          { id: id(), type: 'quick_reply', label: 'Remind Me' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Categories',
        timestamp: '09:01',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: 'Browse our flash sale categories below. Tap any item to see deals!',
        timestamp: '09:01',
        listButtonLabel: 'Browse Categories',
        listSections: [
          {
            title: 'Electronics',
            items: [
              { id: id(), title: 'Headphones & Speakers', description: 'Up to 50% off top brands' },
              { id: id(), title: 'Smartwatches', description: 'Starting at $49.99' },
            ],
          },
          {
            title: 'Fashion',
            items: [
              { id: id(), title: 'Jackets & Coats', description: 'Leather, denim & more from $39' },
              { id: id(), title: 'Dresses & Formalwear', description: 'Silk, satin & cotton from $25' },
            ],
          },
          {
            title: 'Home & Living',
            items: [
              { id: id(), title: 'Bedding & Linens', description: 'Egyptian cotton sets from $29' },
              { id: id(), title: 'Kitchen Appliances', description: 'Blenders, mixers & more' },
            ],
          },
          {
            title: 'Beauty',
            items: [
              { id: id(), title: 'Skincare Sets', description: 'Premium bundles from $19.99' },
              { id: id(), title: 'Fragrance', description: 'Designer scents up to 40% off' },
            ],
          },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Fashion',
        timestamp: '09:02',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Fashion Flash Deals*\n\n1. Leather Jacket — *$49.99* ~~$99.99~~ (50% off)\n2. Silk Evening Dress — *$29.00* ~~$58.00~~ (50% off)\n3. Denim Trucker Jacket — *$34.99* ~~$69.99~~\n4. Cashmere Sweater — *$39.99* ~~$79.99~~\n\nUse code *FLASH50* at checkout for an extra 5% off!',
        footer: 'Sale ends tonight at midnight',
        timestamp: '09:02',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Shop Fashion', value: 'https://megamart.com/flash-sale/fashion' },
          { id: id(), type: 'quick_reply', label: 'Add to Cart' },
        ],
      },
    ],
  },

  // 3. Trip Deal (marketing, travel)
  {
    id: id(),
    name: 'Trip Deal',
    description: 'Promote vacation packages with itinerary preview and instant booking',
    category: 'marketing',
    industry: 'travel',
    businessProfile: { name: 'WanderTravel', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: '*Bali Paradise Escape — from $899/person*\n\n7 nights at a 5-star beachfront resort. Includes flights, transfers, and daily breakfast.\n\nLimited availability for January departures.',
        header: 'EXCLUSIVE DEAL',
        footer: 'Price per person based on double occupancy',
        mediaUrl: '',
        timestamp: '11:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Book Now', value: 'https://wandertravel.com/bali-escape' },
          { id: id(), type: 'quick_reply', label: 'View Itinerary' },
          { id: id(), type: 'quick_reply', label: 'More Deals' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'View Itinerary',
        timestamp: '11:01',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*7-Day Bali Paradise Itinerary*\n\n*Day 1:* Arrival & welcome dinner at Jimbaran Bay\n*Day 2:* Ubud rice terraces & monkey forest tour\n*Day 3:* White-water rafting on the Ayung River\n*Day 4:* Spa day & Seminyak beach club\n*Day 5:* Uluwatu Temple sunset & Kecak fire dance\n*Day 6:* Nusa Penida island snorkeling day trip\n*Day 7:* Free morning, departure transfer\n\nAll tours include private guide and transport.',
        footer: 'Customize any day to your preference',
        timestamp: '11:01',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Book Now', value: 'https://wandertravel.com/bali-escape/book' },
          { id: id(), type: 'quick_reply', label: 'Customize Trip' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Book Now',
        timestamp: '11:03',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Booking Confirmed!*\n\n*Bali 7-Night Paradise Escape*\nDates: Jan 15 — Jan 22, 2025\nGuests: 2 Adults\nHotel: The Mulia Resort & Villas\nBooking Ref: WTR-28491\n\nTotal: *$1,798.00* (2 x $899)\n\nConfirmation email sent. Payment receipt attached.\n\nHave an incredible trip!',
        timestamp: '11:04',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View Booking', value: 'https://wandertravel.com/bookings/WTR-28491' },
          { id: id(), type: 'quick_reply', label: 'Add Activities' },
        ],
      },
    ],
  },

  // 4. Investment Update (marketing, finance)
  {
    id: id(),
    name: 'Investment Update',
    description: 'Portfolio performance summary with rebalancing and detailed breakdown',
    category: 'marketing',
    industry: 'finance',
    businessProfile: { name: 'WealthVault', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Portfolio Performance Update*\n\nHi Alex, here\'s your monthly summary:\n\nTotal Value: *$48,200.00*\nYTD Return: *+12.4%* (+$5,312)\n\nYour portfolio is outperforming the S&P 500 benchmark by 3.1% this year.',
        header: 'WEALTHVAULT',
        footer: 'Past performance does not guarantee future results',
        timestamp: '08:00',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Rebalance' },
          { id: id(), type: 'quick_reply', label: 'View Details' },
          { id: id(), type: 'cta_url', label: 'Open Dashboard', value: 'https://wealthvault.com/dashboard' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'View Details',
        timestamp: '08:02',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Asset Breakdown*\n\n*Stocks (60%)* — $28,920\nReturn: +18.2% YTD\nTop Performer: NVIDIA +42.3%\n\n*Bonds (25%)* — $12,050\nReturn: +4.1% YTD\nHolding: US Treasury 10Y, Corp Grade A\n\n*REITs (15%)* — $7,230\nReturn: +8.5% YTD\nHolding: Vanguard Real Estate ETF\n\nDividend income this quarter: $384.20',
        footer: 'Data as of market close yesterday',
        timestamp: '08:02',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Rebalance' },
          { id: id(), type: 'quick_reply', label: 'Add Funds' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Rebalance',
        timestamp: '08:04',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Rebalance Confirmed*\n\nYour portfolio has been rebalanced to the moderate-growth allocation:\n\n- Stocks: 60% → *55%*\n- Bonds: 25% → *30%*\n- REITs: 15% → *15%* (unchanged)\n\nTrades executed at next market open. Settlement in 2 business days.\n\nNext auto-rebalance: *March 15, 2025*',
        footer: 'You can adjust auto-rebalance in settings',
        timestamp: '08:04',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View Portfolio', value: 'https://wealthvault.com/portfolio' },
          { id: id(), type: 'quick_reply', label: 'Set Alerts' },
        ],
      },
    ],
  },

  // 5. Weekly Menu (marketing, food)
  {
    id: id(),
    name: 'Weekly Menu',
    description: 'Restaurant weekly specials with full menu browsing and ordering',
    category: 'marketing',
    industry: 'food',
    businessProfile: { name: 'Bella Cucina', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: '*This Week\'s Specials at Bella Cucina*\n\nChef\'s Pick: Truffle Mushroom Pizza with wild porcini and aged parmesan.\n\nFree delivery on orders over $30. Order before 8 PM for same-day delivery.',
        header: 'WEEKLY SPECIALS',
        footer: 'Delivery available within 5 miles',
        mediaUrl: '',
        timestamp: '17:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Order Now', value: 'https://bellacucina.com/order' },
          { id: id(), type: 'quick_reply', label: 'Full Menu' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Full Menu',
        timestamp: '17:01',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: 'Here\'s our full menu. Tap any item to add it to your order!',
        timestamp: '17:01',
        listButtonLabel: 'View Full Menu',
        listSections: [
          {
            title: 'Starters',
            items: [
              { id: id(), title: 'Bruschetta Classica', description: '$7.99 — Tomato, basil, garlic on sourdough' },
              { id: id(), title: 'Minestrone Soup', description: '$6.99 — Seasonal vegetables, pasta, herbs' },
            ],
          },
          {
            title: 'Mains',
            items: [
              { id: id(), title: 'Truffle Mushroom Pizza', description: '$16.99 — Wild porcini, aged parmesan, truffle oil' },
              { id: id(), title: 'Wagyu Beef Steak', description: '$28.99 — 8oz A5 wagyu, roasted vegetables' },
              { id: id(), title: 'Mediterranean Bowl', description: '$12.99 — Quinoa, falafel, hummus, grilled halloumi' },
            ],
          },
          {
            title: 'Desserts',
            items: [
              { id: id(), title: 'Tiramisu', description: '$8.99 — Classic Italian, mascarpone, espresso' },
              { id: id(), title: 'Panna Cotta', description: '$7.99 — Vanilla bean, berry compote' },
            ],
          },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Truffle Mushroom Pizza',
        timestamp: '17:02',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Order Confirmed!*\n\nOrder #BC-4521\n\n1x Truffle Mushroom Pizza — $16.99\n\nSubtotal: $16.99\nDelivery Fee: $3.99\n*Total: $20.98*\n\nEstimated delivery: 35–45 minutes\nPayment: Cash on delivery\n\nThank you for choosing Bella Cucina!',
        footer: 'Contact us at (555) 867-5309 for changes',
        timestamp: '17:02',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Track Order', value: 'https://bellacucina.com/track/BC-4521' },
          { id: id(), type: 'quick_reply', label: 'Add More Items' },
        ],
      },
    ],
  },

  // 6. Health Tips (marketing, healthcare)
  {
    id: id(),
    name: 'Health Tips',
    description: 'Weekly health tips with appointment booking and provider scheduling',
    category: 'marketing',
    industry: 'healthcare',
    businessProfile: { name: 'HealthFirst', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Weekly Health Tip: Heart Health*\n\nDid you know? High LDL cholesterol is a leading risk factor for heart disease, affecting 1 in 3 adults.\n\n3 steps to better heart health:\n1. Get 150 min of moderate exercise per week\n2. Reduce saturated fat intake to under 13g/day\n3. Schedule an annual lipid panel screening\n\nWhen was your last heart health checkup?',
        header: 'HEALTHFIRST',
        footer: 'Source: American Heart Association',
        timestamp: '09:00',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Book Checkup' },
          { id: id(), type: 'quick_reply', label: 'More Tips' },
          { id: id(), type: 'cta_url', label: 'Health Blog', value: 'https://healthfirst.com/blog' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Book Checkup',
        timestamp: '09:02',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: 'Here are the available slots for your Annual Heart Health Checkup with Dr. Sarah Johnson, Cardiology:',
        timestamp: '09:02',
        listButtonLabel: 'Select Time',
        listSections: [
          {
            title: 'This Week',
            items: [
              { id: id(), title: 'Wednesday 10:00 AM', description: 'Jan 15 — Dr. Sarah Johnson' },
              { id: id(), title: 'Thursday 2:00 PM', description: 'Jan 16 — Dr. Sarah Johnson' },
              { id: id(), title: 'Friday 9:00 AM', description: 'Jan 17 — Dr. Sarah Johnson' },
            ],
          },
          {
            title: 'Next Week',
            items: [
              { id: id(), title: 'Monday 11:00 AM', description: 'Jan 20 — Dr. Sarah Johnson' },
              { id: id(), title: 'Tuesday 3:00 PM', description: 'Jan 21 — Dr. Sarah Johnson' },
              { id: id(), title: 'Wednesday 10:00 AM', description: 'Jan 22 — Dr. Sarah Johnson' },
            ],
          },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Wednesday 10:00 AM',
        timestamp: '09:03',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Appointment Confirmed*\n\n*Annual Heart Health Checkup*\nDate: Wednesday, January 15\nTime: 10:00 AM\nDoctor: Dr. Sarah Johnson, Cardiology\nLocation: HealthFirst Medical Center, Room 204\n\n*Preparation:*\n- Please fast for 12 hours before your appointment\n- Bring your insurance card and photo ID\n- Arrive 15 minutes early for paperwork\n\nWe\'ll send a reminder the day before.',
        timestamp: '09:03',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Get Directions', value: 'https://maps.google.com/?q=HealthFirst+Medical' },
          { id: id(), type: 'quick_reply', label: 'Add to Calendar' },
        ],
      },
    ],
  },

  // 7. New Model Launch (marketing, automotive)
  {
    id: id(),
    name: 'New Model Launch',
    description: 'Automotive new model announcement with specs and test drive booking',
    category: 'marketing',
    industry: 'automotive',
    businessProfile: { name: 'AutoPrime', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: '*Introducing the All-New Zenith EV*\n\nThe future of driving is here. 400-mile range, 0–60 in 3.2 seconds, and over-the-air updates that keep your car evolving.\n\nStarting at $44,990. Reserve yours today.',
        header: 'AUTOPRIME',
        footer: 'MSRP excludes taxes, title, and destination',
        mediaUrl: '',
        timestamp: '10:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Book Test Drive', value: 'https://autoprime.com/zenith-ev/test-drive' },
          { id: id(), type: 'quick_reply', label: 'Specs & Features' },
          { id: id(), type: 'quick_reply', label: 'Financing' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Specs & Features',
        timestamp: '10:02',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Zenith EV — Full Specifications*\n\nExplore every detail of the Zenith EV below:',
        timestamp: '10:02',
        listButtonLabel: 'View All Specs',
        listSections: [
          {
            title: 'Performance',
            items: [
              { id: id(), title: '400-Mile Range', description: 'EPA-estimated on a single charge' },
              { id: id(), title: '0–60 in 3.2 Seconds', description: 'Dual-motor all-wheel drive, 485 hp' },
              { id: id(), title: 'All-Wheel Drive', description: 'Adaptive torque vectoring system' },
            ],
          },
          {
            title: 'Technology',
            items: [
              { id: id(), title: '17" Touchscreen Display', description: 'HD infotainment with wireless CarPlay' },
              { id: id(), title: 'AutoPilot Suite', description: 'Level 2+ autonomous driving assist' },
              { id: id(), title: 'Over-the-Air Updates', description: 'New features delivered wirelessly' },
            ],
          },
          {
            title: 'Safety',
            items: [
              { id: id(), title: '5-Star NHTSA Rating', description: 'Highest safety rating in every category' },
              { id: id(), title: '8 Airbag System', description: 'Front, side, curtain, and knee airbags' },
              { id: id(), title: 'Collision Avoidance', description: 'Automatic emergency braking + blind spot' },
            ],
          },
        ],
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Book Test Drive' },
          { id: id(), type: 'quick_reply', label: 'Get a Quote' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Book Test Drive',
        timestamp: '10:04',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Test Drive Booked!*\n\n*Vehicle:* Zenith EV — Pearl White\n*Location:* AutoPrime Downtown\n1250 Motor Ave, Suite 100\n*Date:* Saturday, January 11, 2025\n*Time:* 11:00 AM\n\nYour sales representative: *James W.*\n\nPlease bring a valid driver\'s license. The test drive takes approximately 30 minutes.\n\nWe look forward to seeing you!',
        timestamp: '10:04',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Get Directions', value: 'https://maps.google.com/?q=AutoPrime+Downtown' },
          { id: id(), type: 'quick_reply', label: 'Reschedule' },
        ],
      },
    ],
  },

  // 8. Property Listing (marketing, realestate)
  {
    id: id(),
    name: 'Property Listing',
    description: 'Real estate property showcase with virtual tour and visit scheduling',
    category: 'marketing',
    industry: 'realestate',
    businessProfile: { name: 'DreamHome Realty', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: '*New Listing: 3BR Apartment — Marina District*\n\n$2,850/month\n\n3 Bed | 2 Bath | 1,450 sq ft\nOpen-concept living, floor-to-ceiling windows with bay views. In-unit washer/dryer, 1 parking spot included.\n\nAvailable February 1.',
        header: 'FEATURED LISTING',
        footer: 'Listed by DreamHome Realty',
        mediaUrl: '',
        timestamp: '14:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Schedule Visit', value: 'https://dreamhomerealty.com/listing/marina-3br' },
          { id: id(), type: 'quick_reply', label: 'More Photos' },
          { id: id(), type: 'quick_reply', label: 'Similar Listings' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'More Photos',
        timestamp: '14:01',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Photo Gallery — 3BR Marina District*\n\n8 high-resolution photos available:\n\n1. Open-concept kitchen with quartz countertops and stainless steel appliances\n2. Living room with floor-to-ceiling windows and bay view\n3. Master suite with walk-in closet and bay view\n4. Modern bathroom with rain shower and dual vanity\n5. Second bedroom with built-in shelving\n6. Third bedroom / home office\n7. Rooftop pool and lounge area\n8. Building lobby and concierge desk\n\nA 360-degree virtual tour is also available.',
        timestamp: '14:01',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Virtual Tour', value: 'https://dreamhomerealty.com/listing/marina-3br/tour' },
          { id: id(), type: 'quick_reply', label: 'Schedule Visit' },
          { id: id(), type: 'quick_reply', label: 'Ask a Question' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Schedule Visit',
        timestamp: '14:03',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Visit Confirmed!*\n\n*Property:* 3BR Apartment, Marina District\n*Date:* Saturday, January 11, 2025\n*Time:* 2:00 PM\n\n*Your Agent:* Lisa M.\nPhone: (555) 234-5678\n\nPlease bring a photo ID. Meet in the building lobby — Lisa will be waiting at the front desk.\n\nWe recommend arriving 5 minutes early.',
        timestamp: '14:03',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Get Directions', value: 'https://maps.google.com/?q=Marina+District+Apartments' },
          { id: id(), type: 'quick_reply', label: 'Reschedule' },
        ],
      },
    ],
  },

  // 9. Course Promo (marketing, education)
  {
    id: id(),
    name: 'Course Promo',
    description: 'Online course promotion with syllabus preview and enrollment',
    category: 'marketing',
    industry: 'education',
    businessProfile: { name: 'LearnPro Academy', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: '*Data Science Bootcamp — 12 Weeks*\n\nGo from beginner to job-ready data scientist. Hands-on projects, mentorship, and career support.\n\nRegular: $599\nEarly Bird: *$499* (Save $100)\n\nEarly bird pricing ends Jan 10. Next cohort starts Jan 15.',
        header: 'LEARNPRO ACADEMY',
        footer: '30-day money-back guarantee',
        mediaUrl: '',
        timestamp: '12:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Register Now', value: 'https://learnproacademy.com/data-science' },
          { id: id(), type: 'quick_reply', label: 'Syllabus' },
          { id: id(), type: 'quick_reply', label: 'Free Preview' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Syllabus',
        timestamp: '12:01',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Data Science Bootcamp — Full Syllabus*\n\n12 weeks of structured learning with hands-on projects each week:',
        timestamp: '12:01',
        listButtonLabel: 'View Modules',
        listSections: [
          {
            title: 'Weeks 1–4: Foundations',
            items: [
              { id: id(), title: 'Python Fundamentals', description: 'Variables, functions, OOP, NumPy, Pandas' },
              { id: id(), title: 'SQL & Databases', description: 'Queries, joins, PostgreSQL, data modeling' },
              { id: id(), title: 'Data Wrangling', description: 'Cleaning, transformation, feature engineering' },
            ],
          },
          {
            title: 'Weeks 5–8: Core Skills',
            items: [
              { id: id(), title: 'Statistics & Probability', description: 'Hypothesis testing, distributions, Bayes' },
              { id: id(), title: 'Machine Learning Algorithms', description: 'Regression, classification, clustering, trees' },
              { id: id(), title: 'Model Evaluation', description: 'Cross-validation, metrics, hyperparameter tuning' },
            ],
          },
          {
            title: 'Weeks 9–12: Advanced',
            items: [
              { id: id(), title: 'Deep Learning', description: 'Neural networks, CNNs, TensorFlow, PyTorch' },
              { id: id(), title: 'NLP & Text Analytics', description: 'Tokenization, embeddings, sentiment analysis' },
              { id: id(), title: 'Capstone Project', description: 'End-to-end project with industry dataset' },
            ],
          },
        ],
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Register Now' },
          { id: id(), type: 'quick_reply', label: 'Talk to Advisor' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Register Now',
        timestamp: '12:03',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Enrollment Confirmed!*\n\n*Course:* Data Science Bootcamp\n*Cohort:* January 15, 2025\n*Student ID:* LP-2025-4829\n*Amount Charged:* $499.00 (Early Bird)\n\nYou\'ll receive course access 3 days before the start date. Welcome kit and onboarding email arriving shortly.\n\nWelcome to LearnPro Academy!',
        footer: '30-day money-back guarantee applies',
        timestamp: '12:04',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Access Portal', value: 'https://learnproacademy.com/portal' },
          { id: id(), type: 'quick_reply', label: 'Join Community' },
        ],
      },
    ],
  },

  // 10. Health Insurance Promo (marketing, insurance)
  {
    id: id(),
    name: 'Health Insurance Promo',
    description: 'Health insurance plan comparison with instant enrollment',
    category: 'marketing',
    industry: 'insurance',
    businessProfile: { name: 'ShieldGuard', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: '*Health Insurance for the Whole Family*\n\nComprehensive coverage starting at just $49/month. Zero paperwork — enroll in minutes.\n\nOpen enrollment ends January 31. Don\'t miss out on coverage for 2025.',
        header: 'SHIELDGUARD',
        footer: 'Terms and conditions apply',
        mediaUrl: '',
        timestamp: '10:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Get Quote', value: 'https://shieldguard.com/quote' },
          { id: id(), type: 'quick_reply', label: 'Compare Plans' },
          { id: id(), type: 'quick_reply', label: 'Call Back' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Compare Plans',
        timestamp: '10:01',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: 'Compare our health insurance plans below and find the right fit for you and your family:',
        timestamp: '10:01',
        listButtonLabel: 'Compare Plans',
        listSections: [
          {
            title: 'Individual Plans',
            items: [
              { id: id(), title: 'Basic — $49/mo', description: '$5,000 coverage, OPD, generic Rx' },
              { id: id(), title: 'Standard — $89/mo', description: '$250,000 coverage, OPD + IPD, Rx, dental' },
              { id: id(), title: 'Premium — $129/mo', description: '$500,000 coverage, full benefits, specialist' },
            ],
          },
          {
            title: 'Family Plans',
            items: [
              { id: id(), title: 'Family Basic — $99/mo', description: '$250,000, 2 adults + 2 children, OPD + IPD' },
              { id: id(), title: 'Family Premium — $199/mo', description: '$750,000, 2 adults + 3 children, full benefits' },
            ],
          },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Family Premium',
        timestamp: '10:03',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Plan Activated!*\n\n*Policy:* SG-HLT-293847\n*Plan:* Family Premium\n*Members:* 2 Adults + 3 Children\n*Sum Insured:* $750,000\n*Monthly Premium:* $199.00\n*First Premium:* Charged successfully\n\n*Bonus:* 10% first-year discount applied!\n\nYour policy documents and digital insurance cards will be emailed within 24 hours.\n\nThank you for choosing ShieldGuard.',
        footer: 'Policy effective from date of enrollment',
        timestamp: '10:04',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View Policy', value: 'https://shieldguard.com/policy/SG-HLT-293847' },
          { id: id(), type: 'quick_reply', label: 'Download Card' },
        ],
      },
    ],
  },

  // 11. Pre-approved Offer (marketing, lending)
  {
    id: id(),
    name: 'Pre-approved Offer',
    description: 'Pre-approved personal loan offer with eligibility check and instant disbursement',
    category: 'marketing',
    industry: 'lending',
    businessProfile: { name: 'CreditMax', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*You\'re Pre-Approved!*\n\nHi, great news — based on your credit profile, you\'re pre-approved for a personal loan:\n\nAmount: Up to *$50,000*\nRate: *8.99% p.a.* (fixed)\nTenure: Up to 60 months\nProcessing Fee: *Zero*\n\nFunds disbursed within 24 hours of approval.',
        header: 'CREDITMAX',
        footer: 'Subject to final verification',
        timestamp: '09:30',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Apply Now', value: 'https://creditmax.com/apply' },
          { id: id(), type: 'quick_reply', label: 'Check Eligibility' },
          { id: id(), type: 'quick_reply', label: 'Not Interested' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Check Eligibility',
        timestamp: '09:31',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Your Eligibility Summary*\n\nCredit Score: *780* (Excellent)\nPre-Approved Amount: Up to *$50,000*\nInterest Rate: *8.99% p.a.* (fixed)\nEMI from: *$1,043/mo* (60-month term)\nProcessing Fee: *$0*\n\nQuick EMI estimates:\n- $20,000 → $415/mo\n- $35,000 → $729/mo\n- $50,000 → $1,043/mo\n\nSelect your preferred loan amount:',
        footer: 'Rate locked for 30 days',
        timestamp: '09:31',
        buttons: [
          { id: id(), type: 'quick_reply', label: '$20,000' },
          { id: id(), type: 'quick_reply', label: '$35,000' },
          { id: id(), type: 'quick_reply', label: '$50,000' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: '$35,000',
        timestamp: '09:33',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Loan Approved & Disbursed!*\n\n*Loan Amount:* $35,000.00\n*Credited To:* Savings A/c ****4829\n*Loan ID:* CM-PL-392847\n*Interest Rate:* 8.99% p.a.\n*EMI:* $729/month\n*Tenure:* 60 months\n*First EMI Due:* February 15, 2025\n\nLoan agreement and amortization schedule sent to your registered email.\n\nThank you for choosing CreditMax.',
        footer: 'Prepayment available after 6 months with no penalty',
        timestamp: '09:34',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View Agreement', value: 'https://creditmax.com/loans/CM-PL-392847' },
          { id: id(), type: 'quick_reply', label: 'EMI Schedule' },
        ],
      },
    ],
  },

  // 12. Content Picks (marketing, media)
  {
    id: id(),
    name: 'Content Picks',
    description: 'Personalized book recommendations with purchase and reading streaks',
    category: 'marketing',
    industry: 'media',
    businessProfile: { name: 'ReadNow', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Your Weekly Book Picks*\n\nBased on your reading history, we think you\'ll love these:\n\n1. *The Art of Focus* — Dr. James Carter\nA guide to deep work in a distracted world.\n\n2. *Starbound* — Elena Voss\nSci-fi thriller set on humanity\'s first Mars colony.\n\n3. *Quiet Growth* — Michael Park\nPrinciples for sustainable personal development.',
        header: 'READNOW',
        footer: 'Reading streak: 14 days',
        timestamp: '08:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Read Now', value: 'https://readnow.com/library' },
          { id: id(), type: 'quick_reply', label: 'More Picks' },
          { id: id(), type: 'quick_reply', label: 'Change Genre' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'More Picks',
        timestamp: '08:01',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: 'Browse our curated collections below. Tap any title to learn more!',
        timestamp: '08:01',
        listButtonLabel: 'Browse Titles',
        listSections: [
          {
            title: 'Bestsellers',
            items: [
              { id: id(), title: 'The Last Algorithm', description: 'Thriller — Raj Patel — $14.99' },
              { id: id(), title: 'Quiet Growth', description: 'Self-help — Michael Park — $11.99' },
              { id: id(), title: 'Ocean Deep', description: 'Adventure — Nora Lind — $13.99' },
            ],
          },
          {
            title: 'New Releases',
            items: [
              { id: id(), title: 'Digital Dawn', description: 'Technology — Sarah Kim — $15.99' },
              { id: id(), title: 'The Green Economy', description: 'Business — David Osei — $12.99' },
              { id: id(), title: 'Starbound', description: 'Sci-fi — Elena Voss — $14.99' },
            ],
          },
          {
            title: 'Free Samples',
            items: [
              { id: id(), title: 'Chapter 1 Previews', description: 'Read first chapters of any title free' },
            ],
          },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'The Art of Focus',
        timestamp: '08:03',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Purchase Complete!*\n\n*The Art of Focus* by Dr. James Carter has been added to your library.\n\nAmount Charged: *$12.99*\nFormat: eBook + Audiobook\n\nReading Streak: *14 days* — keep it going!\nTotal Books: 23 in your library\n\nHappy reading!',
        footer: 'Highlights and notes sync across devices',
        timestamp: '08:03',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Read Now', value: 'https://readnow.com/library/art-of-focus' },
          { id: id(), type: 'quick_reply', label: 'Rate Book' },
        ],
      },
    ],
  },

  // 13. Event Ticket Booking (marketing, media)
  {
    id: id(),
    name: 'Event Ticket Booking',
    description: 'Concert and event ticket booking with lineup and VIP options',
    category: 'marketing',
    industry: 'media',
    businessProfile: { name: 'ShowTime Events', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: '*The Midnight Echo — Live in Concert*\n\nMadison Square Arena\nSaturday, January 18, 2025\nDoors open at 7:00 PM\n\nWith special guests Luna Park and DJ Vertex.\n\nGeneral admission starting at $59.',
        header: 'SHOWTIME EVENTS',
        footer: 'Ages 16+. No refunds.',
        mediaUrl: '',
        timestamp: '15:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Book Tickets', value: 'https://showtimeevents.com/midnight-echo' },
          { id: id(), type: 'quick_reply', label: 'View Lineup' },
          { id: id(), type: 'quick_reply', label: 'Venue Info' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'View Lineup',
        timestamp: '15:01',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Full Lineup & Ticket Options*\n\nSelect an artist to learn more, or pick your ticket category:',
        timestamp: '15:01',
        listButtonLabel: 'Select Tickets',
        listSections: [
          {
            title: 'Artists',
            items: [
              { id: id(), title: 'The Midnight Echo', description: 'Headliner — Indie rock, 90-min set' },
              { id: id(), title: 'Luna Park', description: 'Opening act — Synth-pop, 45-min set' },
              { id: id(), title: 'DJ Vertex', description: 'After-party DJ — Electronic, until 1 AM' },
            ],
          },
          {
            title: 'Tickets',
            items: [
              { id: id(), title: 'General — $59', description: 'Standing area, cash bar access' },
              { id: id(), title: 'Premium — $89', description: 'Reserved seating, priority entry' },
              { id: id(), title: 'VIP Lounge — $129', description: 'Reserved seating, 2 drinks, meet & greet' },
            ],
          },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'VIP Lounge',
        timestamp: '15:03',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Tickets Booked!*\n\n*Event:* The Midnight Echo — Live in Concert\n*Venue:* Madison Square Arena\n*Date:* Saturday, January 18, 2025\n*Doors:* 7:00 PM\n\n*Tickets:* 2x VIP Lounge\n*Total:* $258.00\n\n*VIP Perks:*\n- Reserved lounge seating\n- 2 complimentary drinks per person\n- Priority entry via VIP entrance\n- Artist meet & greet access\n\nE-tickets have been sent to your email.',
        footer: 'Show your e-ticket QR code at the gate',
        timestamp: '15:03',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View E-Tickets', value: 'https://showtimeevents.com/tickets/view' },
          { id: id(), type: 'quick_reply', label: 'Add to Calendar' },
        ],
      },
    ],
  },

  // 14. Abandoned Cart Recovery (marketing, ecommerce)
  {
    id: id(),
    name: 'Abandoned Cart Recovery',
    description: 'Cart recovery sequence with discount nudge and cross-sell after purchase',
    category: 'marketing',
    industry: 'ecommerce',
    businessProfile: { name: 'TrendyCart', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: '*You left something behind!*\n\nYour Denim Jacket ($79.99) is still in your cart. We\'re holding it for you, but stock is limited.\n\nComplete your purchase before it sells out.',
        header: 'TRENDYCART',
        footer: 'Free returns within 30 days',
        mediaUrl: '',
        timestamp: '14:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Complete Purchase', value: 'https://trendycart.com/cart' },
          { id: id(), type: 'quick_reply', label: 'Clear Cart' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Still thinking it over?*\n\nHere\'s a little nudge — use code *SAVE10* for 10% off your Denim Jacket.\n\nNew price: *$71.99* (was $79.99)\n\nThis code expires in 2 hours. Only 3 left in your size!\n\nDon\'t let this one get away.',
        footer: 'Code valid for one-time use only',
        timestamp: '15:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Apply & Checkout', value: 'https://trendycart.com/cart?code=SAVE10' },
          { id: id(), type: 'quick_reply', label: 'Save for Later' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Ok let me check out',
        timestamp: '15:05',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Order Confirmed!*\n\n*Order #TC-92847*\n\n1x Denim Jacket — $71.99\nDiscount (SAVE10): -$8.00\nShipping: FREE\n*Total: $71.99*\n\nEstimated shipping: Within 24 hours\nPayment: Visa ****3821\n\nThanks for your purchase!',
        footer: 'Free returns within 30 days',
        timestamp: '15:06',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Track Order', value: 'https://trendycart.com/orders/TC-92847' },
          { id: id(), type: 'quick_reply', label: 'Continue Shopping' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Your Order Has Shipped!*\n\nTracking: FX-829374\nEstimated Delivery: December 21\n\n*Complete the Look:*\n- Matching Leather Belt — $29.99\n- Aviator Sunglasses — $34.99\n\nUse code *STYLE15* for 15% off accessories. Pairs perfectly with your new jacket!',
        footer: 'Code valid for 7 days',
        timestamp: '16:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Shop Accessories', value: 'https://trendycart.com/accessories' },
          { id: id(), type: 'quick_reply', label: 'Track Order' },
        ],
      },
    ],
  },

  // 15. Loyalty Rewards Update (marketing, ecommerce)
  {
    id: id(),
    name: 'Loyalty Rewards Update',
    description: 'Loyalty program status update with points redemption and tier progress',
    category: 'marketing',
    industry: 'ecommerce',
    businessProfile: { name: 'RewardZone', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Congratulations! You\'ve reached Gold Status!*\n\nYour Points Balance: *2,450 points*\n\nAs a Gold member, you\'ve unlocked exclusive perks:\n- Free expedited shipping on all orders\n- Early access to new collections\n- Birthday double-points bonus\n- Exclusive member-only sales\n\nReady to put those points to work?',
        header: 'REWARDZONE',
        footer: '850 points to Platinum',
        timestamp: '10:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Redeem Points', value: 'https://rewardzone.com/rewards' },
          { id: id(), type: 'quick_reply', label: 'View Rewards' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'View Rewards',
        timestamp: '10:01',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: 'Here are the rewards available to you. Tap any to redeem!',
        timestamp: '10:01',
        listButtonLabel: 'Browse Rewards',
        listSections: [
          {
            title: 'Popular Rewards',
            items: [
              { id: id(), title: '$10 Store Credit', description: '500 points — Apply to any order' },
              { id: id(), title: '$25 Store Credit', description: '1,200 points — Apply to any order' },
              { id: id(), title: 'Free Premium Item', description: '2,000 points — Select from curated items' },
            ],
          },
          {
            title: 'Exclusive (Gold+)',
            items: [
              { id: id(), title: 'VIP Sale Access', description: '800 points — 48-hr early access to sales' },
              { id: id(), title: 'Personal Stylist Session', description: '1,500 points — 30-min video consultation' },
            ],
          },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: '$25 Store Credit',
        timestamp: '10:03',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Reward Redeemed!*\n\n*$25 Store Credit* has been applied to your account.\n\nPoints Deducted: 1,200\nRemaining Balance: *1,250 points*\n\nCredit valid for 90 days. Automatically applied at checkout.\n\nYou\'re only *850 points* away from Platinum status — unlock free premium shipping and VIP event invites!',
        footer: 'Earn 1 point per $1 spent',
        timestamp: '10:03',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Shop Now', value: 'https://rewardzone.com/shop' },
          { id: id(), type: 'quick_reply', label: 'More Rewards' },
        ],
      },
    ],
  },

  // =====================================================================
  // UTILITY TEMPLATES
  // =====================================================================

  // 16. Order Confirmation (utility, ecommerce)
  {
    id: id(),
    name: 'Order Confirmation',
    description: 'End-to-end order lifecycle from confirmation to delivery and review',
    category: 'utility',
    industry: 'ecommerce',
    businessProfile: { name: 'ShopExpress', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Order Confirmed!*\n\n*Order #SE-29384*\n\n1x Wireless Headphones (Matte Black) — $79.99\nShipping: FREE\n*Total: $79.99*\n\nPayment: Visa ****5512\nEstimated Delivery: December 20, 2024\n\nWe\'ll notify you when your order ships.',
        header: 'SHOPEXPRESS',
        footer: 'Need help? Reply anytime',
        timestamp: '09:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Track Order', value: 'https://shopexpress.com/orders/SE-29384' },
          { id: id(), type: 'quick_reply', label: 'Change Address' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Your Order Has Shipped!*\n\nOrder #SE-29384\nCarrier: FedEx\nTracking Number: FX-829374\n\n*Status:* In Transit\nShipped from: Warehouse NJ\nEstimated Delivery: *December 19, 2024*\n\nYour package is on its way!',
        timestamp: '10:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Track Package', value: 'https://fedex.com/track/FX-829374' },
          { id: id(), type: 'quick_reply', label: 'Delivery Instructions' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Order Delivered!*\n\nOrder #SE-29384 has been delivered.\n\nDelivered to: Front door\nTime: 2:15 PM\n\nWe hope you love your new Wireless Headphones! How was your experience?',
        timestamp: '14:15',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Rate Order' },
          { id: id(), type: 'quick_reply', label: 'Return Item' },
          { id: id(), type: 'quick_reply', label: 'Get Help' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Rate Order',
        timestamp: '14:20',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Thank You for Your 5-Star Rating!*\n\nWe\'re thrilled you love your Wireless Headphones.\n\nAs a thank you, here\'s *15% off* your next order:\nCode: *THANKS15*\nValid for 30 days\n\nPlus, enjoy *free shipping* on all orders over $30.\n\nWe appreciate your support!',
        footer: 'Code valid for one-time use',
        timestamp: '14:20',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Shop Again', value: 'https://shopexpress.com/shop' },
          { id: id(), type: 'quick_reply', label: 'Share Review' },
        ],
      },
    ],
  },

  // 17. Booking Confirmation (utility, travel)
  {
    id: id(),
    name: 'Booking Confirmation',
    description: 'Flight booking lifecycle with check-in, boarding pass, and upsell',
    category: 'utility',
    industry: 'travel',
    businessProfile: { name: 'SkyWings', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Flight Booking Confirmed!*\n\n*SkyWings SW-204*\nRoute: New York (JFK) → London (LHR)\nDate: January 15, 2025\nDeparture: 8:30 PM (EST)\nArrival: 8:45 AM+1 (GMT)\n\nPassenger: Alex Thompson\nClass: Economy\nPNR: *ABCD12*\n\nE-ticket sent to your email.',
        header: 'SKYWINGS',
        footer: 'Manage your booking anytime',
        timestamp: '09:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Manage Booking', value: 'https://skywings.com/manage/ABCD12' },
          { id: id(), type: 'quick_reply', label: 'Seat Selection' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Check-In Reminder*\n\nYour flight SW-204 to London departs in 24 hours.\n\nOnline check-in is now open! Check in now to select your preferred seat and save time at the airport.\n\nBaggage allowance:\n- Cabin: 1 bag (7 kg)\n- Checked: 1 bag (23 kg)',
        timestamp: '20:30',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Check In Now', value: 'https://skywings.com/checkin/ABCD12' },
          { id: id(), type: 'quick_reply', label: 'Baggage Info' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Your Boarding Pass is Ready!*\n\n*SkyWings SW-204*\nJFK → LHR\nJan 15, 2025\n\nGate: *B22*\nBoarding: *7:50 PM*\nSeat: *14A* (Window)\n\nPlease arrive at the gate 30 minutes before departure. Have your boarding pass and passport ready.',
        header: 'BOARDING PASS',
        timestamp: '18:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View Pass', value: 'https://skywings.com/boardingpass/ABCD12' },
          { id: id(), type: 'quick_reply', label: 'Airport Map' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Any lounge access available?',
        timestamp: '18:30',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Lounge & Upgrade Options*\n\n*Priority Lounge — $35*\nTerminal B, near Gate B18\nIncludes: Hot buffet, premium Wi-Fi, showers, quiet zones, and complimentary drinks.\n\n*Business Class Upgrade — $280*\nOnly 3 seats remaining on SW-204!\nIncludes: Lie-flat seat, premium dining, priority boarding, lounge access, and 2x baggage.\n\nWould you like to add either option?',
        timestamp: '18:30',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Buy Lounge Pass', value: 'https://skywings.com/lounge/ABCD12' },
          { id: id(), type: 'quick_reply', label: 'Upgrade Business' },
          { id: id(), type: 'quick_reply', label: 'No Thanks' },
        ],
      },
    ],
  },

  // 18. Transaction Alert (utility, finance)
  {
    id: id(),
    name: 'Transaction Alert',
    description: 'Real-time transaction notification with fraud check, budgeting, and mini statement',
    category: 'utility',
    industry: 'finance',
    businessProfile: { name: 'SecureBank', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Transaction Alert*\n\n*Debit:* $234.50\n*Merchant:* Amazon.com\n*Date:* December 15, 2024\n*Account:* Savings ****4829\n*Available Balance:* $3,421.08\n\nIf you did not authorize this transaction, tap "Not Me" immediately.',
        header: 'SECUREBANK',
        footer: 'Fraud helpline: 1-800-555-0199',
        timestamp: '14:22',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View Statement', value: 'https://securebank.com/statement' },
          { id: id(), type: 'quick_reply', label: 'Not Me' },
          { id: id(), type: 'quick_reply', label: 'Looks Good' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Looks Good',
        timestamp: '14:23',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Transaction Confirmed*\n\nThank you for verifying. Here\'s your account summary:\n\n*Available Balance:* $3,421.08\n*Monthly Spending:* $1,234.50\n\n*Budget Tracker:*\n- Dining: 78% used ($312 of $400)\n- Shopping: 62% used ($496 of $800)\n- Transport: 45% used ($135 of $300)\n\nYou\'re on track this month.',
        timestamp: '14:23',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'View Budget' },
          { id: id(), type: 'quick_reply', label: 'Set Alerts' },
          { id: id(), type: 'quick_reply', label: 'Mini Statement' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Mini Statement',
        timestamp: '14:25',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Last 5 Transactions*\n\n1. Dec 15 — Amazon.com — *$234.50*\n2. Dec 14 — Starbucks — *$5.40*\n3. Dec 13 — Uber — *$18.70*\n4. Dec 12 — Netflix — *$14.99*\n5. Dec 11 — Whole Foods Grocery — *$67.80*\n\n*Weekly Total:* $341.39\n*Available Balance:* $3,421.08',
        footer: 'Statements are generated in real time',
        timestamp: '14:25',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Full Statement', value: 'https://securebank.com/statement/full' },
          { id: id(), type: 'quick_reply', label: 'Download PDF' },
        ],
      },
    ],
  },

  // 19. Appointment Reminder (utility, healthcare)
  {
    id: id(),
    name: 'Appointment Reminder',
    description: 'Medical appointment lifecycle with reminders, preparation, and post-visit follow-up',
    category: 'utility',
    industry: 'healthcare',
    businessProfile: { name: 'MediCare Plus', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Appointment Reminder*\n\nYou have an upcoming appointment:\n\n*Doctor:* Dr. Sarah Johnson\n*Specialty:* Cardiology\n*Date:* Tomorrow\n*Time:* 10:00 AM\n*Location:* MediCare Plus, Room 204\n\nPlease confirm your attendance.',
        header: 'MEDICARE PLUS',
        footer: 'Reply to reschedule or cancel',
        timestamp: '16:00',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Confirm' },
          { id: id(), type: 'quick_reply', label: 'Reschedule' },
          { id: id(), type: 'quick_reply', label: 'Cancel' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Confirm',
        timestamp: '16:02',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Appointment Confirmed!*\n\nThank you for confirming. Here\'s what to bring and prepare:\n\n*Please bring:*\n- Insurance card\n- Photo ID\n- List of current medications\n\n*Preparation:*\n- Fast for 8 hours before your appointment (blood work required)\n- Wear comfortable, loose-fitting clothing\n\n*Parking:* Free parking available in Lot B (validated at reception).',
        footer: 'For urgent concerns, call (555) 890-1234',
        timestamp: '16:02',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Get Directions', value: 'https://maps.google.com/?q=MediCare+Plus' },
          { id: id(), type: 'quick_reply', label: 'Contact Clinic' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Your Appointment is in 1 Hour*\n\n*Dr. Sarah Johnson — Cardiology*\nRoom 204, 2nd Floor\nMediCare Plus Medical Center\n\nParking: Lot B (free with validation)\n\nPlease have your insurance card and photo ID ready at the front desk.\n\nWe look forward to seeing you shortly.',
        timestamp: '09:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Get Directions', value: 'https://maps.google.com/?q=MediCare+Plus' },
          { id: id(), type: 'quick_reply', label: 'Running Late' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Visit Summary*\n\nThank you for visiting MediCare Plus today.\n\n*Doctor:* Dr. Sarah Johnson, Cardiology\n*Date:* January 15, 2025\n\n*Next Steps:*\n- Prescription sent to CVS Pharmacy (Main St.)\n- Follow-up appointment: 3 months\n- Lab results available in 48 hours on your patient portal\n\nTake care of your heart — we\'re here whenever you need us.',
        footer: 'Rate your visit on the patient portal',
        timestamp: '11:30',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Patient Portal', value: 'https://medicareplus.com/portal' },
          { id: id(), type: 'quick_reply', label: 'Book Follow-up' },
        ],
      },
    ],
  },

  // 20. Order Tracking (utility, food)
  {
    id: id(),
    name: 'Order Tracking',
    description: 'Food delivery order lifecycle with real-time status updates, driver tracking, and rewards',
    category: 'utility',
    industry: 'food',
    businessProfile: { name: 'QuickBite', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Order Received!* 🎉\n\nYour order *#QB-7291* has been confirmed.\n\n*Preparation Time:* ~20 minutes\n*Chef Marco* is getting your meal ready.\n\nQuality check in progress — we\'ll notify you when it\'s out for delivery.',
        header: 'QUICKBITE',
        footer: 'Track your order in real time',
        timestamp: '12:30',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Track Order', value: 'https://quickbite.com/track/QB-7291' },
          { id: id(), type: 'quick_reply', label: 'Contact Restaurant' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Out for Delivery!* 🚗\n\nYour order *#QB-7291* is on its way!\n\n*Driver:* Alex M.\n*ETA:* ~15 minutes\n\nAlex will contact you upon arrival.',
        timestamp: '12:50',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Track Driver', value: 'https://quickbite.com/track/driver/QB-7291' },
          { id: id(), type: 'quick_reply', label: 'Contact Driver' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Order Delivered!* ✅\n\nYour order *#QB-7291* has been delivered.\n\nEnjoy your meal! How would you rate your experience?',
        timestamp: '13:05',
        buttons: [
          { id: id(), type: 'quick_reply', label: '5 Stars' },
          { id: id(), type: 'quick_reply', label: '4 Stars' },
          { id: id(), type: 'quick_reply', label: 'Report Issue' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: '5 Stars',
        timestamp: '13:10',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Thank You for 5 Stars!* ⭐\n\nWe\'re glad you enjoyed your meal!\n\n*50 QuickBite Coins Earned!*\nTotal Balance: 280 coins\n(Just 20 more for a free meal!)\n\nUse code *LOYAL* for free delivery on your next order.',
        footer: 'Rewards never expire',
        timestamp: '13:10',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Order Again', value: 'https://quickbite.com/menu' },
          { id: id(), type: 'quick_reply', label: 'View Rewards' },
        ],
      },
    ],
  },

  // 21. Plan Renewal (utility, telecom)
  {
    id: id(),
    name: 'Plan Renewal',
    description: 'Telecom plan renewal with comparison, upgrade options, and instant activation',
    category: 'utility',
    industry: 'telecom',
    businessProfile: { name: 'ConnectMobile', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Plan Expiring Soon!*\n\nYour current plan expires in *3 days*.\n\n*Current Plan:* Essential\n*Data:* 15 GB/month\n*Price:* $29/month\n\nRenew now to avoid service interruption.',
        header: 'CONNECTMOBILE',
        footer: 'Auto-renewal is currently off',
        timestamp: '09:00',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Renew Plan' },
          { id: id(), type: 'quick_reply', label: 'Upgrade' },
          { id: id(), type: 'quick_reply', label: 'Compare Plans' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Compare Plans',
        timestamp: '09:02',
      },
      {
        id: id(),
        sender: 'business',
        type: 'interactive',
        content: 'Here are all available plans. Choose the one that fits your needs:',
        timestamp: '09:02',
        listButtonLabel: 'View Plans',
        listSections: [
          {
            title: 'Basic Plans',
            items: [
              { id: id(), title: 'Starter — $19/mo', description: '5 GB data, unlimited calls & texts' },
              { id: id(), title: 'Essential — $29/mo', description: '15 GB data, unlimited calls & texts (current)' },
            ],
          },
          {
            title: 'Unlimited Plans',
            items: [
              { id: id(), title: 'Plus — $45/mo', description: '25 GB data, HD streaming, 5 GB hotspot' },
              { id: id(), title: 'Max — $59/mo', description: '50 GB data, 4K streaming, 20 GB hotspot' },
            ],
          },
          {
            title: 'Family Plans',
            items: [
              { id: id(), title: 'Share — $79/mo', description: '4 lines, 60 GB shared data, parental controls' },
            ],
          },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Unlimited Max',
        timestamp: '09:05',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Plan Upgraded Successfully!* ✅\n\n*Unlimited Max — $59/month*\nEffective immediately.\n\n*Your new benefits:*\n- 50 GB high-speed data\n- 20 GB mobile hotspot\n- 4K HD streaming included\n- International texting\n\n*Next billing date:* January 25',
        footer: 'Manage your plan anytime',
        timestamp: '09:05',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View Plan Details', value: 'https://connectmobile.com/plan/max' },
          { id: id(), type: 'quick_reply', label: 'Manage Add-ons' },
        ],
      },
    ],
  },

  // 22. Service Reminder (utility, automotive)
  {
    id: id(),
    name: 'Service Reminder',
    description: 'Vehicle service reminder with quote, scheduling, and booking confirmation',
    category: 'utility',
    industry: 'automotive',
    businessProfile: { name: 'AutoCare Pro', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Service Due!* 🔧\n\nYour *Tesla Model 3* is due for scheduled service at *15,000 miles*.\n\n*Recommended services:*\n- Tire rotation\n- Brake inspection\n- Software update\n\nBook your appointment today!',
        header: 'AUTOCARE PRO',
        footer: 'Service intervals keep your vehicle running smoothly',
        timestamp: '08:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Book Appointment', value: 'https://autocarepro.com/book' },
          { id: id(), type: 'quick_reply', label: 'Get Quote' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Get Quote',
        timestamp: '08:05',
      },
      {
        id: id(),
        sender: 'business',
        type: 'interactive',
        content: 'Here\'s your service quote for *Tesla Model 3*:',
        timestamp: '08:05',
        listButtonLabel: 'View Services',
        listSections: [
          {
            title: 'Required Services',
            items: [
              { id: id(), title: 'Tire Rotation — $45', description: 'Rotate all 4 tires for even wear' },
              { id: id(), title: 'Brake Inspection — $35', description: 'Full brake system diagnostic' },
              { id: id(), title: 'A/C Filter — $29', description: 'Replace cabin air conditioning filter' },
            ],
          },
          {
            title: 'Recommended Services',
            items: [
              { id: id(), title: 'Cabin Filter — $22', description: 'Replace cabin air filter' },
              { id: id(), title: 'Wiper Blades — $18', description: 'Replace front and rear wipers' },
            ],
          },
          {
            title: 'Optional Services',
            items: [
              { id: id(), title: 'Full Detail — $89', description: 'Interior and exterior full detail' },
              { id: id(), title: 'Ceramic Coating — $299', description: 'Long-lasting paint protection' },
            ],
          },
        ],
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Book All Required' },
          { id: id(), type: 'quick_reply', label: 'Customize' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Book All Required',
        timestamp: '08:10',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Appointment Booked!* ✅\n\n*Vehicle:* Tesla Model 3\n*Location:* AutoCare Pro Downtown\n*Date:* Saturday, January 11\n*Time:* 9:00 AM\n\n*Services:*\n- Tire rotation — $45\n- Brake inspection — $35\n- A/C filter replacement — $29\n- Software update — complimentary\n\n*Total:* $189 (tax included)\n\n*Loaner vehicle* available upon request.\n*Estimated time:* ~3 hours',
        footer: 'Free shuttle service available',
        timestamp: '08:10',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Get Directions', value: 'https://maps.google.com/?q=AutoCare+Pro+Downtown' },
          { id: id(), type: 'quick_reply', label: 'Add Services' },
        ],
      },
    ],
  },

  // 23. Class Reminder (utility, education)
  {
    id: id(),
    name: 'Class Reminder',
    description: 'Online class reminder with materials, join link, and post-class summary',
    category: 'utility',
    industry: 'education',
    businessProfile: { name: 'LearnPro Academy', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Class Reminder!* 📚\n\n*Advanced Python: ML Basics*\n*Today at 3:00 PM*\n\nYour class starts in 2 hours. Make sure you\'re ready!',
        header: 'LEARNPRO ACADEMY',
        footer: 'Attendance is recorded automatically',
        timestamp: '13:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Join Class', value: 'https://learnpro.com/class/python-ml' },
          { id: id(), type: 'quick_reply', label: 'View Materials' },
          { id: id(), type: 'quick_reply', label: 'Reschedule' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'View Materials',
        timestamp: '13:05',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Course Materials* 📂\n\n*Advanced Python: ML Basics*\n\n*Available resources:*\n- 📄 Lecture Slides (PDF)\n- 💻 Jupyter Notebook Starter\n- 📊 Dataset: iris.csv\n\n*Pre-reading:* Chapter 7 — Introduction to Decision Trees\n\nDownload all materials before class begins.',
        timestamp: '13:05',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Download Materials', value: 'https://learnpro.com/materials/python-ml' },
          { id: id(), type: 'quick_reply', label: 'Join Class' },
          { id: id(), type: 'quick_reply', label: 'Ask Question' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Join Class',
        timestamp: '14:55',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Class Complete!* 🎓\n\n*Advanced Python: ML Basics*\nDuration: 90 minutes\n\nRecording will be available in 2 hours.\n\n*Assignment:* Build a decision tree classifier\n*Due:* January 20\n\n*Quiz Score:* 85/100 — Great job!\n\n*Next Class:* Wednesday 3:00 PM\n*Topic:* Neural Networks Fundamentals',
        footer: 'Keep up the excellent work!',
        timestamp: '16:30',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View Recording', value: 'https://learnpro.com/recordings/python-ml' },
          { id: id(), type: 'quick_reply', label: 'Submit Assignment' },
        ],
      },
    ],
  },

  // 24. Policy Renewal (utility, insurance)
  {
    id: id(),
    name: 'Policy Renewal',
    description: 'Insurance policy renewal with benefits overview and instant renewal confirmation',
    category: 'utility',
    industry: 'insurance',
    businessProfile: { name: 'ShieldGuard', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Policy Renewal Reminder*\n\nYour health insurance policy is expiring soon.\n\n*Policy:* SG-HLT-284910\n*Expires:* January 15\n*Coverage:* $500,000\n*Premium:* $1,240/year\n\n🎉 *20% no-claim discount* available for renewal!',
        header: 'SHIELDGUARD',
        footer: 'Renew before expiry to maintain continuous coverage',
        timestamp: '10:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Renew Now', value: 'https://shieldguard.com/renew/SG-HLT-284910' },
          { id: id(), type: 'quick_reply', label: 'View Benefits' },
          { id: id(), type: 'quick_reply', label: 'Call Agent' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'View Benefits',
        timestamp: '10:05',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Your Policy Benefits* 🛡️\n\n*Coverage:* $500,000\n\n*Included benefits:*\n- 5,000+ network hospitals\n- Cashless claims at partner hospitals\n- Free annual health checkup\n- 24/7 teleconsultation\n- Pre & post hospitalization (60/90 days)\n\n*No-Claim Discount:* 20% off premium\n\nRenew now to keep all your benefits active.',
        timestamp: '10:05',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Renew Now', value: 'https://shieldguard.com/renew/SG-HLT-284910' },
          { id: id(), type: 'quick_reply', label: 'Upgrade Plan' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Renew Now',
        timestamp: '10:08',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Policy Renewed Successfully!* ✅\n\n*Policy:* SG-HLT-284910\n*Period:* Jan 16, 2025 — Jan 15, 2026\n*Premium:* $1,240 (20% no-claim discount applied)\n*Coverage:* $500,000\n\nDigital policy card sent to your email.\n\n*Free annual checkup* opens February 1 — book early for preferred slots!',
        footer: 'Thank you for choosing ShieldGuard',
        timestamp: '10:08',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Download Policy', value: 'https://shieldguard.com/policy/SG-HLT-284910' },
          { id: id(), type: 'quick_reply', label: 'Book Checkup' },
        ],
      },
    ],
  },

  // 25. Claims Status (utility, insurance)
  {
    id: id(),
    name: 'Claims Status',
    description: 'Insurance claim lifecycle with approval, settlement, and follow-up',
    category: 'utility',
    industry: 'insurance',
    businessProfile: { name: 'ShieldGuard', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Claim Filed Successfully!*\n\n*Claim ID:* CLM-2024-78432\n*Status:* Under Review\n*Estimated Processing:* 5–7 business days\n\nOur team is reviewing your documents. We\'ll update you at every step.',
        header: 'SHIELDGUARD',
        footer: 'Track your claim status anytime',
        timestamp: '11:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Track Claim', value: 'https://shieldguard.com/claims/CLM-2024-78432' },
          { id: id(), type: 'quick_reply', label: 'Upload Documents' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Claim Approved!* ✅\n\n*Claim ID:* CLM-2024-78432\n*Approved Amount:* $3,200\n*Settlement:* Direct to City General Hospital (cashless)\n\nSettlement is being processed.',
        timestamp: '14:00',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Acknowledged' },
          { id: id(), type: 'quick_reply', label: 'Query Amount' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Acknowledged',
        timestamp: '14:05',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Settlement Processed!* 💰\n\n*Claim ID:* CLM-2024-78432\n*Amount Paid:* $3,200 to City General Hospital\n*Your Out-of-Pocket:* $250 (deductible)\n*Remaining Annual Limit:* $496,800\n\nReceipt and settlement details have been emailed to you.',
        timestamp: '16:00',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'View Claim History' },
          { id: id(), type: 'quick_reply', label: 'Download Receipt' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Your Receipt is Ready!*\n\nClaim receipt for CLM-2024-78432 has been emailed to your registered address.\n\nAccess all your claim documents, receipts, and policy details on the ShieldGuard app.',
        footer: 'All documents stored securely for 7 years',
        timestamp: '16:05',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Open App', value: 'https://shieldguard.com/app' },
          { id: id(), type: 'quick_reply', label: 'File New Claim' },
        ],
      },
    ],
  },

  // 26. Utility Bill Payment (utility, government)
  {
    id: id(),
    name: 'Utility Bill Payment',
    description: 'Electricity bill payment with green energy enrollment and savings tips',
    category: 'utility',
    industry: 'government',
    businessProfile: { name: 'CityPower', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Electricity Bill — December 2024*\n\n*Account:* 4829-7381\n*Amount Due:* $87.50\n*Due Date:* January 10\n\nPay on time to avoid late fees.',
        header: 'CITYPOWER',
        footer: 'Paperless billing is enabled',
        timestamp: '08:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Pay Now', value: 'https://citypower.com/pay/4829-7381' },
          { id: id(), type: 'quick_reply', label: 'Download Bill' },
          { id: id(), type: 'quick_reply', label: 'Usage History' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Pay Now',
        timestamp: '08:05',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Payment Confirmed!* ✅\n\n*Amount:* $87.50\n*Transaction:* TXN-CP-29384\n*Account:* 4829-7381\n\nThank you for your payment!\n*Next bill due:* February 10',
        timestamp: '08:05',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Enroll Green Plan' },
          { id: id(), type: 'quick_reply', label: 'More Tips' },
          { id: id(), type: 'quick_reply', label: 'Done' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Enroll Green Plan',
        timestamp: '08:10',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Enrolled in CityPower Green Plan!* 🌱\n\nYou\'re now part of our green energy initiative!\n\n*Benefits:*\n- Off-peak rate discounts\n- Monthly energy insights & tips\n- Paperless billing\n- Support renewable energy\n\n*Estimated Annual Savings:* $180\n*Effective:* Next billing cycle',
        footer: 'Together we make a greener city',
        timestamp: '08:10',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View Green Dashboard', value: 'https://citypower.com/green/dashboard' },
          { id: id(), type: 'quick_reply', label: 'Share with Friends' },
        ],
      },
    ],
  },

  // 27. Service Outage Alert (utility, government)
  {
    id: id(),
    name: 'Service Outage Alert',
    description: 'Water service maintenance notification with restoration updates and quality checks',
    category: 'utility',
    industry: 'government',
    businessProfile: { name: 'WaterWorks', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Scheduled Maintenance Notice* 🔧\n\n*Date:* January 10\n*Time:* 10:00 AM — 2:00 PM\n*Area:* Oak District\n\nWater service will be temporarily interrupted during maintenance.\n\nPlease store water for essential use.',
        header: 'WATERWORKS',
        footer: 'We apologize for the inconvenience',
        timestamp: '08:00',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Acknowledged' },
          { id: id(), type: 'quick_reply', label: 'Alternate Supply' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Service Restored!* ✅\n\nMaintenance completed at *1:45 PM* — ahead of schedule.\n\nAll systems are back to normal. Water is safe for immediate use.\n\nThank you for your patience.',
        timestamp: '13:45',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Thank You' },
          { id: id(), type: 'quick_reply', label: 'Still an Issue' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*48-Hour Quality Check* 🔬\n\nAll water quality readings are *normal* following yesterday\'s maintenance.\n\nIs your water service working properly?',
        timestamp: '14:00',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'All Good' },
          { id: id(), type: 'quick_reply', label: 'Still an Issue' },
          { id: id(), type: 'quick_reply', label: 'Low Pressure' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'All Good',
        timestamp: '14:10',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Maintenance Ticket Closed* ✅\n\n*Ticket:* WW-MTN-4829\n*Status:* Resolved\n\nNext scheduled maintenance: *February 15* (no service disruption expected).\n\nFor any issues, call *(555) 123-4567* — we\'re here 24/7.',
        footer: 'Thank you for being a valued customer',
        timestamp: '14:10',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Rate Service' },
          { id: id(), type: 'cta_url', label: 'Service Schedule', value: 'https://waterworks.com/schedule' },
        ],
      },
    ],
  },

  // 28. Citizen Service Request (utility, government)
  {
    id: id(),
    name: 'Citizen Service Request',
    description: 'Municipal complaint lifecycle with real-time updates, resolution, and feedback',
    category: 'utility',
    industry: 'government',
    businessProfile: { name: 'Municipal Services', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Complaint Registered!*\n\n*Ticket:* #MUN-2024-45231\n*Issue:* Pothole at Oak Street & 5th Avenue\n*Assigned to:* Roads Department\n*Estimated Resolution:* 5 business days\n\nYou\'ll receive updates as work progresses.',
        header: 'MUNICIPAL SERVICES',
        footer: 'Track all complaints on the 311 portal',
        timestamp: '09:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Track Status', value: 'https://municipal.com/track/MUN-2024-45231' },
          { id: id(), type: 'quick_reply', label: 'Escalate' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Work In Progress* 🚧\n\nRepair crew has been dispatched to Oak Street & 5th Avenue.\n\n*Road partially closed* — please use alternate routes.\n*Expected completion:* Tomorrow',
        timestamp: '11:00',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Thanks' },
          { id: id(), type: 'quick_reply', label: 'Not Resolved' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Issue Resolved!* ✅\n\nThe pothole at Oak Street & 5th Avenue has been repaired on *January 12*.\n\nQuality inspection completed and approved.\n\nAre you satisfied with the resolution?',
        timestamp: '15:00',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Satisfied' },
          { id: id(), type: 'quick_reply', label: 'Not Satisfied' },
          { id: id(), type: 'quick_reply', label: 'Related Issue' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Satisfied',
        timestamp: '15:10',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Ticket Closed* ✅\n\n*Ticket:* MUN-2024-45231\n*Resolution:* Pothole repaired\n*Resolved in:* 4 days\n\nYour feedback helps us improve city services. Thank you for being an active citizen!',
        footer: 'Your city, your voice',
        timestamp: '15:10',
        buttons: [
          { id: id(), type: 'cta_url', label: '311 Portal', value: 'https://municipal.com/311' },
          { id: id(), type: 'quick_reply', label: 'Report New Issue' },
        ],
      },
    ],
  },

  // 29. Loan Application Status (utility, lending)
  {
    id: id(),
    name: 'Loan Application Status',
    description: 'Personal loan lifecycle from application to disbursement with EMI details',
    category: 'utility',
    industry: 'lending',
    businessProfile: { name: 'QuickLoan', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Loan Application Received!*\n\n*Application ID:* QL-APP-48291\n*Status:* Under Review\n*Verification:* 24–48 hours\n\nOur team is reviewing your application. We\'ll notify you once it\'s processed.',
        header: 'QUICKLOAN',
        footer: 'Track your application status anytime',
        timestamp: '10:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Track Status', value: 'https://quickloan.com/track/QL-APP-48291' },
          { id: id(), type: 'quick_reply', label: 'Upload Documents' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Loan Approved!* 🎉\n\n*Amount:* $25,000\n*Interest Rate:* 9.5% p.a.\n*Tenure:* 48 months\n*Monthly EMI:* $632/month\n\nAccept the offer to proceed with disbursement.',
        timestamp: '14:00',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Accept Offer' },
          { id: id(), type: 'quick_reply', label: 'View Schedule' },
          { id: id(), type: 'quick_reply', label: 'Negotiate' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Accept Offer',
        timestamp: '14:10',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Loan Disbursed!* 💰\n\n*Amount Credited:* $25,000\n*To Account:* ****4829\n*Loan ID:* QL-PL-29384\n*First EMI:* February 1\n\nLoan agreement has been emailed to your registered address.',
        timestamp: '16:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View Agreement', value: 'https://quickloan.com/agreement/QL-PL-29384' },
          { id: id(), type: 'quick_reply', label: 'EMI Schedule' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Welcome to QuickLoan!*\n\nYour first EMI of *$632* is due *February 1*. Auto-debit has been set up.\n\n*Download our app* to:\n- Check loan balance\n- Make prepayments\n- Download tax certificates\n\n*Support available 24/7* — we\'re here to help!',
        footer: 'Manage your loan on the go',
        timestamp: '16:05',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Download App', value: 'https://quickloan.com/app' },
          { id: id(), type: 'quick_reply', label: 'Prepayment Info' },
          { id: id(), type: 'quick_reply', label: 'Tax Certificate' },
        ],
      },
    ],
  },

  // 30. EMI Payment Reminder (utility, lending)
  {
    id: id(),
    name: 'EMI Payment Reminder',
    description: 'Home loan EMI lifecycle with payment confirmation, rewards, and rate reduction',
    category: 'utility',
    industry: 'lending',
    businessProfile: { name: 'HomeLoan Bank', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*EMI Payment Reminder*\n\n*Amount Due:* $1,450\n*Due Date:* January 15\n*Loan:* Home Loan HL-****7823\n*Auto-Debit:* Account ****4829\n\nEnsure sufficient balance for auto-debit.',
        header: 'HOMELOAN BANK',
        footer: 'Auto-debit will be processed on the due date',
        timestamp: '09:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Pay EMI Now', value: 'https://homeloanbank.com/pay/HL-7823' },
          { id: id(), type: 'quick_reply', label: 'View Statement' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*EMI Payment Received!* ✅\n\n*Amount Paid:* $1,450\n*Outstanding Principal:* $285,000\n*EMIs Completed:* 24 of 360\n\nThank you for your on-time payment!',
        timestamp: '10:00',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'View Statement' },
          { id: id(), type: 'quick_reply', label: 'Prepay Options' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Great Payment History!* 🌟\n\nYou\'ve made *24 consecutive on-time payments*. You now qualify for:\n\n*1. Interest Rate Reduction*\nCurrent: 7.2% → New: *6.8%*\nSave $65/month!\n\n*2. Top-Up Loan*\nUp to *$30,000* at preferential rates\n\nWould you like to take advantage of either offer?',
        timestamp: '10:05',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Rate Reduction' },
          { id: id(), type: 'quick_reply', label: 'Top-up Loan' },
          { id: id(), type: 'quick_reply', label: 'No Thanks' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Rate Reduction',
        timestamp: '10:10',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Rate Reduction Approved!* ✅\n\n*New Interest Rate:* 6.8% (was 7.2%)\n*New Monthly EMI:* $1,385 (was $1,450)\n*Monthly Savings:* $65\n*Total Savings Over Tenure:* $14,040\n\nUpdated repayment schedule has been emailed to you.',
        footer: 'Thank you for banking with us',
        timestamp: '10:10',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View New Schedule', value: 'https://homeloanbank.com/schedule/HL-7823' },
          { id: id(), type: 'quick_reply', label: 'Thank You' },
        ],
      },
    ],
  },

  // 31. Subscription Renewal (utility, media)
  {
    id: id(),
    name: 'Subscription Renewal',
    description: 'Streaming service renewal with plan comparison and annual upgrade savings',
    category: 'utility',
    industry: 'media',
    businessProfile: { name: 'StreamPlus', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Subscription Expiring Soon!*\n\nYour StreamPlus subscription expires *January 20*.\n\n*Current Plan:* Premium Monthly\n*Price:* $15/month\n\nRenew now to keep watching without interruption!',
        header: 'STREAMPLUS',
        footer: 'Don\'t lose your watchlist and profiles',
        timestamp: '10:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Renew Plan', value: 'https://streamplus.com/renew' },
          { id: id(), type: 'quick_reply', label: 'Explore Plans' },
          { id: id(), type: 'quick_reply', label: 'Cancel' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Explore Plans',
        timestamp: '10:05',
      },
      {
        id: id(),
        sender: 'business',
        type: 'interactive',
        content: 'Choose the plan that\'s right for you:',
        timestamp: '10:05',
        listButtonLabel: 'Compare Plans',
        listSections: [
          {
            title: 'Monthly Plans',
            items: [
              { id: id(), title: 'Basic — $8/mo', description: '1 screen, SD quality' },
              { id: id(), title: 'Standard — $12/mo', description: '2 screens, HD quality' },
              { id: id(), title: 'Premium — $15/mo', description: '4 screens, 4K + HDR quality' },
            ],
          },
          {
            title: 'Annual Plans (Save More!)',
            items: [
              { id: id(), title: 'Basic Annual — $80/yr', description: '1 screen, SD — Save $16/year' },
              { id: id(), title: 'Standard Annual — $120/yr', description: '2 screens, HD — Save $24/year' },
              { id: id(), title: 'Premium Annual — $144/yr', description: '4 screens, 4K + HDR — Save $36/year' },
            ],
          },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Premium Annual',
        timestamp: '10:10',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Subscription Renewed!* 🎬\n\n*Plan:* StreamPlus Premium Annual\n*Price:* $144/year (save $36 vs monthly)\n*Valid Until:* December 2025\n\n*Your benefits:*\n- 4K + HDR quality\n- 4 simultaneous screens\n- Offline downloads\n\nYour watchlist and profiles are intact. Enjoy!',
        footer: 'Stream anytime, anywhere',
        timestamp: '10:10',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Start Watching', value: 'https://streamplus.com/browse' },
          { id: id(), type: 'quick_reply', label: 'Share with Family' },
        ],
      },
    ],
  },

  // 32. Shipment Tracking (utility, logistics)
  {
    id: id(),
    name: 'Shipment Tracking',
    description: 'Full shipment lifecycle from creation to delivery with rating and referral',
    category: 'utility',
    industry: 'logistics',
    businessProfile: { name: 'SwiftShip', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Shipment Created!* 📦\n\n*Tracking ID:* SS-748291\n*Origin:* New York, NY\n*Destination:* Los Angeles, CA\n*Pickup:* January 10\n*Est. Delivery:* January 14\n\nCurrently in transit — departed NYC sorting facility. Now at *Chicago Hub*.',
        header: 'SWIFTSHIP',
        footer: 'Real-time tracking available 24/7',
        timestamp: '09:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Track Shipment', value: 'https://swiftship.com/track/SS-748291' },
          { id: id(), type: 'quick_reply', label: 'Edit Details' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Out for Delivery!* 🚚\n\n*Tracking ID:* SS-748291\n*Driver:* Mike T.\n*ETA:* 2:00 PM today\n\nYour package is on its way!',
        timestamp: '10:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Track Live', value: 'https://swiftship.com/live/SS-748291' },
          { id: id(), type: 'quick_reply', label: 'Reschedule' },
          { id: id(), type: 'quick_reply', label: 'Change Address' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Delivered!* ✅\n\n*Tracking ID:* SS-748291\n*Delivered at:* 1:52 PM\n*Signed by:* You\n\nHow was your delivery experience?',
        timestamp: '13:52',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Rate Delivery' },
          { id: id(), type: 'quick_reply', label: 'Return Package' },
          { id: id(), type: 'quick_reply', label: 'View POD' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Rate Delivery',
        timestamp: '14:00',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Thanks for Your Feedback!* ⭐\n\nWe\'re glad you had a great experience.\n\n*Refer a Friend — Both Get 20% Off!*\nShare code: *REFER20*\n\nShip with SwiftShip again for guaranteed on-time delivery.',
        footer: 'Your satisfaction is our priority',
        timestamp: '14:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Ship a Package', value: 'https://swiftship.com/ship' },
          { id: id(), type: 'quick_reply', label: 'Refer a Friend' },
        ],
      },
    ],
  },

  // 33. Delivery Scheduling (utility, logistics)
  {
    id: id(),
    name: 'Delivery Scheduling',
    description: 'Failed delivery rescheduling with time slot selection and successful redelivery',
    category: 'utility',
    industry: 'logistics',
    businessProfile: { name: 'ExpressDeliver', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'interactive',
        content: '*Delivery Attempt Failed*\n\nWe tried to deliver your package *ED-748291* but no one was home.\n\nPlease select a new delivery time:',
        header: 'EXPRESSDELIVER',
        footer: 'Free rescheduling — no extra charges',
        timestamp: '14:00',
        listButtonLabel: 'Select Time Slot',
        listSections: [
          {
            title: 'Tomorrow',
            items: [
              { id: id(), title: '9 AM — 12 PM', description: 'Morning delivery slot' },
              { id: id(), title: '12 PM — 3 PM', description: 'Afternoon delivery slot' },
              { id: id(), title: '3 PM — 6 PM', description: 'Evening delivery slot' },
            ],
          },
          {
            title: 'Day After Tomorrow',
            items: [
              { id: id(), title: '9 AM — 12 PM', description: 'Morning delivery slot' },
              { id: id(), title: '12 PM — 3 PM', description: 'Afternoon delivery slot' },
              { id: id(), title: '3 PM — 6 PM', description: 'Evening delivery slot' },
            ],
          },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Tomorrow 9 AM - 12 PM',
        timestamp: '14:05',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Delivery Rescheduled!* ✅\n\n*Package:* ED-748291\n*New Delivery:* Tomorrow, 9 AM — 12 PM\n\nThe driver will call you *30 minutes* before arrival.',
        timestamp: '14:05',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Track Package', value: 'https://expressdeliver.com/track/ED-748291' },
          { id: id(), type: 'quick_reply', label: 'Special Instructions' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Out for Delivery!* 🚚\n\n*Package:* ED-748291\n*Driver:* Alex M.\n*ETA:* 10:30 AM\n\nAlex will be there shortly!',
        timestamp: '10:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Track Live', value: 'https://expressdeliver.com/live/ED-748291' },
          { id: id(), type: 'quick_reply', label: "I'm Home" },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Delivered!* ✅\n\n*Package:* ED-748291\n*Received at:* 10:25 AM\n*Signature:* Captured\n\nHow was the rescheduling experience?',
        footer: 'Your feedback helps us improve',
        timestamp: '10:25',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Easy' },
          { id: id(), type: 'quick_reply', label: 'Could Be Better' },
          { id: id(), type: 'quick_reply', label: 'Difficult' },
        ],
      },
    ],
  },

  // 34. Proof of Delivery (utility, logistics)
  {
    id: id(),
    name: 'Proof of Delivery',
    description: 'Delivery confirmation with photo proof, agent rating, and loyalty points',
    category: 'utility',
    industry: 'logistics',
    businessProfile: { name: 'CourierFast', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Delivered!* ✅\n\n*Package:* CF-392847\n*Delivered at:* 3:15 PM\n*Photo proof* of delivery is available.\n\nPlease confirm receipt of your package.',
        header: 'COURIERFAST',
        footer: 'Photo proof stored for 30 days',
        timestamp: '15:15',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View Photo Proof', value: 'https://courierfast.com/proof/CF-392847' },
          { id: id(), type: 'quick_reply', label: 'Report Issue' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Package received, thanks!',
        timestamp: '15:20',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Rate Your Delivery Agent* ⭐\n\nHow was your experience with *Rajesh*?',
        timestamp: '15:20',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Excellent' },
          { id: id(), type: 'quick_reply', label: 'Okay' },
          { id: id(), type: 'quick_reply', label: 'Poor' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Excellent',
        timestamp: '15:22',
      },
      {
        id: id(),
        sender: 'business',
        type: 'interactive',
        content: '*Thank You!* Rajesh will be recognized for great service.\n\n*25 CourierFast Points Earned!*\nTotal: 150 points (50 more for a free local delivery!)\n\nNeed to ship something? Choose a package type:',
        footer: 'Points never expire',
        timestamp: '15:22',
        listButtonLabel: 'Select Package',
        listSections: [
          {
            title: 'Quick Ship',
            items: [
              { id: id(), title: 'Document Envelope — $4.99', description: 'Letters, documents, small items' },
              { id: id(), title: 'Small Parcel (2 kg) — $7.99', description: 'Books, accessories, small electronics' },
              { id: id(), title: 'Medium Box (10 kg) — $12.99', description: 'Clothing, home goods, gifts' },
            ],
          },
          {
            title: 'Special Handling',
            items: [
              { id: id(), title: 'Fragile Handling — +$3.00', description: 'Extra padding and careful handling' },
              { id: id(), title: 'Same-Day Delivery — +$8.00', description: 'Delivered within hours' },
            ],
          },
        ],
      },
    ],
  },

  // 35. Return & Refund Status (utility, ecommerce)
  {
    id: id(),
    name: 'Return & Refund Status',
    description: 'Product return lifecycle with refund processing and alternative recommendations',
    category: 'utility',
    industry: 'ecommerce',
    businessProfile: { name: 'ShopExpress', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Return Approved!* ✅\n\n*Item:* Wireless Headphones\n*Order:* SE-29384\n*Pickup Scheduled:* January 12\n\nPlease keep the item packed and ready for pickup.',
        header: 'SHOPEXPRESS',
        footer: 'Free returns within 30 days',
        timestamp: '10:00',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Ready for Pickup' },
          { id: id(), type: 'quick_reply', label: 'Reschedule' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Item Picked Up!* 📦\n\nYour return is in transit to our warehouse.\n\n*Refund Processing:* 5–7 business days after item inspection.\n\nWe\'ll notify you once the refund is processed.',
        timestamp: '11:00',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Track Return', value: 'https://shopexpress.com/returns/SE-29384' },
          { id: id(), type: 'quick_reply', label: 'Refund Status' },
        ],
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Refund Processed!* 💰\n\n*Amount:* $79.99\n*Refunded to:* Visa ****4829\n*Transaction:* REF-SE-29384\n\nPlease allow 2–3 business days for the amount to reflect.',
        timestamp: '16:00',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'See Alternatives' },
          { id: id(), type: 'quick_reply', label: 'No Thanks' },
          { id: id(), type: 'quick_reply', label: 'Refund Status' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'See Alternatives',
        timestamp: '16:05',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Top Alternatives for You:*\n\n1. *Sony WH-1000XM5* — $79.99\n   Noise cancelling, 30hr battery\n\n2. *AirPods Pro* — $74.99\n   Active noise cancelling, spatial audio\n\n3. *Bose QC45* — $84.99\n   Premium comfort, 24hr battery\n\nAll come with *free 30-day returns*.\n\nUse code *SWITCH10* for 10% off!',
        footer: 'Free shipping on all headphones',
        timestamp: '16:05',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Shop Headphones', value: 'https://shopexpress.com/headphones' },
          { id: id(), type: 'quick_reply', label: 'Add to Cart' },
        ],
      },
    ],
  },

  // =====================================================================
  // AUTHENTICATION TEMPLATES
  // =====================================================================

  // 36. Verification OTP (authentication, ecommerce)
  {
    id: id(),
    name: 'Verification OTP',
    description: 'Account verification with OTP, 2FA setup, and welcome offer',
    category: 'authentication',
    industry: 'ecommerce',
    businessProfile: { name: 'SecureApp', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Your Verification Code*\n\n*482910*\n\nThis code is valid for *10 minutes*.\n\n⚠️ *Never share this code with anyone.* SecureApp will never ask for your code via call or email.',
        header: 'SECUREAPP',
        footer: 'Code expires in 10 minutes',
        timestamp: '12:00',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Copy Code' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: '482910',
        timestamp: '12:01',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Account Verified!* ✅\n\nYour account is now active and secure.\n\nFor added security, we recommend setting up *two-factor authentication (2FA)*.',
        timestamp: '12:01',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Enable 2FA' },
          { id: id(), type: 'quick_reply', label: 'Skip for Now' },
          { id: id(), type: 'quick_reply', label: 'Browse Products' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Browse Products',
        timestamp: '12:03',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Welcome to SecureApp!* 🎉\n\nAs a new member, enjoy:\n\n*20% off your first order!*\nCode: *WELCOME20*\nValid for 7 days\n\n*Free shipping* on orders over $30.\n\nStart exploring our top deals!',
        footer: 'Code valid for one-time use',
        timestamp: '12:03',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Start Shopping', value: 'https://secureapp.com/shop' },
          { id: id(), type: 'quick_reply', label: 'View Deals' },
        ],
      },
    ],
  },

  // 37. Login Code (authentication, finance)
  {
    id: id(),
    name: 'Login Code',
    description: 'Secure bank login with OTP, session info, and account summary',
    category: 'authentication',
    industry: 'finance',
    businessProfile: { name: 'SecureBank', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Login Verification*\n\nYour one-time password:\n\n*739201*\n\nValid for *5 minutes*.\n\n⚠️ *Do not share this code.* SecureBank will never call to ask for your OTP.',
        header: 'SECUREBANK',
        footer: 'Secure login powered by 256-bit encryption',
        timestamp: '18:30',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'One-Tap Login' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'One-Tap Login',
        timestamp: '18:30',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Logged In Successfully!* ✅\n\n*Last Login:* December 14, 6:30 PM\n*Device:* Chrome / Windows\n*Location:* Verified\n\nNo suspicious activity detected on your account.',
        timestamp: '18:31',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Check Balance' },
          { id: id(), type: 'quick_reply', label: 'Transfer Funds' },
          { id: id(), type: 'quick_reply', label: 'Pay Bills' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Check Balance',
        timestamp: '18:32',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Account Summary*\n\n*Savings:* $3,421.08\n*Checking:* $1,890.55\n*Fixed Deposit:* $10,000.00 (matures Apr 2025)\n\n*Total:* $15,311.63\n\n*Last Transaction:*\n$234.50 — Amazon.com (Dec 15)',
        footer: 'Balances updated in real time',
        timestamp: '18:32',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Full Statement', value: 'https://securebank.com/statement/full' },
          { id: id(), type: 'quick_reply', label: 'Transfer' },
          { id: id(), type: 'quick_reply', label: 'Log Out' },
        ],
      },
    ],
  },

  // 38. Transaction 2FA (authentication, finance)
  {
    id: id(),
    name: 'Transaction 2FA',
    description: 'Two-factor authentication for high-value transactions with receipt and confirmation',
    category: 'authentication',
    industry: 'finance',
    businessProfile: { name: 'PaySecure', isVerified: true },
    messages: [
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Transaction Verification Required*\n\n*2FA Code:* 581742\n\n*Transaction Details:*\nAmount: $1,250.00\nTo: ABC Corp\n\nValid for *5 minutes*.\n\n⚠️ Only approve if you initiated this transaction.',
        header: 'PAYSECURE',
        footer: 'Never share your 2FA code',
        timestamp: '11:45',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Approve' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: '581742',
        timestamp: '11:46',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Transaction Verified!* ✅\n\n*$1,250.00* sent to *ABC Corp*\n*Transaction ID:* PS-TXN-829374\n*Remaining Balance:* $4,750.00\n\nReceipt has been emailed to your registered address.',
        timestamp: '11:46',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'View Receipt' },
          { id: id(), type: 'quick_reply', label: 'Set Up Recurring' },
          { id: id(), type: 'quick_reply', label: 'Done' },
        ],
      },
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'View Receipt',
        timestamp: '11:48',
      },
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Payment Receipt*\n\n*Amount:* $1,250.00\n*To:* ABC Corp\n*Date:* December 15, 2024 — 11:45 AM\n*From:* Account ****4829\n*Method:* Bank Transfer\n*Status:* Completed\n*Reference:* PS-TXN-829374',
        footer: 'Keep this for your records',
        timestamp: '11:48',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Download PDF', value: 'https://paysecure.com/receipt/PS-TXN-829374' },
          { id: id(), type: 'quick_reply', label: 'New Payment' },
        ],
      },
    ],
  },
];

// =====================================================================
// UTILITY FUNCTIONS
// =====================================================================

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
