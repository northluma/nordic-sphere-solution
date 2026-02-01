/**
 * NorthLuma Upgrade Configuration
 * 
 * This file tracks your current features and available upgrades.
 * Contact support@northluma.com to add new features.
 */

export const CURRENT_FEATURES = [];

export const AVAILABLE_UPGRADES = [
  {
    "id": "multi-language",
    "name": "Multi-Language Support",
    "description": "Add support for multiple languages with automatic detection",
    "tier": "professional",
    "price": 99,
    "estimatedLines": 500,
    "dependencies": []
  },
  {
    "id": "advanced-analytics",
    "name": "Advanced Analytics",
    "description": "Google Analytics 4, Meta Pixel, custom event tracking",
    "tier": "professional",
    "price": 149,
    "estimatedLines": 300,
    "dependencies": []
  },
  {
    "id": "email-integration",
    "name": "Email Integration",
    "description": "Working contact forms with email notifications (Resend/SendGrid)",
    "tier": "professional",
    "price": 99,
    "estimatedLines": 400,
    "dependencies": []
  },
  {
    "id": "booking-system",
    "name": "Booking System",
    "description": "Appointment scheduling with calendar integration",
    "tier": "addon",
    "price": 299,
    "estimatedLines": 1200,
    "dependencies": [
      "email-integration"
    ]
  },
  {
    "id": "ecommerce",
    "name": "E-commerce",
    "description": "Full shopping cart with Stripe integration",
    "tier": "addon",
    "price": 499,
    "estimatedLines": 2000,
    "dependencies": [
      "email-integration"
    ]
  },
  {
    "id": "blog",
    "name": "Blog System",
    "description": "Markdown-based blog with CMS",
    "tier": "addon",
    "price": 199,
    "estimatedLines": 800,
    "dependencies": []
  },
  {
    "id": "membership",
    "name": "Membership Area",
    "description": "User authentication and protected content",
    "tier": "addon",
    "price": 399,
    "estimatedLines": 1500,
    "dependencies": [
      "email-integration"
    ]
  },
  {
    "id": "advanced-seo",
    "name": "Advanced SEO",
    "description": "Schema markup, sitemap generation, meta optimization",
    "tier": "professional",
    "price": 149,
    "estimatedLines": 400,
    "dependencies": []
  },
  {
    "id": "custom-forms",
    "name": "Custom Form Builder",
    "description": "Build unlimited custom forms with validation",
    "tier": "addon",
    "price": 199,
    "estimatedLines": 600,
    "dependencies": [
      "email-integration"
    ]
  },
  {
    "id": "live-chat",
    "name": "Live Chat",
    "description": "Integrated live chat widget (Intercom/Crisp)",
    "tier": "addon",
    "price": 149,
    "estimatedLines": 200,
    "dependencies": []
  },
  {
    "id": "admin-cms",
    "name": "Admin CMS with RBAC",
    "description": "Full content management system with role-based access control and team permissions",
    "tier": "enterprise",
    "price": 799,
    "estimatedLines": 3500,
    "dependencies": [
      "email-integration",
      "membership"
    ]
  }
];

/**
 * To upgrade:
 * 1. Email support@northluma.com with your order ID
 * 2. Select features you want to add
 * 3. We'll send you an upgrade package to integrate
 * 
 * Or visit: https://northluma.com/dashboard/upgrades
 */
