import type { FlowTemplate } from '../types';
import { v4 as uuidv4 } from 'uuid';
function id() { return uuidv4(); }

export const marketing1: FlowTemplate[] = [
  // ─────────────────────────────────────────────
  // #1 Product Launch — ecommerce (StyleHub)
  // ─────────────────────────────────────────────
  {
    id: id(),
    name: 'Product Launch — New Collection',
    description: 'Announce a new fashion collection with a lifestyle hero shot, product carousel, cart summary, and order confirmation with referral cross-sell.',
    category: 'marketing',
    industry: 'ecommerce',
    businessProfile: {
      name: 'StyleHub',
      avatarUrl: 'https://ui-avatars.com/api/?name=StyleHub&background=E91E63&color=fff',
      isVerified: true,
    },
    messages: [
      // Msg1: image — lifestyle hero shot
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: 'Introducing the *Spring/Summer 2026 Collection* — bold silhouettes, effortless elegance.\n\nFrom breezy linens to statement accessories, this drop has everything you need to own the season.\n\n_Limited quantities available. First come, first styled._',
        mediaUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
        mediaType: 'image',
        header: 'New Arrival',
        footer: 'StyleHub — Dress Your Ambition',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Shop Now' },
          { id: id(), type: 'quick_reply', label: 'See Lookbook' },
          { id: id(), type: 'quick_reply', label: 'Not Interested' },
        ],
        timestamp: '10:00 AM',
      },
      // Msg2: user quick_reply "Shop Now"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Shop Now',
        timestamp: '10:01 AM',
      },
      // Msg3: carousel — 4 product cards
      {
        id: id(),
        sender: 'business',
        type: 'carousel',
        content: 'Here are our top picks from the new collection. Swipe through and add your favourites to cart!',
        header: 'Spring/Summer 2026 Picks',
        footer: 'Free shipping on orders over $75',
        carouselCards: [
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
            mediaType: 'image',
            title: 'Linen Breeze Blazer',
            body: 'Relaxed-fit blazer in 100% organic linen. Available in Sand, Ivory & Slate.',
            price: '$89.99',
            buttons: [
              { id: id(), type: 'quick_reply', label: 'Add to Cart' },
              { id: id(), type: 'cta_url', label: 'View Details', value: 'https://stylehub.com/products/linen-blazer' },
            ],
          },
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1434389677669-e08b4cda3a20?w=800&q=80',
            mediaType: 'image',
            title: 'Sunset Maxi Dress',
            body: 'Flowing maxi dress with hand-painted sunset print. Perfect for brunch or beach.',
            price: '$64.99',
            buttons: [
              { id: id(), type: 'quick_reply', label: 'Add to Cart' },
              { id: id(), type: 'cta_url', label: 'View Details', value: 'https://stylehub.com/products/sunset-maxi' },
            ],
          },
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
            mediaType: 'image',
            title: 'Canvas Crossbody Bag',
            body: 'Water-resistant canvas with brass hardware. Adjustable strap, 3 compartments.',
            price: '$49.99',
            buttons: [
              { id: id(), type: 'quick_reply', label: 'Add to Cart' },
              { id: id(), type: 'cta_url', label: 'View Details', value: 'https://stylehub.com/products/canvas-crossbody' },
            ],
          },
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
            mediaType: 'image',
            title: 'Retro Runner Sneakers',
            body: 'Vintage-inspired sneakers with memory-foam insoles. Unisex sizing.',
            price: '$74.99',
            buttons: [
              { id: id(), type: 'quick_reply', label: 'Add to Cart' },
              { id: id(), type: 'cta_url', label: 'View Details', value: 'https://stylehub.com/products/retro-runners' },
            ],
          },
        ],
        timestamp: '10:01 AM',
      },
      // Msg4: user quick_reply "Add to Cart"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Add to Cart',
        timestamp: '10:02 AM',
      },
      // Msg5: text — cart summary with cross-sell
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Your Cart* 🛒\n\n1x Linen Breeze Blazer — $89.99\n\n*Subtotal:* $89.99\n*Shipping:* FREE\n*Total:* *$89.99*\n\n_Complete your purchase now or keep browsing — pair it with our new sneakers for a complete look!_',
        header: 'Cart Summary',
        footer: 'Secure checkout powered by StyleHub Pay',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Complete Purchase', value: 'https://stylehub.com/checkout/cart-abc123' },
          { id: id(), type: 'quick_reply', label: 'Add More Items' },
        ],
        timestamp: '10:02 AM',
      },
      // Msg6: user "Complete Purchase"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Complete Purchase',
        timestamp: '10:03 AM',
      },
      // Msg7: text — order confirmation with referral cross-sell
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Order Confirmed!* ✅\n\n*Order #:* STH-2026-48291\n*Item:* Linen Breeze Blazer\n*Total Paid:* $89.99\n*Estimated Delivery:* March 20–22, 2026\n\nYou\'ll receive shipping updates right here in this chat.\n\n_Love your style? Share StyleHub with a friend and you both get *$15 off* your next order!_',
        header: 'Thank You for Your Order!',
        footer: 'StyleHub — Dress Your Ambition',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Track Order', value: 'https://stylehub.com/orders/STH-2026-48291' },
          { id: id(), type: 'quick_reply', label: 'Share with Friends' },
        ],
        timestamp: '10:03 AM',
      },
    ],
  },

  // ─────────────────────────────────────────────
  // #2 Flash Sale — ecommerce (MegaMart)
  // ─────────────────────────────────────────────
  {
    id: id(),
    name: 'Flash Sale — 48-Hour Deals',
    description: 'Vibrant flash sale campaign with deal categories, product detail view, checkout confirmation, and bundle upsell.',
    category: 'marketing',
    industry: 'ecommerce',
    businessProfile: {
      name: 'MegaMart',
      avatarUrl: 'https://ui-avatars.com/api/?name=MegaMart&background=FF6F00&color=fff',
      isVerified: true,
    },
    messages: [
      // Msg1: image — sale banner
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: '*FLASH SALE IS LIVE!* ⚡\n\nUp to *70% off* across Electronics, Fashion & Home.\n\nThousands of items. 48 hours only. Once it\'s gone, it\'s gone.\n\n_Don\'t miss out — our last flash sale sold out in 12 hours!_',
        mediaUrl: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800&q=80',
        mediaType: 'image',
        header: '⚡ 48-Hour Flash Sale',
        footer: 'Ends midnight tomorrow',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Shop Deals' },
          { id: id(), type: 'quick_reply', label: 'Set Reminder' },
        ],
        timestamp: '9:00 AM',
      },
      // Msg2: user "Shop Deals"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Shop Deals',
        timestamp: '9:01 AM',
      },
      // Msg3: interactive list — 3 sections
      {
        id: id(),
        sender: 'business',
        type: 'interactive',
        content: 'Browse our hottest deals by category. Tap a section to explore, then select any item for full details and checkout.',
        header: 'Flash Sale Categories',
        footer: 'Prices valid while stocks last',
        listButtonLabel: 'Browse Deals',
        listSections: [
          {
            title: 'Electronics',
            items: [
              { id: id(), title: 'Wireless Earbuds Pro', description: '~$129~ NOW $49 — 62% off | Noise-cancelling, 30hr battery' },
              { id: id(), title: '4K Streaming Stick', description: '~$59~ NOW $24 — 59% off | HDR10+, voice remote included' },
              { id: id(), title: 'Smart Watch Series 5', description: '~$299~ NOW $149 — 50% off | Heart rate, GPS, 5ATM water' },
            ],
          },
          {
            title: 'Fashion',
            items: [
              { id: id(), title: 'Premium Denim Jacket', description: '~$120~ NOW $48 — 60% off | Vintage wash, all sizes' },
              { id: id(), title: 'Running Shoes Air Max', description: '~$160~ NOW $64 — 60% off | Lightweight, responsive sole' },
            ],
          },
          {
            title: 'Home',
            items: [
              { id: id(), title: 'Robot Vacuum X200', description: '~$399~ NOW $159 — 60% off | LiDAR mapping, self-emptying' },
              { id: id(), title: 'Memory Foam Pillow Set', description: '~$89~ NOW $35 — 61% off | Cooling gel, pack of 2' },
              { id: id(), title: 'LED Desk Lamp Pro', description: '~$75~ NOW $29 — 61% off | Wireless charging base, dimmable' },
            ],
          },
        ],
        timestamp: '9:01 AM',
      },
      // Msg4: user selects item
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Wireless Earbuds Pro',
        timestamp: '9:02 AM',
      },
      // Msg5: image — product detail
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: '*Wireless Earbuds Pro*\n\n*Sale Price:* ~$129~ *$49* (Save $80!)\n\n*Key Features:*\n• Active Noise Cancellation\n• 30-hour total battery life\n• IPX5 water resistance\n• Bluetooth 5.3\n• Touch controls & voice assistant\n\n_⚡ Only 38 units left at this price!_',
        mediaUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=800&q=80',
        mediaType: 'image',
        header: 'Wireless Earbuds Pro',
        footer: 'Ships within 24 hours',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Buy Now', value: 'https://megamart.com/checkout/earbuds-pro' },
          { id: id(), type: 'quick_reply', label: 'Add to Wishlist' },
          { id: id(), type: 'cta_phone', label: 'Call Sales', value: '+18005551234' },
        ],
        timestamp: '9:02 AM',
      },
      // Msg6: user "Buy Now"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Buy Now',
        timestamp: '9:03 AM',
      },
      // Msg7: text — checkout confirmation + upsell
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Order Placed!* 🎉\n\n*Order #:* MM-FLASH-77402\n*Item:* Wireless Earbuds Pro\n*Amount Paid:* $49.00\n*Discount Applied:* FLASH48 — saved $80!\n\n*Estimated Delivery:* March 18, 2026\n\n_Complete items in your wishlist too — extra *5% off* bundles! Add the Smart Watch and save an additional $7.45 on the combo._\n\nUse code *BUNDLE5* at checkout.',
        header: 'Checkout Confirmed',
        footer: 'MegaMart — Smart Shopping, Smarter Savings',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Shop More Deals', value: 'https://megamart.com/flash-sale' },
          { id: id(), type: 'quick_reply', label: 'View Wishlist' },
        ],
        timestamp: '9:03 AM',
      },
    ],
  },

  // ─────────────────────────────────────────────
  // #3 Trip Deal — travel (WanderTravel)
  // ─────────────────────────────────────────────
  {
    id: id(),
    name: 'Trip Deal — Bali Escape',
    description: 'Destination video highlight, day-by-day itinerary carousel, pricing breakdown with upsell, and booking confirmation document.',
    category: 'marketing',
    industry: 'travel',
    businessProfile: {
      name: 'WanderTravel',
      avatarUrl: 'https://ui-avatars.com/api/?name=WanderTravel&background=00897B&color=fff',
      isVerified: true,
    },
    messages: [
      // Msg1: video — destination highlight reel
      {
        id: id(),
        sender: 'business',
        type: 'video',
        content: '*Bali Escape — 7 Days of Paradise* 🌴\n\nTemples, rice terraces, world-class spas, and pristine beaches — all at *40% off* for a limited time.\n\nIncludes flights, 5-star resort, daily breakfast, and guided tours.\n\n_Only 12 spots remaining at this price._',
        mediaUrl: 'https://videos.pexels.com/video-files/1739010/1739010-hd_1920_1080_30fps.mp4',
        mediaType: 'video',
        header: 'Bali Escape — 40% Off',
        footer: 'WanderTravel — Journeys Worth Living',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'View Itinerary' },
          { id: id(), type: 'quick_reply', label: 'Check Dates' },
          { id: id(), type: 'quick_reply', label: 'Not Now' },
        ],
        timestamp: '11:00 AM',
      },
      // Msg2: user "View Itinerary"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'View Itinerary',
        timestamp: '11:01 AM',
      },
      // Msg3: carousel — 4 itinerary cards
      {
        id: id(),
        sender: 'business',
        type: 'carousel',
        content: 'Here\'s your day-by-day Bali adventure. Each segment is carefully curated for the perfect balance of exploration and relaxation.',
        header: '7-Day Bali Itinerary',
        footer: 'All transfers & guides included',
        carouselCards: [
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
            mediaType: 'image',
            title: 'Day 1–2: Temple Tour',
            body: 'Arrive in Denpasar. Visit Tanah Lot at sunset, explore Uluwatu Temple with traditional Kecak dance performance. Stay at Seminyak resort.',
            buttons: [
              { id: id(), type: 'quick_reply', label: 'Book This Package' },
            ],
          },
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80',
            mediaType: 'image',
            title: 'Day 3–4: Beach & Spa',
            body: 'Private beach day at Nusa Dua. Full-day spa package with Balinese massage, flower bath & aromatherapy. Sunset sailing cruise.',
            buttons: [
              { id: id(), type: 'quick_reply', label: 'Book This Package' },
            ],
          },
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1531592937781-2a5707b6d0d6?w=800&q=80',
            mediaType: 'image',
            title: 'Day 5–6: Ubud Rice Terraces',
            body: 'Trek through Tegallalang rice terraces. Visit Ubud Monkey Forest, local art galleries & organic farm-to-table dinner experience.',
            buttons: [
              { id: id(), type: 'quick_reply', label: 'Book This Package' },
            ],
          },
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=800&q=80',
            mediaType: 'image',
            title: 'Day 7: Departure',
            body: 'Leisurely morning at resort. Optional sunrise yoga session. Airport transfer included. Depart with unforgettable memories.',
            buttons: [
              { id: id(), type: 'quick_reply', label: 'Book This Package' },
            ],
          },
        ],
        timestamp: '11:01 AM',
      },
      // Msg4: user "Book This Package"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Book This Package',
        timestamp: '11:02 AM',
      },
      // Msg5: text — pricing breakdown + upsell
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Bali Escape — Pricing Breakdown*\n\n*Package (per person):*\n• Flights (round-trip): ~$850~ *$510*\n• 5-Star Resort (7 nights): ~$1,400~ *$840*\n• Guided Tours & Activities: ~$350~ *$210*\n• Daily Breakfast: *Included*\n• Airport Transfers: *Included*\n\n*Total per person:* ~$2,600~ *$1,560*\n*You save:* $1,040 (40% off!)\n\n*Optional Add-ons:*\n• Scuba diving excursion — +$120\n• Private cooking class — +$65\n• Couples spa upgrade — +$90\n\n_Upgrade to Business Class for just $380 more each way — arrive refreshed and ready!_',
        header: 'Your Bali Escape — 40% Off',
        footer: 'Price guaranteed for 48 hours',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Confirm Booking', value: 'https://wandertravel.com/book/bali-escape-2026' },
          { id: id(), type: 'quick_reply', label: 'Upgrade to Business Class' },
          { id: id(), type: 'cta_phone', label: 'Call Travel Agent', value: '+18005559876' },
        ],
        timestamp: '11:02 AM',
      },
      // Msg6: user "Confirm Booking"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Confirm Booking',
        timestamp: '11:03 AM',
      },
      // Msg7: document — booking confirmation PDF
      {
        id: id(),
        sender: 'business',
        type: 'document',
        content: '*Booking Confirmed!* ✈️\n\nYour Bali Escape is locked in. Please find your full itinerary and booking details in the attached PDF.\n\n*Booking Reference:* WDR-2024-8834\n*Travel Dates:* April 12–18, 2026\n*Passengers:* 2 Adults\n*Total Paid:* $3,120\n\nYou\'ll receive your e-tickets 7 days before departure.\n\n_Considering the Business Class upgrade? You can still add it up to 72 hours before your flight._',
        mediaUrl: 'https://wandertravel.com/bookings/WDR-2024-8834/confirmation.pdf',
        mediaType: 'application/pdf',
        header: 'Booking Confirmed!',
        footer: 'Ref: WDR-2024-8834',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View Booking', value: 'https://wandertravel.com/bookings/WDR-2024-8834' },
          { id: id(), type: 'quick_reply', label: 'Upgrade to Business Class' },
        ],
        timestamp: '11:03 AM',
      },
    ],
  },

  // ─────────────────────────────────────────────
  // #4 Investment Update — finance (WealthVault)
  // ─────────────────────────────────────────────
  {
    id: id(),
    name: 'Investment Update — Monthly Portfolio Review',
    description: 'Monthly portfolio review with dashboard graphic, breakdown, fund exploration carousel, investment confirmation, and SIP upsell.',
    category: 'marketing',
    industry: 'finance',
    businessProfile: {
      name: 'WealthVault',
      avatarUrl: 'https://ui-avatars.com/api/?name=WealthVault&background=1565C0&color=fff',
      isVerified: true,
    },
    messages: [
      // Msg1: image — portfolio dashboard graphic
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: '*Your March 2026 Portfolio Review is ready.*\n\nTotal portfolio value: *$124,850*\nMonth-over-month: *+2.3% ($2,802)*\nYear-to-date: *+8.7%*\n\nYour portfolio continues to outperform the benchmark index by 1.4%. Tap below for a full breakdown or connect with your advisor.',
        mediaUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
        mediaType: 'image',
        header: 'Monthly Portfolio Review',
        footer: 'WealthVault — Grow With Confidence',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'View Details' },
          { id: id(), type: 'cta_phone', label: 'Speak to Advisor', value: '+18005553456' },
        ],
        timestamp: '8:00 AM',
      },
      // Msg2: user "View Details"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'View Details',
        timestamp: '8:01 AM',
      },
      // Msg3: text — formatted portfolio breakdown
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Portfolio Breakdown — March 2026*\n\n*Stocks (55% — $68,668)*\n• US Large Cap: $41,200 (+3.1%)\n• International Equity: $18,468 (+1.8%)\n• Emerging Markets: $9,000 (+0.6%)\n\n*Bonds (25% — $31,213)*\n• Government Bonds: $18,728 (+0.4%)\n• Corporate Bonds: $12,485 (+0.9%)\n\n*REITs (15% — $18,728)*\n• Commercial Real Estate: $11,237 (+2.8%)\n• Residential REITs: $7,491 (+1.5%)\n\n*Cash & Equivalents (5% — $6,243)*\n\n*Overall Gain (YTD):* +$9,982 (+8.7%)\n\n_Your stock allocation has grown — consider rebalancing or exploring new diversification opportunities._',
        header: 'Detailed Portfolio View',
        footer: 'Data as of March 15, 2026',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Rebalance Portfolio' },
          { id: id(), type: 'quick_reply', label: 'Explore New Funds' },
        ],
        timestamp: '8:01 AM',
      },
      // Msg4: user "Explore New Funds"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Explore New Funds',
        timestamp: '8:02 AM',
      },
      // Msg5: carousel — 3 fund cards
      {
        id: id(),
        sender: 'business',
        type: 'carousel',
        content: 'Based on your portfolio profile and risk tolerance, here are three funds that could complement your holdings.',
        header: 'Recommended Funds',
        footer: 'Past performance does not guarantee future results',
        carouselCards: [
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&q=80',
            mediaType: 'image',
            title: 'Apex Growth Fund',
            body: '*3-Year Return:* 14.2% annualized\n*Risk Level:* Moderate-High\n*Min. Investment:* $1,000\n\nFocused on high-growth tech & healthcare sectors.',
            buttons: [
              { id: id(), type: 'cta_url', label: 'Invest Now', value: 'https://wealthvault.com/funds/apex-growth/invest' },
            ],
          },
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?w=800&q=80',
            mediaType: 'image',
            title: 'Steady Dividend Fund',
            body: '*Annual Yield:* 4.8%\n*Risk Level:* Low-Moderate\n*Min. Investment:* $500\n\nQuarterly payouts from blue-chip dividend stocks.',
            buttons: [
              { id: id(), type: 'cta_url', label: 'Invest Now', value: 'https://wealthvault.com/funds/steady-dividend/invest' },
            ],
          },
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&q=80',
            mediaType: 'image',
            title: 'Green Planet ESG Fund',
            body: '*3-Year Return:* 11.5% annualized\n*Risk Level:* Moderate\n*Min. Investment:* $500\n\nSustainable investing in companies with top ESG ratings.',
            buttons: [
              { id: id(), type: 'cta_url', label: 'Invest Now', value: 'https://wealthvault.com/funds/green-esg/invest' },
            ],
          },
        ],
        timestamp: '8:02 AM',
      },
      // Msg6: user "Invest Now"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Invest Now',
        timestamp: '8:03 AM',
      },
      // Msg7: text — investment confirmation + SIP upsell
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Investment Confirmed!* ✅\n\n*Fund:* Apex Growth Fund\n*Amount Invested:* $1,000\n*NAV at Purchase:* $42.37/unit\n*Units Allotted:* 23.6 units\n*Transaction ID:* WV-TXN-2026-90124\n\nYour updated portfolio balance: *$125,850*\n\n_Want to accelerate your wealth building? Increase your monthly SIP by just 10% ($50/mo more) and potentially grow your portfolio by an additional *$18,400* over the next 5 years._',
        header: 'Investment Confirmation',
        footer: 'WealthVault — Grow With Confidence',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View Dashboard', value: 'https://wealthvault.com/dashboard' },
          { id: id(), type: 'quick_reply', label: 'Increase SIP by 10%' },
        ],
        timestamp: '8:03 AM',
      },
    ],
  },

  // ─────────────────────────────────────────────
  // #5 Weekly Menu — food (Bella Cucina)
  // ─────────────────────────────────────────────
  {
    id: id(),
    name: 'Weekly Menu — Chef\'s Specials',
    description: 'Weekly restaurant specials with menu list, dish detail, wine pairing upsell, order summary, and loyalty points cross-sell.',
    category: 'marketing',
    industry: 'food',
    businessProfile: {
      name: 'Bella Cucina',
      avatarUrl: 'https://ui-avatars.com/api/?name=Bella+Cucina&background=BF360C&color=fff',
      isVerified: true,
    },
    messages: [
      // Msg1: image — chef's special dish photo
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: '*Chef Marco\'s Weekly Specials are here!* 🍽️\n\nThis week we\'re celebrating the flavours of coastal Italy — fresh seafood, hand-made pasta, and our award-winning tiramisu.\n\n_Available for dine-in and delivery. Specials run Monday through Sunday._',
        mediaUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
        mediaType: 'image',
        header: 'This Week\'s Specials',
        footer: 'Bella Cucina — Authentic Italian Since 1998',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'View Menu' },
          { id: id(), type: 'quick_reply', label: 'Order Favorites' },
          { id: id(), type: 'cta_url', label: 'Reserve Table', value: 'https://bellacucina.com/reserve' },
        ],
        timestamp: '5:00 PM',
      },
      // Msg2: user "View Menu"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'View Menu',
        timestamp: '5:01 PM',
      },
      // Msg3: interactive list — 3 sections
      {
        id: id(),
        sender: 'business',
        type: 'interactive',
        content: 'Browse our weekly specials by course. Tap any dish to see details, photos, and add it to your order.',
        header: 'Weekly Specials Menu',
        footer: 'Prices include tax | Delivery fee: $4.99',
        listButtonLabel: 'View Full Menu',
        listSections: [
          {
            title: 'Starters',
            items: [
              { id: id(), title: 'Burrata Caprese', description: '$14 — Creamy burrata, heirloom tomatoes, basil oil' },
              { id: id(), title: 'Crispy Calamari', description: '$12 — Lightly fried with lemon aioli & marinara' },
              { id: id(), title: 'Bruschetta Trio', description: '$11 — Classic tomato, mushroom truffle, ricotta honey' },
            ],
          },
          {
            title: 'Mains',
            items: [
              { id: id(), title: 'Lobster Linguine', description: '$32 — Fresh Maine lobster, cherry tomatoes, white wine' },
              { id: id(), title: 'Osso Buco Milanese', description: '$38 — Braised veal shank, saffron risotto, gremolata' },
              { id: id(), title: 'Grilled Branzino', description: '$29 — Mediterranean sea bass, roasted vegetables, caper butter' },
            ],
          },
          {
            title: 'Desserts',
            items: [
              { id: id(), title: 'Classic Tiramisu', description: '$10 — Espresso-soaked ladyfingers, mascarpone cream' },
              { id: id(), title: 'Panna Cotta', description: '$9 — Vanilla bean with seasonal berry compote' },
              { id: id(), title: 'Affogato', description: '$8 — Double espresso over gelato, amaretti crumble' },
            ],
          },
        ],
        timestamp: '5:01 PM',
      },
      // Msg4: user selects main course
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Lobster Linguine',
        timestamp: '5:02 PM',
      },
      // Msg5: image — selected dish + wine pairing upsell
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: '*Lobster Linguine* 🦞\n\nFresh Maine lobster tail tossed with hand-made linguine in a delicate white wine and cherry tomato sauce. Finished with fresh basil, a touch of chili, and extra-virgin olive oil.\n\n*Price:* $32\n*Prep Time:* ~25 minutes\n*Chef\'s Note:* _"This dish pairs perfectly with our house Vermentino white wine — crisp, mineral notes that complement the lobster beautifully."_\n\n_Add a wine pairing for just $12 and elevate your meal!_',
        mediaUrl: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&q=80',
        mediaType: 'image',
        header: 'Lobster Linguine',
        footer: 'Chef Marco\'s recommendation',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Add to Order' },
          { id: id(), type: 'quick_reply', label: 'Add Wine Pairing (+$12)' },
        ],
        timestamp: '5:02 PM',
      },
      // Msg6: user "Add Wine Pairing (+$12)"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Add Wine Pairing (+$12)',
        timestamp: '5:03 PM',
      },
      // Msg7: text — order summary + loyalty points
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Order Placed!* ✅\n\n*Order Summary:*\n1x Lobster Linguine — $32.00\n1x House Vermentino Wine Pairing — $12.00\n*Delivery Fee:* $4.99\n\n*Total:* *$48.99*\n\n*Estimated Delivery:* 45–55 minutes\n*Order #:* BC-ORD-88412\n\nYour order is being prepared by Chef Marco himself!\n\n_You earned *49 Cucina Points* on this order. Earn *2x points* on your next order this week — that\'s $5 toward your next meal!_',
        header: 'Order Confirmed',
        footer: 'Bella Cucina — Buon Appetito!',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Pay Now', value: 'https://bellacucina.com/pay/BC-ORD-88412' },
          { id: id(), type: 'quick_reply', label: 'Add Another Item' },
        ],
        timestamp: '5:03 PM',
      },
    ],
  },

  // ─────────────────────────────────────────────
  // #6 Health Tips — healthcare (HealthFirst Clinic)
  // ─────────────────────────────────────────────
  {
    id: id(),
    name: 'Health Tips — Wellness Check Reminder',
    description: 'Wellness check reminder with appointment booking, time slot selection, blood panel upsell, and referral cross-sell.',
    category: 'marketing',
    industry: 'healthcare',
    businessProfile: {
      name: 'HealthFirst Clinic',
      avatarUrl: 'https://ui-avatars.com/api/?name=HealthFirst+Clinic&background=2E7D32&color=fff',
      isVerified: true,
    },
    messages: [
      // Msg1: image — wellness/clinic photo
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: 'Hi! It\'s been *6 months* since your last wellness check. Regular health screenings are key to catching potential issues early.\n\n*Our Wellness Check includes:*\n• General physical exam\n• Blood pressure & heart rate\n• BMI & body composition\n• Vision & hearing screening\n• Doctor consultation\n\n_Book now and get 10% off any additional lab tests._',
        mediaUrl: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80',
        mediaType: 'image',
        header: 'Your Wellness Check is Due',
        footer: 'HealthFirst Clinic — Your Health, Our Priority',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Book Appointment' },
          { id: id(), type: 'quick_reply', label: 'View Packages' },
          { id: id(), type: 'cta_phone', label: 'Call Clinic', value: '+18005557890' },
        ],
        timestamp: '9:00 AM',
      },
      // Msg2: user "Book Appointment"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Book Appointment',
        timestamp: '9:01 AM',
      },
      // Msg3: interactive list — 2 sections with time slots
      {
        id: id(),
        sender: 'business',
        type: 'interactive',
        content: 'Here are the available time slots with *Dr. Sarah Mitchell*. Select the one that works best for you.',
        header: 'Available Appointments',
        footer: 'All appointments are 45 minutes | $120 standard wellness check',
        listButtonLabel: 'Select Time Slot',
        listSections: [
          {
            title: 'This Week',
            items: [
              { id: id(), title: 'Wed, Mar 18 — 9:00 AM', description: 'Morning slot — fasting recommended for lab work' },
              { id: id(), title: 'Thu, Mar 19 — 2:30 PM', description: 'Afternoon slot — Dr. Mitchell' },
              { id: id(), title: 'Fri, Mar 20 — 11:00 AM', description: 'Late morning — last slot this week' },
            ],
          },
          {
            title: 'Next Week',
            items: [
              { id: id(), title: 'Mon, Mar 23 — 8:30 AM', description: 'Early morning — ideal for fasting blood work' },
              { id: id(), title: 'Tue, Mar 24 — 1:00 PM', description: 'Afternoon slot — Dr. Mitchell' },
              { id: id(), title: 'Wed, Mar 25 — 10:00 AM', description: 'Mid-morning — Dr. Mitchell' },
            ],
          },
        ],
        timestamp: '9:01 AM',
      },
      // Msg4: user selects slot
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Wed, Mar 18 — 9:00 AM',
        timestamp: '9:02 AM',
      },
      // Msg5: text — confirmation + prep instructions + upsell
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Your appointment is confirmed!*\n\n*Date:* Wednesday, March 18, 2026\n*Time:* 9:00 AM\n*Doctor:* Dr. Sarah Mitchell\n*Type:* General Wellness Check\n*Cost:* $120\n\n*Preparation Instructions:*\n• Fast for 8–12 hours before your appointment (water is OK)\n• Bring your insurance card and photo ID\n• Wear comfortable, loose-fitting clothing\n• List any medications you\'re currently taking\n\n_Add a *Full Blood Panel* for just $45 (regularly $75) — includes cholesterol, thyroid, liver function, vitamin D & more. Best done with a fasting appointment!_',
        header: 'Appointment Confirmed',
        footer: 'Dr. Sarah Mitchell — General Health',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Add Full Blood Panel (+$45)' },
          { id: id(), type: 'cta_url', label: 'Add to Calendar', value: 'https://healthfirst.com/calendar/add/APT-2026-03-18-0900' },
        ],
        timestamp: '9:02 AM',
      },
      // Msg6: user "Add Full Blood Panel (+$45)"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Add Full Blood Panel (+$45)',
        timestamp: '9:03 AM',
      },
      // Msg7: text — final confirmation + referral
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Updated Appointment Confirmed!* ✅\n\n*Date:* Wednesday, March 18, 2026 at 9:00 AM\n*Doctor:* Dr. Sarah Mitchell\n*Services:*\n• General Wellness Check — $120\n• Full Blood Panel (discounted) — $45\n*Total:* *$165*\n\n*Appointment ID:* HFC-APT-29481\n\nResults for the blood panel will be available within 48 hours and shared securely through your patient portal.\n\n*Clinic Location:*\n📍 245 Wellness Avenue, Suite 300\n\n_Refer a friend to HealthFirst — you *both* get *15% off* your next visit!_',
        header: 'Final Confirmation',
        footer: 'HealthFirst Clinic — Your Health, Our Priority',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View on Map', value: 'https://maps.google.com/?q=245+Wellness+Avenue+Suite+300' },
          { id: id(), type: 'quick_reply', label: 'Refer a Friend' },
        ],
        timestamp: '9:03 AM',
      },
    ],
  },

  // ─────────────────────────────────────────────
  // #7 New Model Launch — automotive (AutoPrime)
  // ─────────────────────────────────────────────
  {
    id: id(),
    name: 'New Model Launch — Aurora EV',
    description: 'Electric vehicle launch with reveal video, features carousel, test drive scheduling, and pre-order upsell.',
    category: 'marketing',
    industry: 'automotive',
    businessProfile: {
      name: 'AutoPrime',
      avatarUrl: 'https://ui-avatars.com/api/?name=AutoPrime&background=263238&color=fff',
      isVerified: true,
    },
    messages: [
      // Msg1: video — car reveal
      {
        id: id(),
        sender: 'business',
        type: 'video',
        content: '*Introducing the All-New Aurora EV* ⚡\n\nThe future of driving has arrived. Zero emissions. Breathtaking performance. Cutting-edge technology.\n\n*Starting at $52,990*\n\n_Be among the first to experience the Aurora — book your exclusive test drive today._',
        mediaUrl: 'https://videos.pexels.com/video-files/3945226/3945226-hd_1920_1080_30fps.mp4',
        mediaType: 'video',
        header: 'The All-New Aurora EV',
        footer: 'AutoPrime — Drive the Future',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Explore Features' },
          { id: id(), type: 'quick_reply', label: 'Book Test Drive' },
          { id: id(), type: 'cta_phone', label: 'Call Showroom', value: '+18005552468' },
        ],
        timestamp: '10:00 AM',
      },
      // Msg2: user "Explore Features"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Explore Features',
        timestamp: '10:01 AM',
      },
      // Msg3: carousel — 4 feature cards
      {
        id: id(),
        sender: 'business',
        type: 'carousel',
        content: 'The Aurora EV is engineered to impress in every dimension. Swipe through to discover what sets it apart.',
        header: 'Aurora EV — Key Features',
        footer: 'Book a test drive to experience it firsthand',
        carouselCards: [
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80',
            mediaType: 'image',
            title: 'Performance',
            body: '*0–60 mph in 3.2 seconds*\nDual-motor AWD delivers 485 hp and 590 lb-ft of torque. 340-mile EPA range on a single charge.',
            buttons: [
              { id: id(), type: 'quick_reply', label: 'Book Test Drive' },
            ],
          },
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&q=80',
            mediaType: 'image',
            title: 'Technology',
            body: '*17-inch cinematic touchscreen*\nOver-the-air updates, voice assistant, premium 21-speaker audio, wireless Apple CarPlay & Android Auto.',
            buttons: [
              { id: id(), type: 'quick_reply', label: 'Book Test Drive' },
            ],
          },
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80',
            mediaType: 'image',
            title: 'Safety',
            body: '*360-degree camera system*\nAutomatic emergency braking, lane-keeping assist, blind-spot monitoring, adaptive cruise with highway autopilot.',
            buttons: [
              { id: id(), type: 'quick_reply', label: 'Book Test Drive' },
            ],
          },
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&q=80',
            mediaType: 'image',
            title: 'Sustainability',
            body: '*Zero emissions. Zero compromise.*\nRecycled interior materials, carbon-neutral manufacturing, free home charger installation with purchase.',
            buttons: [
              { id: id(), type: 'quick_reply', label: 'Book Test Drive' },
            ],
          },
        ],
        timestamp: '10:01 AM',
      },
      // Msg4: user "Book Test Drive"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Book Test Drive',
        timestamp: '10:02 AM',
      },
      // Msg5: interactive list — test drive slots
      {
        id: id(),
        sender: 'business',
        type: 'interactive',
        content: 'Choose a time for your exclusive Aurora EV test drive at our Downtown Showroom. Each session is 30 minutes and includes a personal product specialist walkthrough.',
        header: 'Schedule Your Test Drive',
        footer: 'Downtown Showroom — 500 Motor Drive',
        listButtonLabel: 'Select Time Slot',
        listSections: [
          {
            title: 'This Weekend',
            items: [
              { id: id(), title: 'Sat, Mar 21 — 10:00 AM', description: 'Morning drive — quieter roads, relaxed pace' },
              { id: id(), title: 'Sat, Mar 21 — 2:00 PM', description: 'Afternoon slot — highway route included' },
              { id: id(), title: 'Sun, Mar 22 — 11:00 AM', description: 'Sunday morning — scenic coastal route' },
            ],
          },
          {
            title: 'Next Week',
            items: [
              { id: id(), title: 'Tue, Mar 24 — 5:30 PM', description: 'After-work slot — experience night driving mode' },
              { id: id(), title: 'Wed, Mar 25 — 10:00 AM', description: 'Morning slot — full feature demonstration' },
              { id: id(), title: 'Thu, Mar 26 — 3:00 PM', description: 'Afternoon — test all-wheel drive performance' },
            ],
          },
        ],
        timestamp: '10:02 AM',
      },
      // Msg6: user selects slot
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Sat, Mar 21 — 10:00 AM',
        timestamp: '10:03 AM',
      },
      // Msg7: text — test drive confirmation + pre-order upsell
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Test Drive Confirmed!* 🚗\n\n*Vehicle:* Aurora EV — Midnight Blue\n*Date:* Saturday, March 21, 2026\n*Time:* 10:00 AM\n*Location:* AutoPrime Downtown Showroom\n📍 500 Motor Drive, Suite 1\n*Specialist:* James Rivera\n\n*What to bring:*\n• Valid driver\'s license\n• Just yourself — we handle the rest!\n\n*Booking ID:* AP-TD-2026-5581\n\n_Pre-order now and lock in the *launch price* — save *$3,000* off MSRP. Only 200 launch edition units available. Configure your Aurora online today._',
        header: 'Test Drive Confirmed',
        footer: 'AutoPrime — Drive the Future',
        buttons: [
          { id: id(), type: 'cta_url', label: 'Pre-Order & Configure', value: 'https://autoprime.com/aurora-ev/configure' },
          { id: id(), type: 'quick_reply', label: 'Get Price Details' },
        ],
        timestamp: '10:03 AM',
      },
    ],
  },

  // ─────────────────────────────────────────────
  // #8 Property Listing — realestate (DreamHome Realty)
  // ─────────────────────────────────────────────
  {
    id: id(),
    name: 'Property Listing — Sunset Villa',
    description: 'New property listing with gallery carousel, virtual tour video, visit scheduling, and nearby property cross-sell.',
    category: 'marketing',
    industry: 'realestate',
    businessProfile: {
      name: 'DreamHome Realty',
      avatarUrl: 'https://ui-avatars.com/api/?name=DreamHome+Realty&background=4A148C&color=fff',
      isVerified: true,
    },
    messages: [
      // Msg1: image — stunning property exterior
      {
        id: id(),
        sender: 'business',
        type: 'image',
        content: '*New Listing: Sunset Villa*\n\nA breathtaking 4-bedroom villa in the heart of Pacific Heights with panoramic ocean views, modern finishes, and a private pool.\n\n*Key Details:*\n• 4 Bed / 3.5 Bath\n• 3,200 sq ft living space\n• 8,500 sq ft lot\n• Built in 2023\n• 2-car garage\n\n*Asking Price:* $1,285,000\n\n_This neighborhood averages just 12 days on market — don\'t wait!_',
        mediaUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
        mediaType: 'image',
        header: 'New Listing: Sunset Villa',
        footer: 'DreamHome Realty — Find Your Forever',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'View Gallery' },
          { id: id(), type: 'quick_reply', label: 'Virtual Tour' },
          { id: id(), type: 'cta_phone', label: 'Call Agent', value: '+18005554321' },
        ],
        timestamp: '2:00 PM',
      },
      // Msg2: user "View Gallery"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'View Gallery',
        timestamp: '2:01 PM',
      },
      // Msg3: carousel — 5 room cards
      {
        id: id(),
        sender: 'business',
        type: 'carousel',
        content: 'Take a closer look at Sunset Villa. Swipe through each room to see the quality finishes and generous proportions.',
        header: 'Sunset Villa — Photo Gallery',
        footer: 'All photos taken March 2026',
        carouselCards: [
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
            mediaType: 'image',
            title: 'Living Room',
            body: '*28 x 18 ft* — Open-concept with 12-ft ceilings, floor-to-ceiling windows, white oak hardwood floors, and a modern gas fireplace.',
            buttons: [
              { id: id(), type: 'quick_reply', label: 'Virtual Tour' },
            ],
          },
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
            mediaType: 'image',
            title: 'Kitchen',
            body: '*22 x 16 ft* — Chef\'s kitchen with Calacatta marble countertops, Sub-Zero fridge, Wolf range, and a 10-seat island with waterfall edge.',
            buttons: [
              { id: id(), type: 'quick_reply', label: 'Virtual Tour' },
            ],
          },
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80',
            mediaType: 'image',
            title: 'Master Bedroom',
            body: '*24 x 20 ft* — Ocean-view suite with walk-in closet, spa-like ensuite with soaking tub, dual vanities, and rain shower.',
            buttons: [
              { id: id(), type: 'quick_reply', label: 'Virtual Tour' },
            ],
          },
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80',
            mediaType: 'image',
            title: 'Garden',
            body: '*Professionally landscaped* — Mature palm trees, built-in BBQ area, al fresco dining patio, and automated irrigation system.',
            buttons: [
              { id: id(), type: 'quick_reply', label: 'Virtual Tour' },
            ],
          },
          {
            id: id(),
            mediaUrl: 'https://images.unsplash.com/photo-1572331165267-854da2b021b1?w=800&q=80',
            mediaType: 'image',
            title: 'Pool',
            body: '*Heated infinity pool* — 40 x 15 ft saltwater pool with spa jets, LED lighting, and unobstructed sunset views over the Pacific.',
            buttons: [
              { id: id(), type: 'quick_reply', label: 'Virtual Tour' },
            ],
          },
        ],
        timestamp: '2:01 PM',
      },
      // Msg4: user "Virtual Tour"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Virtual Tour',
        timestamp: '2:02 PM',
      },
      // Msg5: video — virtual walkthrough
      {
        id: id(),
        sender: 'business',
        type: 'video',
        content: '*Virtual Walkthrough — Sunset Villa*\n\nExperience the full property from the comfort of your couch. This immersive walkthrough covers every room, the outdoor spaces, and the stunning ocean views.\n\n_Nothing beats seeing it in person though — schedule a private visit to feel the space for yourself._',
        mediaUrl: 'https://videos.pexels.com/video-files/5997056/5997056-hd_1920_1080_30fps.mp4',
        mediaType: 'video',
        header: 'Virtual Tour — Sunset Villa',
        footer: 'Listed by DreamHome Realty | Agent: Monica Chen',
        buttons: [
          { id: id(), type: 'quick_reply', label: 'Schedule Visit' },
          { id: id(), type: 'quick_reply', label: 'Get Price Details' },
          { id: id(), type: 'quick_reply', label: 'Share with Partner' },
        ],
        timestamp: '2:02 PM',
      },
      // Msg6: user "Schedule Visit"
      {
        id: id(),
        sender: 'user',
        type: 'text',
        content: 'Schedule Visit',
        timestamp: '2:03 PM',
      },
      // Msg7: text — visit confirmed + cross-sell
      {
        id: id(),
        sender: 'business',
        type: 'text',
        content: '*Private Viewing Confirmed!* 🏡\n\n*Property:* Sunset Villa — 742 Oceanview Drive\n*Date:* Saturday, March 21, 2026\n*Time:* 11:00 AM\n*Agent:* Monica Chen\n*Duration:* ~45 minutes\n\n📍 *Address:* 742 Oceanview Drive, Pacific Heights, CA 94115\n\n*What to expect:*\n• Full property walkthrough with Monica\n• Neighborhood overview & local amenities\n• Financing options discussion\n• No obligation — just explore\n\n_Also available nearby: *Coral Bay Apartments* — modern 2BR units starting from *$350,000*. Perfect for investment or a starter home. Take a look while you\'re in the area!_',
        header: 'Visit Scheduled',
        footer: 'DreamHome Realty — Find Your Forever',
        buttons: [
          { id: id(), type: 'cta_url', label: 'View Coral Bay Listing', value: 'https://dreamhomerealty.com/listings/coral-bay-apartments' },
          { id: id(), type: 'quick_reply', label: 'Get Directions' },
        ],
        timestamp: '2:03 PM',
      },
    ],
  },
];
