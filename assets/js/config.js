/* Public configuration only. Never put account passwords or API secrets here.
 * Paths are relative to the site root. Re-export after changing shared content. */
(function (g) {
  'use strict';
  g.SBS_CONFIG = {
    origin: 'https://securebizsolutions.com',
    production: false,
    clientApprovedStaticDelivery: false,
    phone: { display: '(866) 621-1623', number: '+18666211623' },
    logos: { color: 'assets/images/securebiz-logo.png', white: 'assets/images/securebiz-logo-white.svg' },
    calendars: { advisor: '', freshStart: '' },
    forms: { funding: '263016439712051', merchant: '263016995963066', contact: '263016974141051', upload: '263017177786062' },
    analytics: { enabled: false, ga4: '', metaPixel: '' },
    videos: {
      home: { src: '', poster: '', captions: '', title: 'See how Secure Biz works in 90 seconds' },
      owner: { src: '', poster: '', captions: '', title: 'Hear it from our founder' },
      funding: { src: '', poster: '', captions: '', title: 'Which funding option fits you?' }
    },
    /* Insert only approved assets. Each entry: { src, small, alt, approved: true }.
     * See docs/image-candidates.html for the separate approval catalog. */
    images: {},
    storyLogos: {},
    legal: {
      "privacy": {
        "title": "Secure Biz Solutions – Privacy Policy",
        "updated": "November 30, 2026",
        "sections": [
          {
            "heading": "",
            "paragraphs": [
              "This Privacy Policy explains how Secure Biz Solutions collects, uses, shares and protects information when you visit our website, contact us, or apply for funding or merchant services through us. Secure Biz Solutions is a brand of Nerdy Biz LLC (\"Secure Biz,\" \"we,\" \"us\" or \"our\"). \"You\" means the person using our website or services and, where it applies, the business you represent.",
              "By using our website or services, you agree to this Privacy Policy and to our Terms of Use."
            ]
          },
          {
            "heading": "1. What we do",
            "paragraphs": [
              "Secure Biz helps businesses find financing, such as term loans, lines of credit, equipment financing and cash advances, through a network of third-party lending and funding partners. We also offer merchant (payment processing) services. Unless a separate written agreement says otherwise, we are not the lender. Approval, rates and terms are set by the funding partner."
            ]
          },
          {
            "heading": "2. Information we collect",
            "paragraphs": [
              "Information you give us. When you fill out a form, apply for funding, book a call or contact us, we may collect:",
              "Contact details: name, email address, phone numbers and mailing address.",
              "Identity details: date of birth, Social Security number, and a driver's license or other government ID, used to verify who you are.",
              "Business details: business name, type, industry, time in business, revenue, number of employees, Employer Identification Number (EIN) and ownership information, including beneficial owners where the law requires it.",
              "Financial details: bank statements, credit card processing statements, tax returns, average bank balances, existing debts, and personal and business credit history.",
              "Communications: the content of your calls, emails, texts and form submissions with us. Calls may be recorded for quality and training, and we'll tell you when they are.",
              "Information collected automatically. When you visit our website, we and our service providers may collect your IP address, browser and device type, operating system, general location (city or region), pages viewed, links clicked, and the site that referred you. See \"Cookies and tracking\" below.",
              "Information from others. To review a funding request, we and our funding partners may get information about you and your business from credit bureaus, identity verification and fraud prevention services, public records, referral partners, and the funding partners themselves."
            ]
          },
          {
            "heading": "3. How we use your information",
            "paragraphs": [
              "We use the information we collect to:",
              "Review your request and match your business with funding partners that may be a fit.",
              "Verify your identity and help prevent fraud, as federal anti-money-laundering rules require.",
              "Set up and support merchant services.",
              "Contact you about your application, account or request by phone, email or text, with your consent where the law requires it.",
              "Send you marketing about our services. You can opt out at any time; see \"Your choices.\"",
              "Run, secure and improve our website and services.",
              "Meet legal, tax, accounting and regulatory obligations, and protect our legal rights."
            ]
          },
          {
            "heading": "4. How we share your information",
            "paragraphs": [
              "We do not sell your personal information for money. We share it only as described here:",
              "Funding partners: when you apply, we send your application and supporting documents to the lenders and funding partners we believe may fund your business, so they can make a decision. Each partner handles your information under its own privacy policy.",
              "Service providers: companies that help us run our business, such as website hosting, customer relationship management (CRM) software, phone and texting platforms, email, e-signature, document storage and identity verification. They may use your information only to provide services to us.",
              "Our affiliates: companies under common ownership with Nerdy Biz LLC, only to provide or support the services you asked for.",
              "Legal reasons: when the law, a court order or a government request requires it, or to protect the rights, safety or property of Secure Biz, our customers or others, including to prevent fraud.",
              "Business transfers: if Secure Biz or Nerdy Biz LLC is involved in a merger, acquisition, financing or sale of assets.",
              "With your consent: for any other purpose you agree to.",
              "Text messaging data stays private. No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. All of the categories above exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties. We may share it only with the providers that deliver our text messages, such as our texting platform and phone carriers, to send the messages you asked to receive."
            ]
          },
          {
            "heading": "5. Text messages (SMS)",
            "paragraphs": [
              "If you agree to receive text messages from Secure Biz, we collect your mobile number, your consent (including the date, time and how you gave it) and the messages we exchange. We use this only to send the messages you signed up for and to honor opt-outs. Reply STOP to any message to stop receiving texts, or HELP for help. Message frequency varies, and message and data rates may apply. Full texting terms are in our Terms of Use."
            ]
          },
          {
            "heading": "6. Cookies and tracking",
            "paragraphs": [
              "Our website uses cookies and similar tools (small files and code that a browser stores or loads) to keep the site working, remember your preferences, measure traffic and show you relevant ads.",
              "Analytics: we use Google Analytics to understand how visitors use the site. You can opt out with Google's browser add-on at tools.google.com/dlpage/gaoptout.",
              "Advertising: we may use advertising cookies from Google and Meta (Facebook) to show our ads to people who visited our site and to measure whether ads work. You can manage these at adssettings.google.com and in your Facebook ad preferences.",
              "Industry opt-outs: you can opt out of interest-based ads from many companies at optout.aboutads.info and optout.networkadvertising.org.",
              "Your browser: most browsers let you block or delete cookies. Blocking them may stop parts of the site from working.",
              "Opt-outs work only on the browser and device where you set them. Our site does not currently respond to \"Do Not Track\" browser signals."
            ]
          },
          {
            "heading": "7. Your choices",
            "paragraphs": [
              "Marketing emails: click \"unsubscribe\" in any marketing email, or email us.",
              "Text messages: reply STOP to any text.",
              "Calls: ask us during any call to stop calling you, or email us.",
              "Access, correct or delete: email us to ask for a copy of the personal information we hold about you, to correct it, or to delete it. We'll verify your identity before acting. We may keep some information when the law requires it, for example records of a funding application.",
              "Opting out of marketing does not stop messages about an application or account you have open with us."
            ]
          },
          {
            "heading": "8. How long we keep information",
            "paragraphs": [
              "We keep personal information only as long as we need it for the purposes in this policy, including to meet legal, tax, accounting and record-keeping requirements. When we no longer need it, we delete it or make it anonymous."
            ]
          },
          {
            "heading": "9. Security",
            "paragraphs": [
              "We use reasonable administrative, technical and physical safeguards to protect your information, and we limit access to people who need it to do their jobs. No website, email or data transfer is ever completely secure, so we can't guarantee absolute security. Please don't email sensitive documents such as bank statements unless we ask you to and give you a secure way to send them."
            ]
          },
          {
            "heading": "10. Links to other sites",
            "paragraphs": [
              "Our website may link to sites we don't control, including funding partners' sites. Their privacy practices are governed by their own policies, not this one."
            ]
          },
          {
            "heading": "11. Children",
            "paragraphs": [
              "Our website and services are for businesses and adults 18 and older. We don't knowingly collect personal information from anyone under 18. If you believe a child has given us information, email us and we'll delete it."
            ]
          },
          {
            "heading": "12. State privacy rights",
            "paragraphs": [
              "Some states give their residents specific privacy rights. Wherever you live, you can make the requests described in \"Your choices\" by emailing us. We do not sell personal information for money and do not knowingly sell or share the personal information of anyone under 16."
            ]
          },
          {
            "heading": "13. Changes to this policy",
            "paragraphs": [
              "We may update this policy from time to time. When we do, we'll change the \"Last updated\" date above, and for significant changes we'll post a notice on our website. Continuing to use our website or services after an update means you accept the updated policy."
            ]
          },
          {
            "heading": "14. Contact us",
            "paragraphs": [
              "For questions about this policy or to make a privacy request, email info@securebizsolutions.com or call (866) 621-1623.",
              "Secure Biz Solutions is a brand of Nerdy Biz LLC."
            ]
          }
        ]
      },
      "terms": {
        "title": "Secure Biz Solutions – Terms of Use",
        "updated": "November 30, 2026",
        "sections": [
          {
            "heading": "1. Agreement to these terms",
            "paragraphs": [
              "The Secure Biz Solutions website and services are operated by Nerdy Biz LLC, doing business as Secure Biz Solutions (\"Secure Biz,\" \"we,\" \"us\" or \"our\"). These Terms of Use (the \"Terms\") apply when you use our website, contact us, or apply for funding or merchant services through us. \"You\" means the person using the website or services and the business you represent.",
              "By using the website or submitting an application, you agree to these Terms and to our Privacy Policy, which is part of these Terms. If you don't agree, please don't use the website or services."
            ]
          },
          {
            "heading": "2. Our services",
            "paragraphs": [
              "Secure Biz helps businesses find financing, such as term loans, lines of credit, equipment financing and cash advances, through a network of third-party lending and funding partners. We also offer merchant (payment processing) services.",
              "We are not the lender. Unless a separate written agreement says otherwise, funding decisions, rates, fees and terms are set by the funding partner, and your funding is governed by your agreement with that partner.",
              "No guarantee of approval. Submitting an application does not guarantee that you'll be approved, receive any particular amount, or get any particular rate or terms.",
              "Not financial advice. We are not financial, tax, legal or investment advisors. Talk with your accountant, attorney or other advisor before making financial decisions.",
              "If you sign a separate agreement with us or a funding partner, such as a loan agreement, funding agreement or merchant processing agreement, that agreement controls if it conflicts with these Terms."
            ]
          },
          {
            "heading": "3. Eligibility",
            "paragraphs": [
              "To use our services, you must be at least 18 years old, a legal resident of the United States, and authorized to act for the business you're applying for. You agree that everything you give us, for yourself and your business, is true, accurate and complete, and that you'll tell us if it changes. Giving false information may lead to your application being declined and may break the law."
            ]
          },
          {
            "heading": "4. Permission to check credit and verify information",
            "paragraphs": [
              "By submitting an application, you authorize Secure Biz, our funding partners, and anyone acting for us or them to:",
              "Get personal credit reports on you and on any other owner or guarantor named in the application, and business credit reports on your business.",
              "Verify your identity and your business information with identity verification services, fraud prevention services, banks, public records and other sources.",
              "Review bank statements, processing statements and other financial documents you provide or authorize us to retrieve.",
              "Share your application and documents with funding partners so they can review it.",
              "This permission covers your current application and, where you have an open account or renewal with a funding partner, ongoing reviews. Funding partners may require a personal guarantee or a lien on business assets; those terms will be in their agreement.",
              "Federal law requires financial companies to get, verify and record information that identifies each person and business applying for credit. That's why we ask for your name, address, date of birth, identification documents and similar information."
            ]
          },
          {
            "heading": "5. Electronic records and signatures",
            "paragraphs": [
              "You agree to receive notices, disclosures and documents from us electronically, including by email and on our website, and to sign documents electronically. Electronic signatures and records have the same effect as paper ones."
            ]
          },
          {
            "heading": "6. Consent to be contacted",
            "paragraphs": [
              "When you give us your phone number or email through a form, application, call or other means, you agree that Secure Biz and those acting for us may contact you about your request, application or account by phone, email or text. That includes calls and texts sent with automated technology or prerecorded messages, at any number you provide, including mobile numbers.",
              "Marketing calls and texts are sent only with your consent where the law requires it. You don't have to agree to marketing calls or texts as a condition of applying or buying anything. You can withdraw consent at any time: reply STOP to a text, tell us during a call, or email info@securebizsolutions.com.",
              "Carrier message and data rates may apply to calls and texts to your mobile phone."
            ]
          },
          {
            "heading": "7. Using our website",
            "paragraphs": [
              "You may use the website only for lawful purposes and only to learn about or use our services. You agree not to:",
              "Try to access information that isn't meant for you, or get personal information about other customers or users.",
              "Probe, scan or test the website's security, or get around any security or login measures.",
              "Disrupt the website, for example with viruses, automated scraping, flooding or overloading it.",
              "Use the website to send spam or unsolicited advertising.",
              "Submit an application for a business you aren't authorized to represent.",
              "We may suspend or block access to anyone who breaks these rules."
            ]
          },
          {
            "heading": "8. Our content and your submissions",
            "paragraphs": [
              "The website and everything on it, including text, graphics, logos, images, videos and software, belong to Nerdy Biz LLC or its licensors and are protected by copyright and trademark laws. You may view and print pages for your own use in working with us. You may not copy, change, distribute or create other works from our content without our written permission.",
              "If you send us feedback, suggestions, reviews or other material, you confirm that you have the right to share it, and you give us a free, permanent license to use it, including with your name if you submitted it with your name. Please don't send anything unlawful, abusive or that violates someone else's rights."
            ]
          },
          {
            "heading": "9. Text message (SMS) terms",
            "paragraphs": [
              "Program: Secure Biz Solutions sends text messages about your funding request or application, appointment reminders, account updates and, if you opt in to them, offers and information about our services.",
              "How you join: by checking the text message consent box on our website forms or by agreeing verbally on a call. Consent is not required to apply or buy anything.",
              "Number: messages come from (866) 621-1623.",
              "Frequency: message frequency varies.",
              "Cost: message and data rates may apply. Check your mobile plan.",
              "Opt out: reply STOP to any message to unsubscribe. You'll get one message confirming you're unsubscribed, and then no more texts unless you sign up again.",
              "Help: reply HELP to any message, email info@securebizsolutions.com, or call (866) 621-1623.",
              "Your number: by opting in, you confirm that you are the account holder for the mobile number or are authorized to use it.",
              "Carriers: mobile carriers are not liable for delayed or undelivered messages.",
              "Privacy: no mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging opt-in data and consent are never shared with third parties. See our Privacy Policy.",
              "We may change or end the text program at any time."
            ],
            "id": "sms"
          },
          {
            "heading": "10. Other websites and funding partners",
            "paragraphs": [
              "Our website may link to other sites, and we may refer you to funding partners. We don't control those sites or partners and aren't responsible for their content, products, decisions or privacy practices. When you work with a funding partner, you are that partner's customer for the funding it provides, and its own terms apply."
            ]
          },
          {
            "heading": "11. Disclaimers",
            "paragraphs": [
              "THE WEBSITE AND SERVICES ARE PROVIDED \"AS IS\" AND \"AS AVAILABLE,\" WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NON-INFRINGEMENT, TO THE FULLEST EXTENT THE LAW ALLOWS. WE DON'T PROMISE THAT THE WEBSITE WILL BE ERROR-FREE, UNINTERRUPTED OR SECURE, OR THAT ANY INFORMATION ON IT IS COMPLETE OR CURRENT."
            ]
          },
          {
            "heading": "12. Limitation of liability",
            "paragraphs": [
              "TO THE FULLEST EXTENT THE LAW ALLOWS, SECURE BIZ, NERDY BIZ LLC AND THEIR OWNERS, EMPLOYEES, CONTRACTORS AND AGENTS WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY OR PUNITIVE DAMAGES, OR FOR LOST PROFITS, LOST DATA OR LOST BUSINESS OPPORTUNITIES, ARISING FROM YOUR USE OF THE WEBSITE OR SERVICES OR FROM ANY FUNDING PARTNER'S DECISION, EVEN IF WE WERE TOLD SUCH DAMAGES WERE POSSIBLE."
            ]
          },
          {
            "heading": "13. Indemnification",
            "paragraphs": [
              "You agree to defend and hold harmless Secure Biz, Nerdy Biz LLC and their owners, employees, contractors and agents from third-party claims, losses and expenses, including reasonable attorneys' fees, that arise from your breach of these Terms, your violation of any law, or false information you provide."
            ]
          },
          {
            "heading": "14. Resolving disputes",
            "paragraphs": [
              "Notice first. Before starting a lawsuit or arbitration, you agree to email us at info@securebizsolutions.com describing the problem and what you want us to do, and to give us at least 30 days to fix it.",
              "Arbitration. If we can't resolve it, you and Secure Biz agree that any dispute about the website, these Terms or our services will be settled by binding individual arbitration, not in court. Either side may choose arbitration. It will be run by the American Arbitration Association under its commercial rules, before one arbitrator, and will take place in the federal judicial district where you are located, or by phone, video or written submissions. The Federal Arbitration Act governs this section. Either side may instead bring a qualifying claim in small claims court in your county or in Hillsborough County, Florida.",
              "No class actions. DISPUTES WILL BE HANDLED ONLY ON AN INDIVIDUAL BASIS. YOU AND SECURE BIZ EACH GIVE UP THE RIGHT TO BRING OR TAKE PART IN A CLASS, COLLECTIVE OR REPRESENTATIVE ACTION, AND THE RIGHT TO A JURY TRIAL, TO THE FULLEST EXTENT THE LAW ALLOWS.",
              "Time limit. To the fullest extent the law allows, any claim must be filed within one year after it arises.",
              "This section doesn't stop either side from asking a court for an injunction to protect intellectual property or to stop misuse of the website."
            ]
          },
          {
            "heading": "15. Governing law",
            "paragraphs": [
              "These Terms are governed by the laws of the State of Florida and applicable federal law, without regard to conflict-of-law rules. Any court case allowed under these Terms will be brought in the state or federal courts located in Hillsborough County, Florida."
            ]
          },
          {
            "heading": "16. Changes to these terms",
            "paragraphs": [
              "We may update these Terms from time to time. We'll change the \"Last updated\" date when we do. Continuing to use the website or services after an update means you accept the updated Terms."
            ]
          },
          {
            "heading": "17. Other terms",
            "paragraphs": [
              "If any part of these Terms can't be enforced, the rest stays in effect.",
              "If we don't enforce a part of these Terms right away, we haven't given up the right to enforce it later.",
              "These Terms, the Privacy Policy and any separate signed agreement are the full agreement between you and Secure Biz about the website and services.",
              "If you need an accommodation to use our website or services because of a disability, email us and we'll work with you."
            ]
          },
          {
            "heading": "18. Contact us",
            "paragraphs": [
              "Questions about these Terms: email info@securebizsolutions.com or call (866) 621-1623.",
              "Secure Biz Solutions is a brand of Nerdy Biz LLC."
            ]
          }
        ]
      },
      "smsApproved": true
    },
    heloc: { credit: 620, dti: 43, cltv: 85, retainedEquity: 15, maximum: 400000, days: 5 },
    amounts: ['Under $50K', '$50K–$250K', '$250K–$1M', '$1M+']
  };
})(globalThis);

Object.assign(globalThis.SBS_CONFIG,{"origin":"https://jera70404dev.github.io/Secure-Biz-Solutions","basePath":"/Secure-Biz-Solutions"});
