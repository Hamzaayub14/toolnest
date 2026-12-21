// About, Contact, Privacy Policy and Terms pages (required for Google AdSense approval).
export const pages = (site, SITE, today) => {
  const mail = `<a href="mailto:${site.contactEmail}">${site.contactEmail}</a>`;
  const updated = `<p class="muted small">Last updated: ${today}</p>`;
  return [
    {
      slug: 'about',
      title: 'About',
      description: `About ${site.name}: free, private online tools for images, text and everyday tasks that run entirely in your browser.`,
      body: `
<p>${site.name} is a collection of free online tools for everyday jobs: converting and compressing images, resizing photos, creating QR codes, counting words, formatting JSON, generating secure passwords, converting units and colours, and more.</p>
<h2>Our principles</h2>
<ul>
  <li><strong>Privacy first.</strong> Every tool runs locally in your web browser. Your images, text and files are processed on your own device and are never uploaded to our servers.</li>
  <li><strong>Fast and simple.</strong> Each page does one job well, loads quickly on any connection and works on phones, tablets and computers.</li>
  <li><strong>Free for everyone.</strong> There are no accounts, limits or watermarks. The site is supported by advertising.</li>
</ul>
<h2>Who runs ${site.name}?</h2>
<p>${site.name} is an independent project run by ${site.owner}. We add and improve tools based on what visitors ask for — if there is a tool you would like to see, please <a href="/contact/">get in touch</a>.</p>`,
    },
    {
      slug: 'contact',
      title: 'Contact',
      description: `Contact ${site.name} with questions, bug reports, tool suggestions or business enquiries.`,
      body: `
<p>We would love to hear from you — whether you found a bug, have an idea for a new tool, or have a business or advertising enquiry.</p>
<p><strong>Email:</strong> ${mail}</p>
<p>We usually reply within two business days. When reporting a problem, please mention which tool you were using, your browser and device, and what happened.</p>
<p>Please do not send us files you processed with our tools: we never receive them, and we do not need them to help you.</p>`,
    },
    {
      slug: 'privacy-policy',
      title: 'Privacy Policy',
      description: `How ${site.name} handles your data, cookies and advertising. Our tools process files locally in your browser.`,
      body: `${updated}
<p>This Privacy Policy explains what information ${site.name} (“we”, “us”) collects when you use ${SITE} (the “Site”), and how it is used. By using the Site you agree to this policy.</p>
<h2>Files and text you use with our tools</h2>
<p>All tools on the Site run entirely in your web browser. Images, documents, text and other content you open, convert or generate are processed on your own device and are <strong>never uploaded to or stored on our servers</strong>. We cannot see them.</p>
<h2>Information collected automatically</h2>
<p>Like most websites, our hosting provider (Vercel Inc.) automatically records basic technical data in server logs, such as your IP address, browser type, the page requested and the time of the request. This is used to operate, secure and troubleshoot the Site and is kept only for a limited period.</p>
<h2 id="cookies">Cookies and advertising</h2>
<p>We use Google AdSense to show advertisements, which keeps the Site free. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this and other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to this Site and/or other sites on the Internet.</p>
<p>You can opt out of personalised advertising by visiting <a href="https://adssettings.google.com/" rel="nofollow noopener" target="_blank">Google Ads Settings</a>, or opt out of some third-party vendors' use of cookies for personalised advertising at <a href="https://www.aboutads.info/choices/" rel="nofollow noopener" target="_blank">www.aboutads.info</a>. Learn more about <a href="https://policies.google.com/technologies/partner-sites" rel="nofollow noopener" target="_blank">how Google uses information from sites that use its services</a>.</p>
<p>When you first visit, we ask for your consent before personalised advertising cookies are used. If you reject, only non-personalised ads are shown. You can change your choice at any time with the “Cookie settings” link at the bottom of every page. We store your choice in your browser's local storage.</p>
<h2>Legal basis (EEA/UK visitors)</h2>
<p>We rely on your consent for personalised advertising cookies and on our legitimate interest in running a secure, working website for server logs. You have the right to access, correct or delete personal data about you, to object to or restrict processing, and to withdraw consent at any time. Contact us using the details below, or complain to your local data protection authority.</p>
<h2>California residents</h2>
<p>We do not sell personal information for money. Some sharing with advertising partners may count as “sharing” under California law; you can opt out by rejecting cookies in “Cookie settings” or through the links above.</p>
<h2>Children</h2>
<p>The Site is not directed to children under 13, and we do not knowingly collect personal information from them.</p>
<h2>Links to other websites</h2>
<p>The Site may link to other websites. We are not responsible for the privacy practices of those websites.</p>
<h2>Changes to this policy</h2>
<p>We may update this policy from time to time. The date at the top shows when it was last changed.</p>
<h2>Contact</h2>
<p>Questions about this policy: ${mail}</p>`,
    },
    {
      slug: 'terms',
      title: 'Terms of Use',
      description: `The terms and conditions for using ${site.name} and its free online tools.`,
      body: `${updated}
<p>By accessing or using ${SITE} (the “Site”) you agree to these Terms of Use. If you do not agree, please do not use the Site.</p>
<h2>Use of the tools</h2>
<p>The tools are provided free of charge for personal and commercial use. You may not use the Site for any unlawful purpose, attempt to disrupt or overload it, or scrape or copy the Site's content or design in bulk.</p>
<h2>Your content</h2>
<p>You keep all rights to the files and text you process. Because processing happens in your browser, we do not receive, store or claim any rights to your content. You are responsible for making sure you have the right to use any content you process.</p>
<h2>No warranty</h2>
<p>The Site and its tools are provided “as is” and “as available”, without warranties of any kind, express or implied. We do not guarantee that results will be accurate, complete or suitable for any particular purpose. Always keep a copy of your original files and check important results (for example unit conversions) independently.</p>
<h2>Limitation of liability</h2>
<p>To the fullest extent permitted by law, ${site.name} and its owner shall not be liable for any indirect, incidental, special or consequential damages, or for any loss of data, profits or business, arising from your use of the Site.</p>
<h2>Advertising and third-party links</h2>
<p>The Site displays advertisements from third parties such as Google and may link to other websites. We are not responsible for the content, products or services offered by advertisers or linked sites.</p>
<h2>Changes</h2>
<p>We may change these terms or the Site at any time. Continued use of the Site after changes means you accept the updated terms.</p>
<h2>Governing law</h2>
<p>These terms are governed by the laws of ${site.country || "the country where the Site owner resides"}, without regard to conflict-of-law rules.</p>
<h2>Contact</h2>
<p>${mail}</p>`,
    },
  ];
};
