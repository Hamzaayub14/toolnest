// ─────────────────────────────────────────────────────────────
//  ToolNest site settings — edit these, then redeploy.
// ─────────────────────────────────────────────────────────────
export default {
  name: 'ToolNest',
  tagline: 'Free, fast online tools that run in your browser',

  // Full public address, no trailing slash. Change this when you add a custom domain.
  // Can also be set with the SITE_URL environment variable in Vercel.
  url: process.env.SITE_URL || 'https://toolnest-online-tools.vercel.app',

  contactEmail: 'dev.hamzaayub@gmail.com',
  owner: 'Hamza Ayub',
  country: '', // used in the Terms' governing-law clause, e.g. 'Pakistan'

  // ── Google AdSense ──────────────────────────────────────────
  // Paste your publisher ID once AdSense gives you one, e.g. 'ca-pub-1234567890123456'.
  // While this is empty no ad code is loaded and no empty ad boxes are shown.
  // Can also be set with the ADSENSE_CLIENT environment variable in Vercel.
  adsenseClient: process.env.ADSENSE_CLIENT || 'ca-pub-6326554074797217',

  // Optional ad-unit slot IDs (AdSense → Ads → By ad unit → Display ads).
  // Leave empty to use Auto ads only.
  adSlots: {
    top: '',      // under the tool's heading
    inContent: '', // between the tool and the how-to section
    sidebar: '',  // before the related-tools list
  },

  // Google Search Console HTML-tag verification code (content="..." value), optional.
  googleSiteVerification: '',
};
