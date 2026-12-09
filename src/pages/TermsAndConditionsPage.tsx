import {
  LegalPageLayout,
  type LegalSection,
} from "../components/corporate/LegalPageLayout";

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      "Welcome to the Apex Group website. These Terms and Conditions govern your access to and use of this website, including its content, business information, enquiry facilities and links to our associated business websites.",
      "Apex Group brings together specialist businesses operating across transportation, renewable energy, industrial oils, specialty chemicals, automotive lubricants and retail and commercial fuelling.",
      "By accessing or using this website, you agree to these Terms and Conditions to the extent permitted by applicable law. If you do not agree with these terms, please discontinue your use of the website.",
    ],
  },
  {
    id: "business-divisions",
    title: "Our Business Divisions",
    paragraphs: [
      "The Apex Group website provides information about the following associated business divisions and their respective products, services and industrial capabilities.",
    ],
    points: [
      "Apex Road Lines — Bulk liquid and petroleum transportation and logistics.",
      "Apex Bio Fuel India Pvt. Ltd. — Renewable and biomass-based energy solutions.",
      "Pranar Oils & Chemicals — Industrial oils, base oils and specialty chemical products.",
      "Apex Natural Lubes & Chemicals FZCO — Automotive and industrial lubricant solutions.",
      "JS Fuels — Retail and commercial fuelling solutions.",
      "Each business may operate under its own commercial terms, contractual arrangements and applicable regulatory requirements.",
    ],
  },
  {
    id: "website-usage",
    title: "Website Usage",
    paragraphs: [
      "This website is intended to provide corporate information and facilitate legitimate business communication. Users are expected to access and use the website responsibly and lawfully.",
    ],
    points: [
      "Do not submit false, misleading, fraudulent or unlawful information.",
      "Do not attempt to gain unauthorised access to website systems, servers or databases.",
      "Do not introduce malicious software or interfere with website functionality.",
      "Do not impersonate another individual, organisation or representative.",
      "Do not use website enquiry facilities for unsolicited advertising, spam or abusive communication.",
      "Do not use website content in a manner that infringes intellectual property rights or applicable laws.",
    ],
  },
  {
    id: "products-and-services",
    title: "Products and Services",
    paragraphs: [
      "Product descriptions, service information, industry applications, images and technical references displayed on this website are provided for general informational purposes.",
      "Product availability, specifications, packaging, supply quantities, transportation arrangements and service capabilities may vary depending on the relevant business division, location, operating conditions and customer requirements.",
      "Information displayed on this website does not constitute a binding offer, technical guarantee or commitment to supply.",
      "Customers should obtain confirmation from the relevant business division regarding product suitability, specifications, safety documentation, pricing and applicable commercial conditions before making purchasing or operational decisions.",
    ],
  },
  {
    id: "business-enquiries",
    title: "Business Enquiries and Quotations",
    paragraphs: [
      "The website provides enquiry facilities through which individuals and organisations may communicate their business requirements to Apex Group.",
      "Submitting an enquiry does not create a purchase order, supply agreement, transportation contract or other binding commercial arrangement.",
    ],
    points: [
      "Users should provide accurate contact and business information.",
      "Quotations are subject to confirmation by the relevant business division.",
      "Pricing, taxes, delivery schedules, payment conditions and supply availability will be determined through separate commercial communication.",
      "Commercial commitments become binding only through an applicable accepted quotation, purchase order, contract or other legally recognised agreement.",
      "Submission of an enquiry does not guarantee acceptance, availability or a particular response time.",
    ],
  },
  {
    id: "industrial-safety",
    title: "Industrial Safety and Compliance",
    paragraphs: [
      "Certain products and services associated with Apex Group involve petroleum products, industrial chemicals, fuels, lubricants, bulk liquid transportation and industrial equipment.",
      "Customers and users must follow applicable safety procedures, product documentation, storage requirements, handling instructions and regulatory obligations relevant to their activities.",
      "General information published on this website is not a substitute for product-specific technical documentation, safety data sheets, professional engineering advice or regulatory approvals.",
      "The suitability of a product or service for a particular industrial application should be confirmed with the relevant business division and appropriately qualified professionals.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    paragraphs: [
      "The Apex Group name, associated business names, logos, website design, graphics, photographs, written content and other materials may be protected by applicable intellectual property laws.",
      "Such materials belong to their respective owners or are used with applicable permissions.",
    ],
    points: [
      "Website content may be viewed for legitimate informational and business purposes.",
      "Unauthorised reproduction, commercial redistribution or modification of protected content is prohibited unless permitted by law or the relevant rights holder.",
      "Use of Apex Group or associated business branding must not imply an unauthorised affiliation, endorsement or partnership.",
    ],
  },
  {
    id: "external-websites",
    title: "External Websites and Links",
    paragraphs: [
      "This website contains links to associated business websites and may include links to third-party services, mapping platforms and other external resources.",
      "External websites may have separate terms, privacy policies and operating practices. Users should review the applicable policies before interacting with those websites.",
      "The inclusion of a link does not constitute a guarantee of the accuracy, security or continued availability of external content.",
    ],
  },
  {
    id: "website-availability",
    title: "Website Availability and Accuracy",
    paragraphs: [
      "Apex Group aims to provide useful and accurate corporate information. However, website content may be updated, corrected or removed as business requirements change.",
      "We do not guarantee uninterrupted website access or that all information will remain current at all times.",
      "Website functionality may be temporarily affected by maintenance, technical issues, network interruptions or circumstances outside reasonable control.",
    ],
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, Apex Group is not responsible for indirect or consequential losses arising solely from reliance on general website information, temporary website unavailability or unauthorised third-party activities.",
      "Commercial liability relating to specific products, transportation services, supply arrangements or other transactions will be governed by the applicable commercial agreement and relevant law.",
      "Nothing in these Terms and Conditions excludes or restricts liability, consumer rights or other legal protections that cannot lawfully be excluded or restricted.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy and Personal Information",
    paragraphs: [
      "Personal information submitted through website enquiry facilities may be processed to understand requirements, respond to enquiries and facilitate relevant business communication.",
      "Further information about the collection, use and handling of personal information is provided in our Privacy Policy.",
    ],
  },
  {
    id: "governing-law",
    title: "Governing Law and Jurisdiction",
    paragraphs: [
      "These website Terms and Conditions are intended to be governed by the applicable laws of India.",
      "Subject to mandatory legal protections and applicable jurisdictional requirements, disputes concerning the use of this corporate website may be referred to courts of competent jurisdiction in Hyderabad, Telangana, India.",
      "Separate commercial agreements with individual business divisions may specify different governing laws, jurisdictions or dispute resolution arrangements.",
    ],
  },
  {
    id: "changes-to-terms",
    title: "Changes to These Terms",
    paragraphs: [
      "These Terms and Conditions may be revised to reflect changes in website functionality, business practices or applicable legal requirements.",
      "The current version will be made available on this page. Where required by applicable law, appropriate notice of material changes will be provided.",
      "Users are encouraged to review these terms periodically.",
    ],
  },
];

export function TermsAndConditionsPage() {
  return (
    <LegalPageLayout
      type="terms"
      title="Terms & Conditions"
      description="Understanding the terms governing your use of the Apex Group website, corporate information, business enquiries and associated services."
      sections={TERMS_SECTIONS}
    />
  );
}

export default TermsAndConditionsPage;
