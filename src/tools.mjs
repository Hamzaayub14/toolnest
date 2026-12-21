// Every tool page is generated from this list.
// slug → URL (/slug/), title → <title>, description → meta description, h1 → page heading.

const dropzone = (accept, multiple = true, label = 'Choose images or drop them here') => `
<label class="drop" data-drop>
  <input type="file" accept="${accept}" ${multiple ? 'multiple' : ''} data-files>
  <span class="drop-icon" aria-hidden="true">⬆</span>
  <strong>${label}</strong>
  <span class="muted">Files stay on your device — nothing is uploaded.</span>
</label>`;

const converterUI = (target) => `
<div class="tool" data-convert="${target}">
  ${dropzone(target === 'image/png' ? 'image/*' : 'image/*')}
  <div class="row">
    ${target === 'image/png' ? '' : `<label class="field"><span>Quality <output data-qout>92</output>%</span>
      <input type="range" min="10" max="100" value="92" data-quality></label>`}
    ${target === 'image/jpeg' ? `<label class="field">Background for transparent areas
      <input type="color" value="#ffffff" data-bg></label>` : ''}
  </div>
  <ul class="results" data-results aria-live="polite"></ul>
  <button type="button" class="btn" data-download-all hidden>Download all</button>
</div>`;

export const categories = {
  image: 'Image tools',
  text: 'Text tools',
  dev: 'Developer tools',
  utility: 'Everyday utilities',
};

export const tools = [
  // ───────────────────────────── IMAGE ─────────────────────────────
  {
    slug: 'png-to-jpg',
    name: 'PNG to JPG',
    icon: '🖼️',
    category: 'image',
    title: 'PNG to JPG Converter — Free, Online, No Upload',
    description: 'Convert PNG to JPG online for free. Batch convert images in your browser with adjustable quality and background colour — no upload, no sign-up, no watermark.',
    h1: 'PNG to JPG Converter',
    lead: 'Turn PNG images into smaller JPG files in seconds. Choose the quality, pick a background colour for transparent areas and download — everything happens in your browser.',
    ui: converterUI('image/jpeg'),
    script: 'convert.js',
    about: `<p>PNG is a lossless format: great for screenshots, logos and graphics with transparency, but photos saved as PNG are often several megabytes. JPG (also written JPEG) uses lossy compression tuned for photographs, so the same picture is usually <strong>5–10× smaller</strong> as a JPG with no visible difference at quality 85–92.</p>
<p>Because JPG has no transparency, any transparent pixels in your PNG are filled with the background colour you choose (white by default). This converter uses your browser's built-in image engine, so it is fast, private and works offline once the page has loaded.</p>`,
    steps: [
      'Click the box above or drag one or more PNG files onto it.',
      'Adjust the quality slider (92% is a good balance of size and sharpness).',
      'Pick a background colour if your PNG has transparent areas.',
      'Click Download next to each image, or Download all.',
    ],
    faq: [
      ['Is it safe to convert my images here?', 'Yes. The conversion runs entirely in your web browser using the Canvas API. Your images are never uploaded to a server, so nobody else can see them.'],
      ['Will converting PNG to JPG reduce quality?', 'JPG is a lossy format, so a tiny amount of detail is discarded. At 85–95% quality the difference is invisible for photos. For text-heavy screenshots or logos, PNG usually stays sharper.'],
      ['What happens to transparent backgrounds?', 'JPG does not support transparency. Transparent pixels are filled with the background colour you pick — white by default.'],
      ['Can I convert many files at once?', 'Yes. Select or drop as many PNG files as you like; each one is converted and listed with its own download button.'],
      ['Is there a file size limit?', 'There is no fixed limit. Very large images (over ~50 megapixels) may be slow on phones because all the work happens on your device.'],
    ],
    related: ['jpg-to-png', 'image-to-webp', 'image-compressor', 'image-resizer'],
  },
  {
    slug: 'jpg-to-png',
    name: 'JPG to PNG',
    icon: '🔄',
    category: 'image',
    title: 'JPG to PNG Converter — Free Online Image Converter',
    description: 'Convert JPG or JPEG images to lossless PNG online. Free, unlimited batch conversion that runs in your browser — your photos are never uploaded.',
    h1: 'JPG to PNG Converter',
    lead: 'Convert JPG, JPEG, WebP or GIF images to lossless PNG. Batch conversion right in your browser, with no uploads and no watermarks.',
    ui: converterUI('image/png'),
    script: 'convert.js',
    about: `<p>PNG is a <strong>lossless</strong> format, which means it never throws away detail when you save or re-save it. Converting a JPG to PNG is useful when you want to edit an image repeatedly without adding more compression artefacts, when a website or app only accepts PNG, or when you plan to add transparency later in an editor.</p>
<p>Note that converting cannot restore detail that JPG compression already removed, and PNG files of photos are usually larger than the original JPG. For smaller files, use the <a href="/image-compressor/">image compressor</a> or <a href="/image-to-webp/">WebP converter</a> instead.</p>`,
    steps: [
      'Choose or drop your JPG/JPEG images into the box.',
      'Each image is converted to PNG automatically.',
      'Download images one by one or click Download all.',
    ],
    faq: [
      ['Why is my PNG bigger than the JPG?', 'PNG stores every pixel without lossy compression, so photos usually become larger. That is expected — PNG trades size for perfect, repeatable quality.'],
      ['Does converting to PNG improve image quality?', 'No. It preserves the current quality exactly, but it cannot recover detail that was lost when the JPG was created.'],
      ['Can I convert WebP or GIF to PNG too?', 'Yes. Any image your browser can open — JPG, WebP, GIF, BMP, AVIF and more — can be converted to PNG here.'],
      ['Are my files uploaded?', 'No. Conversion happens locally in your browser and your files never leave your device.'],
    ],
    related: ['png-to-jpg', 'image-to-webp', 'image-resizer', 'image-compressor'],
  },
  {
    slug: 'image-to-webp',
    name: 'Image to WebP',
    icon: '⚡',
    category: 'image',
    title: 'Convert Image to WebP Online — PNG/JPG to WebP Free',
    description: 'Convert PNG and JPG images to WebP for faster websites. Free online WebP converter with quality control that runs privately in your browser.',
    h1: 'Image to WebP Converter',
    lead: 'Convert PNG and JPG images to the modern WebP format to make your website load faster. Adjustable quality, batch conversion and no uploads.',
    ui: converterUI('image/webp'),
    script: 'convert.js',
    about: `<p><strong>WebP</strong> is an image format created by Google that produces files typically <strong>25–35% smaller</strong> than JPG at the same visual quality, and it supports transparency like PNG. Every modern browser supports WebP, so it is one of the easiest ways to improve page speed and Core Web Vitals.</p>
<p>Use a quality of 75–85% for photos on websites. For logos and graphics with sharp edges, try 90% or higher. If your browser cannot encode WebP (some older Safari versions), the tool will tell you.</p>`,
    steps: [
      'Choose or drop PNG, JPG or other images.',
      'Set the quality — 80% is a great default for the web.',
      'Download the WebP files individually or all at once.',
    ],
    faq: [
      ['Is WebP better than JPG?', 'For most web images, yes: WebP is usually 25–35% smaller than JPG at similar quality and also supports transparency.'],
      ['Do all browsers support WebP?', 'All current versions of Chrome, Edge, Firefox, Safari and Opera display WebP images.'],
      ['Does WebP keep transparency?', 'Yes. Transparent areas in a PNG stay transparent in the WebP output.'],
      ['Is this WebP converter free?', 'Yes, completely free with no limits, sign-up or watermark.'],
    ],
    related: ['image-compressor', 'png-to-jpg', 'jpg-to-png', 'image-resizer'],
  },
  {
    slug: 'image-compressor',
    name: 'Image Compressor',
    icon: '🗜️',
    category: 'image',
    title: 'Image Compressor — Compress JPG, PNG & WebP Online Free',
    description: 'Reduce image file size online without visible quality loss. Compress JPG, PNG and WebP images in bulk, privately in your browser. Free and unlimited.',
    h1: 'Image Compressor',
    lead: 'Shrink JPG, PNG and WebP images for email, websites and social media. Set the quality and maximum width, then download the smaller files.',
    ui: `
<div class="tool" data-compress>
  ${dropzone('image/*')}
  <div class="row">
    <label class="field"><span>Quality <output data-qout>75</output>%</span>
      <input type="range" min="10" max="100" value="75" data-quality></label>
    <label class="field">Max width (px, optional)
      <input type="number" min="1" placeholder="e.g. 1920" inputmode="numeric" data-maxw></label>
    <label class="field">Output format
      <select data-format>
        <option value="auto">Same as original (PNG → JPG)</option>
        <option value="image/jpeg">JPG</option>
        <option value="image/webp">WebP</option>
      </select></label>
  </div>
  <p class="muted small" data-summary aria-live="polite"></p>
  <ul class="results" data-results aria-live="polite"></ul>
  <button type="button" class="btn" data-download-all hidden>Download all</button>
</div>`,
    script: 'compress.js',
    about: `<p>Large images slow down websites, fill up inboxes and get rejected by upload forms. This compressor re-encodes your images at the quality you choose and can optionally scale them down to a maximum width — the two most effective ways to cut file size.</p>
<p>For photos, a quality around <strong>70–80%</strong> usually cuts the size by 50–80% with no difference you can see. Because PNG is lossless, PNGs are compressed by converting them to JPG (or WebP, which keeps transparency). If a compressed file would come out larger than the original, the tool tells you so you can keep the original.</p>`,
    steps: [
      'Choose or drop one or more images.',
      'Lower the quality slider and optionally set a maximum width.',
      'Compare the before and after sizes shown for each image.',
      'Download the compressed images.',
    ],
    faq: [
      ['How much can I compress an image?', 'Photos typically shrink by 50–80% at 70–80% quality. Adding a maximum width (for example 1920 px) reduces size even more.'],
      ['Will compression make my image blurry?', 'Not at moderate settings. Below about 50% quality you may start to see blocky artefacts, so preview the result before using it.'],
      ['How do I compress a PNG with transparency?', 'Choose WebP as the output format. WebP keeps transparency and is much smaller than PNG.'],
      ['Are my images uploaded to a server?', 'No. Compression happens entirely in your browser, so your images stay private.'],
      ['Can I compress images to a specific size like 100 KB?', 'Lower the quality or the maximum width step by step until the size shown is under your target.'],
    ],
    related: ['image-resizer', 'image-to-webp', 'png-to-jpg', 'jpg-to-png'],
  },
  {
    slug: 'image-resizer',
    name: 'Image Resizer',
    icon: '📐',
    category: 'image',
    title: 'Image Resizer — Resize Images Online in Pixels or Percent',
    description: 'Resize images online to exact pixel dimensions or by percentage. Keep the aspect ratio, choose JPG, PNG or WebP output. Free, fast and private.',
    h1: 'Image Resizer',
    lead: 'Change the width and height of any image in pixels or percent, keep the aspect ratio locked, and download as JPG, PNG or WebP.',
    ui: `
<div class="tool" data-resize>
  ${dropzone('image/*', false, 'Choose an image or drop it here')}
  <div data-editor hidden>
    <p class="muted small" data-original></p>
    <div class="row">
      <label class="field">Width (px)<input type="number" min="1" inputmode="numeric" data-w></label>
      <label class="field">Height (px)<input type="number" min="1" inputmode="numeric" data-h></label>
      <label class="field">Scale (%)<input type="number" min="1" max="1000" value="100" inputmode="numeric" data-pct></label>
    </div>
    <div class="row">
      <label class="check"><input type="checkbox" checked data-lock> Keep aspect ratio</label>
      <label class="field">Format
        <select data-format><option value="image/jpeg">JPG</option><option value="image/png">PNG</option><option value="image/webp">WebP</option></select></label>
      <label class="field"><span>Quality <output data-qout>90</output>%</span>
        <input type="range" min="10" max="100" value="90" data-quality></label>
    </div>
    <div class="row">
      <button type="button" class="btn primary" data-go>Resize image</button>
    </div>
    <div class="preview" data-preview></div>
  </div>
</div>`,
    script: 'resize.js',
    about: `<p>Websites, online forms and social networks often require images of a particular size — for example 1080 × 1080 for an Instagram post, 1200 × 630 for a link preview, or a passport photo of 600 × 600 pixels. This resizer scales your picture to exact pixel dimensions or by a percentage using high-quality smoothing.</p>
<p>Keep <strong>aspect ratio</strong> ticked to avoid stretching: when you type a new width the height updates automatically, and vice versa. Shrinking an image also greatly reduces its file size; to shrink it further, run it through the <a href="/image-compressor/">image compressor</a>.</p>`,
    steps: [
      'Choose or drop an image.',
      'Type a new width or height in pixels, or a percentage.',
      'Pick the output format and quality.',
      'Click Resize image, check the preview and download.',
    ],
    faq: [
      ['How do I resize an image without stretching it?', 'Leave “Keep aspect ratio” ticked. Then you only set the width or the height and the other side is calculated for you.'],
      ['Can I make an image larger?', 'Yes, but enlarging cannot add real detail, so images may look soft when scaled up a lot.'],
      ['What size should images be for social media?', 'Common sizes: Instagram post 1080×1080, Instagram story 1080×1920, Facebook/LinkedIn link image 1200×630, X (Twitter) post 1600×900.'],
      ['Does resizing reduce file size?', 'Yes. Halving the width and height leaves a quarter of the pixels, which usually cuts the file size by about 70–75%.'],
    ],
    related: ['image-compressor', 'png-to-jpg', 'image-to-webp', 'qr-code-generator'],
  },
  {
    slug: 'qr-code-generator',
    name: 'QR Code Generator',
    icon: '🔳',
    category: 'utility',
    title: 'Free QR Code Generator — Create QR Codes (PNG & SVG)',
    description: 'Create free QR codes for URLs, text and Wi-Fi. Customise colours and size, then download as PNG or SVG. No sign-up, no expiry, no tracking.',
    h1: 'QR Code Generator',
    lead: 'Make a QR code for a website, text or Wi-Fi network. Choose the size and colours and download a high-resolution PNG or a scalable SVG — free forever, and the codes never expire.',
    ui: `
<div class="tool qr" data-qr>
  <div class="qr-form">
    <div class="tabs" role="tablist" aria-label="QR code content type">
      <button type="button" role="tab" aria-selected="true" data-mode="text">URL / Text</button>
      <button type="button" role="tab" aria-selected="false" data-mode="wifi">Wi-Fi</button>
    </div>
    <div data-panel="text">
      <label class="field">Website URL or text
        <textarea rows="3" data-text>https://example.com</textarea></label>
    </div>
    <div data-panel="wifi" hidden>
      <label class="field">Network name (SSID)<input type="text" data-ssid autocomplete="off"></label>
      <label class="field">Password<input type="text" data-wpass autocomplete="off"></label>
      <label class="field">Security
        <select data-enc><option value="WPA">WPA/WPA2/WPA3</option><option value="WEP">WEP</option><option value="nopass">None</option></select></label>
      <label class="check"><input type="checkbox" data-hidden> Hidden network</label>
    </div>
    <div class="row">
      <label class="field">Size (px)<input type="number" min="100" max="4000" step="50" value="600" data-size></label>
      <label class="field">Error correction
        <select data-ecc><option value="L">Low (7%)</option><option value="M" selected>Medium (15%)</option><option value="Q">Quartile (25%)</option><option value="H">High (30%)</option></select></label>
    </div>
    <div class="row">
      <label class="field">Foreground<input type="color" value="#111827" data-fg></label>
      <label class="field">Background<input type="color" value="#ffffff" data-bgc></label>
      <label class="check"><input type="checkbox" data-transparent> Transparent background</label>
    </div>
  </div>
  <div class="qr-out">
    <canvas width="300" height="300" data-canvas role="img" aria-label="Generated QR code"></canvas>
    <p class="error" data-err hidden></p>
    <div class="row center">
      <button type="button" class="btn primary" data-png>Download PNG</button>
      <button type="button" class="btn" data-svg>Download SVG</button>
    </div>
  </div>
</div>`,
    script: 'qr.js',
    vendor: ['qrcode.js'],
    about: `<p>A QR (Quick Response) code stores text that phones can read instantly with their camera. The most common use is a website link, but QR codes can also hold plain text or <strong>Wi-Fi login details</strong> so guests can join your network with one scan.</p>
<p>The codes made here are <strong>static</strong>: the content is stored inside the image itself, so they work forever and there is no redirect service that can expire, track scans or show ads. Download the <strong>SVG</strong> version for print — it stays sharp at any size. Keep strong contrast between the foreground and background (dark on light works best) and test the code with your phone before printing.</p>`,
    steps: [
      'Type or paste your URL or text, or switch to the Wi-Fi tab and enter your network details.',
      'Choose the size, error correction level and colours.',
      'Scan the preview with your phone to test it.',
      'Download as PNG for screens or SVG for print.',
    ],
    faq: [
      ['Do these QR codes expire?', 'No. They are static QR codes — the data is inside the image — so they keep working forever and do not depend on this website.'],
      ['Can I use the QR codes commercially?', 'Yes. You can use the generated codes on menus, flyers, packaging, business cards and anything else, free of charge.'],
      ['What is error correction?', 'Error correction lets a QR code be read even if part of it is dirty or covered. Higher levels are more robust but make the pattern denser. Medium is right for most uses; choose High if you will print on rough surfaces.'],
      ['PNG or SVG — which should I download?', 'PNG is best for websites, documents and messaging. SVG is a vector format that scales to any size without blurring, ideal for print.'],
      ['Why will my QR code not scan?', 'Make sure the colours have strong contrast, the foreground is darker than the background, the code is not too small, and there is a quiet margin around it.'],
    ],
    related: ['password-generator', 'base64-encode-decode', 'color-converter', 'image-resizer'],
  },

  // ───────────────────────────── TEXT ─────────────────────────────
  {
    slug: 'word-counter',
    name: 'Word Counter',
    icon: '📝',
    category: 'text',
    title: 'Word Counter — Count Words, Characters & Sentences Online',
    description: 'Free online word counter. Instantly count words, characters (with and without spaces), sentences and paragraphs, and see reading time and keyword density.',
    h1: 'Word Counter',
    lead: 'Paste or type your text to instantly count words, characters, sentences and paragraphs — plus reading time, speaking time and the most-used keywords.',
    ui: `
<div class="tool" data-wc>
  <label class="field">Your text
    <textarea rows="10" data-text placeholder="Start typing or paste your text here…"></textarea></label>
  <div class="stats" data-stats aria-live="polite"></div>
  <div class="row"><button type="button" class="btn" data-clear>Clear</button></div>
  <h2 class="h3">Top keywords</h2>
  <ol class="keywords" data-kw><li class="muted">Keywords appear here as you type.</li></ol>
</div>`,
    script: 'wordcount.js',
    about: `<p>Essays, blog posts, meta descriptions, tweets and job applications often come with strict length limits. This word counter updates live as you type so you always know exactly where you stand. It counts <strong>words, characters with and without spaces, sentences and paragraphs</strong>, estimates reading time (at 238 words per minute) and speaking time (at 150 words per minute), and lists your most frequent keywords to help you avoid repetition.</p>
<p>Your text is processed only in your browser and is never sent anywhere.</p>`,
    steps: [
      'Type or paste your text into the box.',
      'Read the live counts of words, characters, sentences and paragraphs.',
      'Check the keyword list to spot over-used words.',
    ],
    faq: [
      ['How are words counted?', 'A word is any run of letters or numbers separated by spaces or punctuation. Hyphenated words like “well-known” and contractions like “don’t” count as one word.'],
      ['Do spaces count as characters?', 'Both numbers are shown: characters including spaces and characters excluding spaces.'],
      ['How is reading time calculated?', 'Reading time assumes an average silent reading speed of 238 words per minute; speaking time assumes 150 words per minute.'],
      ['Is my text saved or uploaded?', 'No. Everything is calculated in your browser and nothing is stored or sent to a server.'],
    ],
    related: ['case-converter', 'password-generator', 'json-formatter', 'base64-encode-decode'],
  },
  {
    slug: 'case-converter',
    name: 'Case Converter',
    icon: '🔠',
    category: 'text',
    title: 'Case Converter — UPPERCASE, lowercase, Title Case & more',
    description: 'Convert text to UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case, kebab-case and more. Free online case converter with one-click copy.',
    h1: 'Case Converter',
    lead: 'Change text to upper case, lower case, title case, sentence case or programming cases like camelCase and snake_case with one click.',
    ui: `
<div class="tool" data-case>
  <label class="field">Text
    <textarea rows="8" data-text placeholder="Paste your text here…"></textarea></label>
  <div class="btn-grid" role="group" aria-label="Convert to">
    <button type="button" class="btn" data-c="upper">UPPERCASE</button>
    <button type="button" class="btn" data-c="lower">lowercase</button>
    <button type="button" class="btn" data-c="title">Title Case</button>
    <button type="button" class="btn" data-c="sentence">Sentence case</button>
    <button type="button" class="btn" data-c="camel">camelCase</button>
    <button type="button" class="btn" data-c="pascal">PascalCase</button>
    <button type="button" class="btn" data-c="snake">snake_case</button>
    <button type="button" class="btn" data-c="kebab">kebab-case</button>
    <button type="button" class="btn" data-c="constant">CONSTANT_CASE</button>
    <button type="button" class="btn" data-c="alternating">aLtErNaTiNg</button>
    <button type="button" class="btn" data-c="inverse">iNVERSE</button>
  </div>
  <div class="row"><button type="button" class="btn primary" data-copy>Copy text</button><button type="button" class="btn" data-clear>Clear</button></div>
</div>`,
    script: 'case.js',
    about: `<p>Accidentally typed a paragraph with Caps Lock on? Need a headline in Title Case or a variable name in camelCase? Paste your text, click a button and the text is converted in place, ready to copy.</p>
<ul><li><strong>Title Case</strong> capitalises the main words and keeps short words such as “and”, “of” and “the” in lower case.</li>
<li><strong>Sentence case</strong> capitalises only the first letter of each sentence.</li>
<li><strong>camelCase, PascalCase, snake_case, kebab-case</strong> and <strong>CONSTANT_CASE</strong> are naming styles used in programming, URLs and file names.</li></ul>`,
    steps: [
      'Paste or type your text.',
      'Click the case you want — the text is converted instantly.',
      'Click Copy text to copy the result.',
    ],
    faq: [
      ['What is the difference between Title Case and Sentence case?', 'Title Case capitalises most words (“The Quick Brown Fox”). Sentence case capitalises only the first word of each sentence (“The quick brown fox”).'],
      ['What is camelCase?', 'camelCase joins words without spaces and capitalises each word after the first, e.g. “userFirstName”. PascalCase also capitalises the first word: “UserFirstName”.'],
      ['When should I use kebab-case?', 'kebab-case (words joined by hyphens) is common for URLs, CSS class names and file names, e.g. “my-blog-post”.'],
      ['Can I undo a conversion?', 'Press Ctrl+Z (Cmd+Z on Mac) in the text box to undo.'],
    ],
    related: ['word-counter', 'json-formatter', 'base64-encode-decode', 'password-generator'],
  },

  // ───────────────────────────── DEV ─────────────────────────────
  {
    slug: 'json-formatter',
    name: 'JSON Formatter',
    icon: '{ }',
    category: 'dev',
    title: 'JSON Formatter & Validator — Beautify and Minify JSON Online',
    description: 'Format, validate and minify JSON online. Pretty-print with 2 or 4 spaces, sort keys and find syntax errors with line numbers. Free and private.',
    h1: 'JSON Formatter & Validator',
    lead: 'Paste JSON to pretty-print it, minify it or check it for errors. Invalid JSON is reported with the exact line and column.',
    ui: `
<div class="tool" data-json>
  <label class="field">JSON input
    <textarea rows="12" class="mono" spellcheck="false" data-in placeholder='{"name":"ToolNest","tools":["json","qr"]}'></textarea></label>
  <div class="row">
    <label class="field">Indent
      <select data-indent><option value="2">2 spaces</option><option value="4">4 spaces</option><option value="tab">Tab</option></select></label>
    <label class="check"><input type="checkbox" data-sort> Sort keys</label>
  </div>
  <div class="row">
    <button type="button" class="btn primary" data-act="format">Format</button>
    <button type="button" class="btn" data-act="minify">Minify</button>
    <button type="button" class="btn" data-act="validate">Validate</button>
    <button type="button" class="btn" data-copy>Copy</button>
    <button type="button" class="btn" data-dl>Download</button>
  </div>
  <p class="status" data-status role="status"></p>
</div>`,
    script: 'json.js',
    about: `<p>JSON (JavaScript Object Notation) is the most common format for APIs, configuration files and data exchange. Minified JSON from an API is hard to read, and a single missing comma or quote makes the whole document invalid. This tool <strong>formats</strong> JSON with clean indentation, <strong>minifies</strong> it to save bytes, and <strong>validates</strong> it, pointing to the line and column of the first error.</p>
<p>Your data is parsed with your browser's native JSON engine and never leaves your device, so it is safe to use with API responses and configuration files.</p>`,
    steps: [
      'Paste your JSON into the input box.',
      'Click Format to pretty-print, Minify to compress, or Validate to check it.',
      'Copy or download the result.',
    ],
    faq: [
      ['What are the most common JSON errors?', 'Trailing commas, single quotes instead of double quotes, unquoted keys, and comments. Standard JSON allows none of these.'],
      ['Is my JSON sent to a server?', 'No. Formatting and validation happen entirely in your browser.'],
      ['What does “Sort keys” do?', 'It orders the keys of every object alphabetically, which makes it easier to compare two JSON documents.'],
      ['Is there a size limit?', 'No fixed limit; files of several megabytes format in a fraction of a second on most devices.'],
    ],
    related: ['base64-encode-decode', 'case-converter', 'word-counter', 'color-converter'],
  },
  {
    slug: 'base64-encode-decode',
    name: 'Base64 Encode / Decode',
    icon: '🔐',
    category: 'dev',
    title: 'Base64 Encode & Decode Online — Text and Files',
    description: 'Encode text or files to Base64 and decode Base64 back to text online. Full UTF-8 and URL-safe support. Free, instant and private.',
    h1: 'Base64 Encoder & Decoder',
    lead: 'Encode text to Base64 or decode Base64 back to readable text, with full UTF-8 (emoji and accents) and URL-safe support. You can also turn a file into a Base64 data URL.',
    ui: `
<div class="tool" data-b64>
  <label class="field">Input
    <textarea rows="7" class="mono" spellcheck="false" data-in placeholder="Type text to encode, or paste Base64 to decode…"></textarea></label>
  <div class="row">
    <button type="button" class="btn primary" data-act="encode">Encode ↓</button>
    <button type="button" class="btn primary" data-act="decode">Decode ↓</button>
    <label class="check"><input type="checkbox" data-urlsafe> URL-safe (-_ instead of +/)</label>
  </div>
  <label class="field">Output
    <textarea rows="7" class="mono" spellcheck="false" readonly data-out></textarea></label>
  <p class="status" data-status role="status"></p>
  <div class="row"><button type="button" class="btn" data-copy>Copy output</button><button type="button" class="btn" data-swap>Use output as input</button></div>
  <h2 class="h3">File to Base64</h2>
  <label class="field">Choose a file<input type="file" data-file></label>
</div>`,
    script: 'base64.js',
    about: `<p>Base64 turns any data into a string made only of letters, digits, “+” and “/”, so it can travel safely through systems built for text — email attachments, JSON payloads, HTTP headers, and <code>data:</code> URLs that embed small images directly in HTML or CSS.</p>
<p>This tool handles Unicode correctly by encoding text as UTF-8 first, so accents, non-Latin scripts and emoji round-trip perfectly. Tick <strong>URL-safe</strong> to use the Base64URL alphabet found in JWT tokens and URLs. Remember: Base64 is an <em>encoding</em>, not encryption — anyone can decode it.</p>`,
    steps: [
      'Type or paste your text (or Base64 string) into the input.',
      'Click Encode or Decode.',
      'Copy the output, or pick a file to get its Base64 data URL.',
    ],
    faq: [
      ['Is Base64 encryption?', 'No. Base64 is a reversible encoding that anyone can decode. Never use it to protect passwords or secrets.'],
      ['Why is Base64 output larger than the input?', 'Base64 represents every 3 bytes with 4 characters, so encoded data is about 33% larger.'],
      ['What is URL-safe Base64?', 'A variant that replaces “+” with “-” and “/” with “_” (and usually drops “=” padding) so the result can be used in URLs and file names. JWTs use it.'],
      ['Does it support emoji and non-English text?', 'Yes. Text is converted to UTF-8 before encoding, so every Unicode character is supported.'],
    ],
    related: ['json-formatter', 'password-generator', 'case-converter', 'qr-code-generator'],
  },
  {
    slug: 'color-converter',
    name: 'Color Picker & Converter',
    icon: '🎨',
    category: 'dev',
    title: 'Color Picker & Converter — HEX to RGB, HSL, CMYK',
    description: 'Pick a colour and convert it between HEX, RGB, HSL, HSV and CMYK. Check contrast against white and black and get tints and shades. Free online colour tool.',
    h1: 'Color Picker & Converter',
    lead: 'Pick any colour or paste a HEX, RGB or HSL value to get every other format, WCAG contrast ratios, and a palette of tints and shades.',
    ui: `
<div class="tool" data-color>
  <div class="row">
    <label class="field">Pick a colour<input type="color" value="#2563eb" data-picker></label>
    <label class="field grow">Or type HEX, RGB or HSL
      <input type="text" value="#2563eb" spellcheck="false" autocomplete="off" data-input></label>
  </div>
  <p class="error" data-err hidden></p>
  <div class="swatch" data-swatch></div>
  <table class="kv" data-table></table>
  <h2 class="h3">Tints and shades</h2>
  <div class="shades" data-shades></div>
</div>`,
    script: 'color.js',
    about: `<p>Designers and developers constantly move between colour formats: <strong>HEX</strong> (#2563eb) and <strong>RGB</strong> for CSS, <strong>HSL</strong> for building palettes, <strong>HSV</strong> in design tools and <strong>CMYK</strong> for print. Pick a colour or type any of these formats and all the others update instantly. Click any value to copy it.</p>
<p>The contrast ratios show whether text in this colour is readable on white or black backgrounds according to the WCAG accessibility guidelines: 4.5:1 or more passes AA for normal text, and 7:1 passes AAA.</p>`,
    steps: [
      'Use the colour picker or type a HEX, RGB or HSL value.',
      'Read the converted values in every format and click one to copy it.',
      'Check the contrast ratios and choose a tint or shade if needed.',
    ],
    faq: [
      ['How do I convert HEX to RGB?', 'Split the six hex digits into three pairs and convert each pair from base 16 to decimal: #2563eb → 37, 99, 235. This tool does it instantly.'],
      ['What is a good contrast ratio?', 'WCAG requires at least 4.5:1 for normal text (AA) and 3:1 for large text. 7:1 meets the stricter AAA level.'],
      ['Is the CMYK value exact for printing?', 'It is a mathematical conversion. Real print colours depend on the printer profile, so ask your printer for a proof for brand-critical work.'],
      ['Which formats can I type?', 'HEX (#rgb or #rrggbb), rgb(37, 99, 235) and hsl(221, 83%, 53%) are all accepted.'],
    ],
    related: ['qr-code-generator', 'json-formatter', 'image-to-webp', 'unit-converter'],
  },

  // ───────────────────────────── UTILITY ─────────────────────────────
  {
    slug: 'password-generator',
    name: 'Password Generator',
    icon: '🔑',
    category: 'utility',
    title: 'Strong Password Generator — Secure Random Passwords',
    description: 'Generate strong, random passwords instantly. Choose length, uppercase, numbers and symbols. Uses your browser’s secure random generator — nothing is stored or sent.',
    h1: 'Strong Password Generator',
    lead: 'Create strong, truly random passwords with your browser’s cryptographically secure generator. Choose the length and character types, then copy with one click.',
    ui: `
<div class="tool" data-pw>
  <div class="pw-out">
    <output class="mono pw" data-out aria-live="polite"></output>
    <button type="button" class="btn primary" data-copy>Copy</button>
    <button type="button" class="btn" data-gen aria-label="Generate new password">↻ New</button>
  </div>
  <div class="meter" aria-hidden="true"><span data-meter></span></div>
  <p class="small" data-strength></p>
  <label class="field"><span>Length: <output data-lout>16</output></span>
    <input type="range" min="4" max="64" value="16" data-len></label>
  <div class="checks">
    <label class="check"><input type="checkbox" checked data-set="upper"> Uppercase (A–Z)</label>
    <label class="check"><input type="checkbox" checked data-set="lower"> Lowercase (a–z)</label>
    <label class="check"><input type="checkbox" checked data-set="digits"> Numbers (0–9)</label>
    <label class="check"><input type="checkbox" checked data-set="symbols"> Symbols (!@#$…)</label>
    <label class="check"><input type="checkbox" data-noamb> Avoid look-alikes (I, l, 1, O, 0)</label>
  </div>
  <h2 class="h3">More passwords</h2>
  <ul class="pw-list mono" data-list></ul>
</div>`,
    script: 'password.js',
    about: `<p>Weak and reused passwords are the most common way accounts get hacked. A strong password is <strong>long</strong> (16+ characters), <strong>random</strong> and <strong>unique</strong> for every site. This generator uses <code>crypto.getRandomValues</code>, the same cryptographically secure random source used by password managers, and guarantees at least one character from every set you select.</p>
<p>Passwords are generated on your device and are never sent, logged or stored. For best security, save them in a password manager rather than writing them down.</p>`,
    steps: [
      'Choose the length — 16 or more characters is recommended.',
      'Select which character types to include.',
      'Click Copy, or pick one of the extra passwords below.',
    ],
    faq: [
      ['How long should my password be?', 'At least 12 characters, ideally 16 or more. Every extra character multiplies the number of guesses an attacker needs.'],
      ['Are these passwords truly random?', 'Yes. They come from your browser’s cryptographically secure random number generator (Web Crypto API), not from Math.random.'],
      ['Do you store the passwords I generate?', 'No. Generation happens entirely in your browser; nothing is sent to or saved on any server.'],
      ['What does the strength meter measure?', 'It estimates entropy in bits from the length and character pool. Above 80 bits is very strong; above 128 bits is effectively uncrackable by brute force.'],
    ],
    related: ['qr-code-generator', 'base64-encode-decode', 'word-counter', 'case-converter'],
  },
  {
    slug: 'unit-converter',
    name: 'Unit Converter',
    icon: '📏',
    category: 'utility',
    title: 'Unit Converter — Length, Weight, Temperature, Volume & more',
    description: 'Free online unit converter for length, weight, temperature, volume, area, speed, time and data storage. Convert metric and imperial units instantly.',
    h1: 'Unit Converter',
    lead: 'Convert between metric and imperial units for length, weight, temperature, volume, area, speed, time and digital storage — instantly as you type.',
    ui: `
<div class="tool" data-units>
  <label class="field">Category<select data-cat></select></label>
  <div class="conv">
    <label class="field">From<input type="number" value="1" step="any" inputmode="decimal" data-val><select data-from aria-label="From unit"></select></label>
    <button type="button" class="btn swap" data-swap aria-label="Swap units">⇄</button>
    <label class="field">To<output class="result" data-result></output><select data-to aria-label="To unit"></select></label>
  </div>
  <p class="formula muted small" data-formula></p>
  <h2 class="h3">All conversions</h2>
  <table class="kv" data-all></table>
</div>`,
    script: 'units.js',
    about: `<p>Whether you are following a recipe, checking a parcel weight, planning a trip or reading a spec sheet, you often need to switch between <strong>metric</strong> and <strong>imperial</strong> units. Choose a category, type a value and pick the units — the answer updates as you type, and the table below shows the value in every other unit of that category at once.</p>
<p>Conversions use exact international definitions (for example 1 inch = 2.54 cm and 1 pound = 0.45359237 kg). Digital storage includes both decimal units (kB, MB, GB) and binary units (KiB, MiB, GiB).</p>`,
    steps: [
      'Choose a category such as Length or Temperature.',
      'Enter the value and pick the “from” and “to” units.',
      'Read the result, or scan the table for every other unit.',
    ],
    faq: [
      ['How many centimetres are in an inch?', 'Exactly 2.54 cm. One foot is 30.48 cm and one mile is 1.609344 km.'],
      ['How do I convert Celsius to Fahrenheit?', 'Multiply by 9/5 and add 32. For example, 25 °C × 9/5 + 32 = 77 °F.'],
      ['How many pounds are in a kilogram?', 'One kilogram is about 2.20462 pounds; one pound is exactly 0.45359237 kg.'],
      ['What is the difference between MB and MiB?', 'A megabyte (MB) is 1,000,000 bytes; a mebibyte (MiB) is 1,048,576 bytes. Drive makers use MB/GB, while many operating systems report MiB/GiB.'],
    ],
    related: ['color-converter', 'word-counter', 'password-generator', 'image-resizer'],
  },
];
