import {
  LegalPageLayout,
  type LegalSection,
} from "../components/corporate/LegalPageLayout";

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      "Apex Group recognises the importance of privacy and the responsible handling of personal information provided by website visitors, customers, business representatives and prospective partners.",
      "This Privacy Policy explains how personal information may be collected, used, shared and retained when you access the Apex Group corporate website or communicate with us through its enquiry facilities.",
      "This policy applies to the Apex Group corporate website. Associated business websites may maintain separate privacy policies relevant to their own operations and services.",
    ],
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    paragraphs: [
      "We may collect personal and business information that you voluntarily provide when submitting an enquiry or communicating with our corporate office.",
    ],
    points: [
      "Full name and contact person details.",
      "Company or organisation name.",
      "Email address.",
      "Telephone or mobile number.",
      "Selected business division.",
      "Product, service or industrial application requirements.",
      "Other information voluntarily included in business communications.",
      "Enquiry submission date and time.",
    ],
  },
  {
    id: "technical-information",
    title: "Technical and Website Information",
    paragraphs: [
      "When you access our website, hosting infrastructure and enabled website services may process technical information necessary to deliver website functionality, maintain security and diagnose technical problems.",
    ],
    points: [
      "IP address and general network information.",
      "Browser type and operating system.",
      "Device type and display characteristics.",
      "Website access times and requested pages.",
      "Technical error and security-related information.",
    ],
  },
  {
    id: "how-we-use-information",
    title: "How We Use Your Information",
    paragraphs: [
      "Information provided to Apex Group may be used for legitimate business communication and purposes connected with your enquiry, subject to applicable data protection requirements.",
    ],
    points: [
      "Responding to business enquiries and customer requests.",
      "Understanding product specifications, quantities and service requirements.",
      "Connecting enquiries with the relevant business division.",
      "Preparing quotations and facilitating commercial discussions.",
      "Providing requested product or service information.",
      "Maintaining business communication and enquiry records.",
      "Protecting website functionality and preventing misuse.",
      "Complying with applicable legal and regulatory obligations.",
    ],
  },
  {
    id: "enquiry-form-processing",
    title: "Business Enquiry Processing",
    paragraphs: [
      "Our website provides business enquiry forms that allow visitors to communicate directly with Apex Group regarding products, services and potential business relationships.",
      "Enquiry information may be transmitted through Google Apps Script and recorded in Google Sheets or other authorised business systems used for enquiry management.",
      "Submission timestamps may be recorded using Indian Standard Time (IST) for administrative and business follow-up purposes.",
      "Relevant enquiry information may be made available to personnel responsible for reviewing, responding to and managing your business requirements.",
      "Please avoid including passwords, financial account credentials, government identification numbers or other unnecessary sensitive personal information in enquiry forms.",
    ],
  },
  {
    id: "business-division-sharing",
    title: "Sharing Within Apex Group",
    paragraphs: [
      "Apex Group operates through specialist business divisions. Where relevant to your enquiry, personal and business information may be shared with the appropriate division to facilitate a response or commercial discussion.",
    ],
    points: [
      "Apex Road Lines.",
      "Apex Bio Fuel India Pvt. Ltd.",
      "Pranar Oils & Chemicals.",
      "Apex Natural Lubes & Chemicals FZCO.",
      "JS Fuels.",
      "Information should be shared only to the extent reasonably necessary for the relevant business purpose and subject to applicable legal requirements.",
    ],
  },
  {
    id: "third-party-services",
    title: "Third-Party Service Providers",
    paragraphs: [
      "The website may rely on third-party technology providers for hosting, enquiry management, communication, mapping and related website functionality.",
      "These providers may process information as necessary to deliver their services and in accordance with their applicable terms and privacy policies.",
    ],
    points: [
      "Website hosting and content delivery providers.",
      "Google Apps Script and Google Sheets for enquiry processing where enabled.",
      "Email and business communication service providers.",
      "Google Maps or other mapping services used to display office locations.",
      "Other authorised technical service providers required for website operations.",
    ],
  },
  {
    id: "cookies-and-storage",
    title: "Cookies and Local Storage",
    paragraphs: [
      "The website may use cookies, browser local storage or similar technologies to support website functionality and remember user preferences.",
      "For example, your selected day or night display mode may be stored on your device to provide a consistent browsing experience.",
      "Embedded third-party services may use their own cookies or similar technologies, subject to their respective privacy policies.",
      "You may manage cookies and stored website information through your browser settings. Disabling certain storage features may affect website functionality or saved preferences.",
      "Where required by applicable law, appropriate notice and consent mechanisms will be provided for technologies that are not strictly necessary.",
    ],
  },
  {
    id: "data-security",
    title: "Data Security",
    paragraphs: [
      "Personal information should be handled using reasonable administrative, technical and organisational safeguards appropriate to the nature of the information and associated risks.",
      "Access to business enquiry information should be limited to authorised personnel and service providers who require it for legitimate business purposes.",
      "Although reasonable security measures can reduce risks, no internet transmission, electronic storage system or online service can guarantee absolute security.",
      "If you believe that information submitted through our website has been accessed or used improperly, please contact our corporate office.",
    ],
  },
  {
    id: "data-retention",
    title: "Data Retention",
    paragraphs: [
      "Personal information may be retained for as long as reasonably necessary to respond to enquiries, maintain relevant business records, manage commercial relationships and comply with applicable legal obligations.",
      "Retention periods may vary depending on the nature of the enquiry, whether a commercial relationship develops and applicable statutory or contractual requirements.",
      "Information that is no longer required should be securely deleted, anonymised or otherwise handled in accordance with applicable data protection requirements.",
    ],
  },
  {
    id: "international-processing",
    title: "International Data Processing",
    paragraphs: [
      "Apex Group's associated businesses and technology service providers may operate across different geographical locations.",
      "Depending on the relevant enquiry and service provider, information may be processed or stored outside the country from which it was submitted.",
      "Such processing is subject to applicable data protection requirements, lawful transfer conditions and any relevant restrictions imposed by competent authorities.",
    ],
  },
  {
    id: "your-privacy-rights",
    title: "Your Privacy Rights",
    paragraphs: [
      "Depending on applicable law, including relevant provisions of India's Digital Personal Data Protection Act, 2023 and associated rules as they become applicable, you may have rights concerning the processing of your personal information.",
    ],
    points: [
      "Request information about the processing of your personal data.",
      "Request correction or updating of inaccurate personal information.",
      "Request erasure of personal information, subject to applicable retention obligations.",
      "Withdraw consent where processing is based on consent.",
      "Raise a grievance regarding the handling of your personal information.",
      "Exercise other rights available under applicable data protection laws.",
      "Requests may be subject to appropriate identity verification and applicable legal exceptions.",
    ],
  },
  {
    id: "external-links",
    title: "External Websites",
    paragraphs: [
      "Our website contains links to associated business websites and may include links to third-party platforms and services.",
      "When you leave the Apex Group corporate website, the privacy practices of the destination website may apply.",
      "We encourage visitors to review the privacy policies of external websites before providing personal information.",
    ],
  },
  {
    id: "childrens-privacy",
    title: "Children's Privacy",
    paragraphs: [
      "The Apex Group corporate website is primarily intended for business representatives, industrial customers and individuals seeking corporate information.",
      "The website is not specifically directed towards children and is not intended to knowingly collect children's personal information without appropriate lawful authorisation.",
      "If you believe that a child's personal information has been submitted inappropriately, please contact us so that the matter can be reviewed and addressed in accordance with applicable law.",
    ],
  },
  {
    id: "policy-updates",
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "This Privacy Policy may be updated to reflect changes in business operations, website functionality, information handling practices or applicable legal requirements.",
      "The current version will be published on this page. Where required by applicable law, appropriate notice will be provided for material changes.",
      "Visitors are encouraged to review this policy periodically.",
    ],
  },
  {
    id: "privacy-contact",
    title: "Privacy Enquiries and Grievances",
    paragraphs: [
      "For questions regarding this Privacy Policy, personal information submitted through our website or requests relating to your privacy rights, please contact Apex Group using the corporate contact information provided below.",
      "Please include sufficient information to help us identify and understand your request, without submitting unnecessary sensitive personal information.",
      "Privacy-related requests will be handled in accordance with applicable legal requirements and appropriate verification procedures.",
    ],
  },
];

export function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      type="privacy"
      title="Privacy Policy"
      description="Learn how Apex Group collects, uses and handles personal information when you visit our website or communicate with our businesses."
      sections={PRIVACY_SECTIONS}
    />
  );
}

export default PrivacyPolicyPage;
