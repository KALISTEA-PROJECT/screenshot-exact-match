/** Contact address used across the legal pages. */
export const legalEmail = "info@kalisteaswimwear.com";
export const legalUpdated = "10 December 2026";

export interface LegalSection {
  readonly heading: string;
  readonly paragraphs: ReadonlyArray<string>;
  readonly list?: ReadonlyArray<string>;
}
export interface LegalDocument {
  readonly slug: string;
  readonly title: string;
  readonly intro: string;
  readonly sections: ReadonlyArray<LegalSection>;
}

export const legalDocuments: ReadonlyArray<LegalDocument> = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    intro:
      "Your privacy matters to us. This policy explains what personal information KALISTÉA collects when you visit kalisteaswimwear.com or shop with us, why we collect it and how you can control it.",
    sections: [
      {
        heading: "Who we are",
        paragraphs: [
          `KALISTÉA ("we", "us") operates this website and is responsible for your personal information. For any privacy question or request, write to ${legalEmail}.`,
        ],
      },
      {
        heading: "Information we collect",
        paragraphs: ["We collect information in two ways:"],
        list: [
          "Information you give us: your name, email address, delivery and billing address, phone number, order details, account details and any message you send us.",
          "Information collected automatically: your IP address, browser and operating system, language, the page you came from, the pages you visit, how long you stay and the searches you make. We use it to keep the site secure and to understand traffic as a whole.",
          "Payment details are entered directly with our payment providers. We never see or store your full card number.",
        ],
      },
      {
        heading: "How we use your information",
        paragraphs: ["We use your information to:"],
        list: [
          "process, ship and follow up your orders, returns and refunds;",
          "take payments and prevent fraud;",
          "answer your messages and give you customer care;",
          "send you news, launches and offers, only if you have agreed to receive them;",
          "improve our website, our collections and your experience;",
          "meet our legal and accounting obligations.",
        ],
      },
      {
        heading: "Legal bases",
        paragraphs: [
          "We process your information because it is needed to perform our contract with you (your order), because you have given your consent (for example to our newsletter), because the law requires it, or because we have a legitimate interest in running and protecting our business. You can withdraw your consent at any time.",
        ],
      },
      {
        heading: "Payments",
        paragraphs: [
          "Payments are handled by secure, PCI-DSS compliant payment providers. Your payment data is encrypted and is only kept for as long as needed to complete your purchase. If you choose a pay-later or instalment option, we share the contact and order details that provider needs to assess and process your payment.",
        ],
      },
      {
        heading: "Sharing your information",
        paragraphs: [
          "We never sell your personal information. We only share it with trusted partners who help us run the shop, and only as much as they need: our hosting and e-commerce platform, payment providers, delivery carriers and email services. We may also disclose information when the law requires it, to prevent fraud or protect our rights, or if our business is sold or merged.",
        ],
      },
      {
        heading: "International transfers",
        paragraphs: [
          "Some of our partners may store or process information outside your country, including outside Switzerland and the European Economic Area. When this happens, we make sure appropriate safeguards are in place to protect it.",
        ],
      },
      {
        heading: "How long we keep it",
        paragraphs: [
          "We keep your information only as long as needed for the purposes above: to handle your orders, to meet legal and accounting obligations, to resolve disputes and to enforce our agreements. After that, it is deleted or made anonymous.",
        ],
      },
      {
        heading: "Cookies",
        paragraphs: [
          "We use cookies and similar technologies to make the site work, to remember your preferences, to measure how the site is used and, with your consent, to show you relevant advertising and social media content. You can block or delete cookies in your browser settings; some parts of the site may then not work as intended.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          `Depending on where you live, you may have the right to access your information, correct it, delete it, restrict or object to its use, receive a copy in a portable format and withdraw your consent. You can also object to direct marketing at any time. To use any of these rights, write to ${legalEmail}; we may ask you to confirm your identity first. You may also complain to your data protection authority.`,
        ],
      },
      {
        heading: "Children",
        paragraphs: [
          `Our website is not intended for anyone under 16 and we do not knowingly collect their information. If you believe a child has shared personal information with us, contact ${legalEmail} and we will delete it.`,
        ],
      },
      {
        heading: "Security",
        paragraphs: [
          "We use reasonable technical and organisational measures to protect your information. No method of transmission over the internet is completely secure, but we work hard to keep your data safe.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "We may update this policy from time to time. The latest version is always published on this page, with its date at the top.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [`Questions or concerns about your privacy? Write to us at ${legalEmail}.`],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms & Conditions",
    intro:
      "These terms and conditions apply to every order placed on kalisteaswimwear.com. Please read them before you buy: by placing an order, you accept them.",
    sections: [
      {
        heading: "About us",
        paragraphs: [
          `The online store at kalisteaswimwear.com is operated by KALISTÉA. You can reach us at ${legalEmail}.`,
        ],
      },
      {
        heading: "Who can order",
        paragraphs: [
          "To place an order you must be of legal age in your country of residence, or have the permission of a parent or guardian.",
        ],
      },
      {
        heading: "Our products",
        paragraphs: [
          "Our pieces are sold online only and are made in limited quantities, so availability is never guaranteed. We do our best to show colours and details accurately, but your screen may display them slightly differently.",
          "Our bikinis are sold as a set: you choose your top size and your bottom size separately, and the set is shipped, returned and refunded together.",
          "We may limit the quantities sold per person, household or order, and may discontinue any product at any time.",
        ],
      },
      {
        heading: "Prices and payment",
        paragraphs: [
          "Prices are shown in the currency displayed on the site. Shipping costs, and any taxes, are shown at checkout before you pay. We may change prices at any time, but the price that applies is the one shown when you placed your order.",
          "We accept the payment methods shown at checkout, including Visa, Mastercard and Carte Bancaire. For orders flagged as high risk, we may ask for proof of identity before shipping.",
        ],
      },
      {
        heading: "Your order",
        paragraphs: [
          "After you order, you will receive an email confirming the details. We may refuse or cancel an order, for example if a product is no longer available, if there was an error in its price or description, or if we suspect fraud. If this happens, we will let you know by email or phone and fully refund any amount paid.",
        ],
      },
      {
        heading: "Shipping, returns and refunds",
        paragraphs: [
          "Delivery times, costs and customs are explained in our Shipping policy. You can return your pieces within 14 days of receiving them, as described in our Returns policy and our Refund policy.",
        ],
      },
      {
        heading: "Guarantee",
        paragraphs: [
          "Your statutory rights as a consumer are not affected by these terms. If a piece arrives damaged or faulty, contact us and we will make it right.",
        ],
      },
      {
        heading: "Governing law",
        paragraphs: [
          "These terms are governed by Swiss law and any dispute will be brought before the competent courts of Switzerland. This does not remove any mandatory consumer protection you enjoy under the law of the country where you live. The United Nations Convention on Contracts for the International Sale of Goods does not apply.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [`Questions about these terms? Write to ${legalEmail}.`],
      },
    ],
  },
  {
    slug: "terms-of-service",
    title: "Terms of Service",
    intro:
      "These terms of service govern your use of kalisteaswimwear.com and everything on it. By visiting or using the website, you agree to them.",
    sections: [
      {
        heading: "Using our website",
        paragraphs: [
          "You agree to use the website lawfully and respectfully. In particular, you must not:",
        ],
        list: [
          "use the site for any illegal or unauthorised purpose;",
          "infringe our intellectual property or anyone else's;",
          "harass, abuse or harm others, or submit false or misleading information;",
          "upload viruses or any harmful code;",
          "collect other users' personal information;",
          "spam, scrape or crawl the site, or try to get around its security.",
        ],
      },
      {
        heading: "Accuracy of information",
        paragraphs: [
          "We work hard to keep the information on the site correct and up to date, but it may occasionally contain errors, inaccuracies or omissions. We may correct them at any time without notice, including after an order has been placed.",
        ],
      },
      {
        heading: "Changes to the service and prices",
        paragraphs: [
          "We may change, suspend or discontinue the website or any part of it, and change our prices, at any time and without notice.",
        ],
      },
      {
        heading: "Links to other websites",
        paragraphs: [
          "Our site may link to other websites, such as Instagram. We are not responsible for their content or practices, and visiting them is at your own risk.",
        ],
      },
      {
        heading: "Your comments and feedback",
        paragraphs: [
          "If you send us ideas, suggestions or other feedback, we may use them freely and without any obligation to you. You are responsible for what you send us, and we may remove any content we consider unlawful or offensive.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "All content on this website, including the KALISTÉA name and logo, designs, photographs, videos and text, belongs to KALISTÉA or its partners and is protected by intellectual property laws. You may not copy, reproduce or use it without our written permission.",
        ],
      },
      {
        heading: "Disclaimer",
        paragraphs: [
          'The website is provided "as is" and "as available". We do not guarantee that it will always be uninterrupted, secure or error-free. You use it at your own risk.',
        ],
      },
      {
        heading: "Limitation of liability",
        paragraphs: [
          "To the fullest extent permitted by law, KALISTÉA is not liable for any indirect or consequential loss arising from your use of the website. Nothing in these terms limits liability that cannot be limited by law.",
        ],
      },
      {
        heading: "Indemnification",
        paragraphs: [
          "You agree to hold KALISTÉA harmless from any claim made by a third party because you breached these terms or broke the law while using the website.",
        ],
      },
      {
        heading: "Severability and assignment",
        paragraphs: [
          "If any part of these terms is found to be invalid, the rest remains in force. You may not transfer your rights under these terms without our consent; we may transfer ours, for example if our business is sold.",
        ],
      },
      {
        heading: "Governing law",
        paragraphs: [
          "These terms are governed by Swiss law and the competent courts of Switzerland have jurisdiction, without prejudice to any mandatory consumer protection in your country of residence.",
        ],
      },
      {
        heading: "Changes to these terms",
        paragraphs: [
          "We may update these terms at any time by publishing a new version on this page. Continuing to use the website means you accept the updated terms.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [`Questions about these terms? Write to ${legalEmail}.`],
      },
    ],
  },
  {
    slug: "refund-policy",
    title: "Refund Policy",
    intro:
      "We want you to love every KALISTÉA piece. If something is not right, here is how refunds work.",
    sections: [
      {
        heading: "14 days to change your mind",
        paragraphs: [
          "You can return your order within 14 days of receiving it. Returns sent after this period cannot be accepted.",
        ],
      },
      {
        heading: "Eligible items",
        paragraphs: ["To be refunded, your pieces must be:"],
        list: [
          "in their original condition, unworn and unwashed;",
          "returned with all original tags and labels attached;",
          "sent back in their original packaging;",
          "for bikinis, returned as a complete set (top and bottom).",
        ],
      },
      {
        heading: "Non-refundable items and costs",
        paragraphs: ["The following cannot be refunded:"],
        list: [
          "items bought on promotion;",
          "original delivery costs;",
          "the cost of sending your return back to us.",
        ],
      },
      {
        heading: "How your refund is made",
        paragraphs: [
          "Once your return arrives, we inspect it and let you know by email whether it is approved. Approved refunds go back to your original payment method. Depending on your bank, it may take a few working days to appear on your account. We do not offer store credit, but we are happy to offer an exchange instead.",
        ],
      },
      {
        heading: "Returns we cannot accept",
        paragraphs: [
          "Items received after the 14-day period, or that are worn, washed, damaged or missing their tags, will not be refunded. They will be sent back to you, and the shipping cost will be charged to you.",
        ],
      },
      {
        heading: "Damaged or incorrect items",
        paragraphs: [
          `If your order arrives damaged, faulty or is not what you ordered, write to ${legalEmail} within 14 days of delivery with your order number and a few photos. We will arrange a replacement or a full refund, including delivery costs.`,
        ],
      },
      {
        heading: "Contact",
        paragraphs: [`Any question about a refund? Write to ${legalEmail} with your order number.`],
      },
    ],
  },
  {
    slug: "shipping-delivery",
    title: "Shipping",
    intro:
      "From our hands to your summer. Here is everything you need to know about how your KALISTÉA order travels to you.",
    sections: [
      {
        heading: "Delivery times",
        paragraphs: ["Once your order has been dispatched, delivery usually takes:"],
        list: [
          "Switzerland: 1 to 2 working days",
          "Europe: 2 to 4 working days",
          "Rest of the world: up to 10 working days",
        ],
      },
      {
        heading: "Shipping costs",
        paragraphs: [
          "Shipping costs depend on your destination and are calculated at checkout, before you pay. Express shipping is complimentary on every order over $250.",
        ],
      },
      {
        heading: "Customs and duties",
        paragraphs: [
          "For orders shipped outside the country of dispatch, customs duties and import taxes may apply. They are not included in our prices or shipping costs and are the responsibility of the customer.",
        ],
      },
      {
        heading: "Tracking your order",
        paragraphs: [
          "When your order leaves us, you will receive an email with your tracking details so you can follow it all the way to your door.",
        ],
      },
      {
        heading: "Delays",
        paragraphs: [
          "Delivery times are estimates. Delays caused by carriers, customs or events beyond our control are not our responsibility, but we will always help you follow up with the carrier.",
        ],
      },
      {
        heading: "Returns",
        paragraphs: [
          "Shipping costs are not refunded when you return an order. See our Returns policy for how to send pieces back.",
        ],
      },
    ],
  },
  {
    slug: "returns-exchanges",
    title: "Returns",
    intro: "Not quite right? You have 14 days from receiving your order to return or exchange it.",
    sections: [
      {
        heading: "How to return",
        paragraphs: [
          `Contact us through our contact page or at ${legalEmail} with your order number within 14 days of receiving your order. We will reply with the return instructions. We may also suggest a different size, colour or model.`,
        ],
      },
      {
        heading: "Conditions",
        paragraphs: ["Your return is accepted if your pieces are:"],
        list: [
          "returned within 14 days of receipt;",
          "unworn and unwashed, in their original condition;",
          "complete with all original tags and labels;",
          "in their original packaging;",
          "for bikinis, returned as a complete set (top and bottom).",
        ],
      },
      {
        heading: "Exchanges",
        paragraphs: [
          "Prefer another size or colour? Tell us in your message and we will exchange your piece, subject to availability.",
        ],
      },
      {
        heading: "Return shipping",
        paragraphs: [
          "Return shipping costs are paid by the customer, and original delivery costs are not refunded. We recommend a tracked service, as we cannot be responsible for parcels lost on their way back to us.",
        ],
      },
      {
        heading: "Items that cannot be returned",
        paragraphs: ["Items bought on promotion cannot be returned or exchanged."],
      },
      {
        heading: "Refused returns",
        paragraphs: [
          "Pieces received after 14 days, or that are worn, washed or damaged, cannot be accepted. They will be sent back to you and the shipping cost will be deducted.",
        ],
      },
    ],
  },
];

/**
 * Finds a legal document by its page slug.
 *
 * @param slug - The page slug.
 * @returns The legal document, or undefined when the slug is not a legal page.
 */
export function findLegalDocument(slug: string): LegalDocument | undefined {
  return legalDocuments.find((document) => document.slug === slug);
}
