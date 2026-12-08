# Recharge Plan UI Upgrade — Runnable Project

Recreation of the uploaded **“RECHARGE PLAN UI UPGRADE — HTML | CSS | JS”** video.

## Video screen recreated

### Basic Recharge Plan UI
- Mobile Recharge header and helper text.
- Prepaid / Postpaid tabs.
- All, Data, Voice, Validity and Combo category filters.
- Mobile number input.
- Recharge plan cards with price, data, calls and validity.
- Recharge button on each plan.

### Premium Recharge Plan UI
- Blue gradient-inspired hero banner: “Recharge Your Number”.
- Prepaid / Postpaid segmented control.
- All, Data, Voice, Validity and Combo category filters.
- Mobile number input.
- Four visually distinct plan cards with blue, teal, purple and orange CTA buttons.
- Best Value ribbon.
- Instant Recharge, Secure & Reliable, and 24x7 Customer Support benefits row.

## Interactions
- Switching Prepaid / Postpaid updates available plans.
- Category buttons filter plans.
- Mobile number input accepts digits only (10 digits max).
- Recharge validates Indian mobile number format (starts 6–9, 10 digits) and displays a demo confirmation.
- Basic and Premium controls operate independently.

## Plan data note
The visible video shows the premium plan amounts ₹149, ₹249, ₹399 and ₹599, with visible data/validity details recreated from the screen. Postpaid options are not clearly legible in the video, so those values are illustrative demo entries and are labelled as such here in source comments? The project keeps the visible prepaid plans as the primary screen and adds sample postpaid entries only to demonstrate the tab interaction. This is a front-end demo; it does not connect to a telecom operator or process payments.

## Readable source code transcribed from the video

### HTML (visible portion)

```html
<section class="recharge-box premium-box">
  <div class="premium-hero"></div>
  <div class="premium-type-tabs">
    <span class="premium-type-indicator"></span>
    <button class="premium-type active"
      data-type="prepaid">Prepaid
    </button>
  </div>
  <div class="premium-filters"></div>
  <div class="premium-plans">
    <article class="premium-plan plan-blue"
      data-category="data combo"></article>
  </div>
  <div class="premium-benefits"></div>
</section>
```

### CSS (readable portions)

```css
.premium-type-tabs {
  background: #f0f5fa;
  border-radius: 999px;
  margin-bottom: 26px;
  overflow: hidden;
}

.premium-type-indicator {
  width: calc(50% - 7.5px);
  height: calc(100% - 10px);
  border-radius: 999px;
  background: #1479f5;
  box-shadow: 0 5px 14px rgba(20,121,245,.25);
}

.premium-plan {
  border: 1px solid #dce6f0;
  background: #fff;
}

.plan-purple {
  border-color: #d4c8ff;
  background: linear-gradient(145deg,#fff,#fbf9ff);
}
```

Only readable code from the on-screen editor is transcribed. The rest of the HTML/CSS/JS is reconstructed to reproduce the visible UI and provide working filters and interactions.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Project structure

```text
recharge-plan-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

This is a functional recreation based on the visible video and legible source snippets. It is not a byte-for-byte extraction of the creator's complete original source project.
