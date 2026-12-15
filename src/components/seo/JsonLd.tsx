import React from "react";
import { booksData } from "@/data/books";

export const WebsiteAndOrgJsonLd: React.FC = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["PublishingHouse", "LocalBusiness", "ProfessionalService"],
        "@id": "https://www.readpustakwithavni.com/#organization",
        name: "Read Pustak Publications",
        alternateName: [
          "Read Pustak with Avni",
          "Read Pustak",
          "रीड पुस्तक",
          "Read Pustak Lucknow",
        ],
        url: "https://www.readpustakwithavni.com",
        logo: "https://www.readpustakwithavni.com/images/logo.png",
        image: "https://www.readpustakwithavni.com/images/author/meet-the-author-avni.jpg",
        description:
          "Premier independent children's book publisher, author platform, and digital solutions provider in Gomti Nagar, Lucknow, Uttar Pradesh, India. Founded by educator Neena Chaturvedi and young author Avni Chaturvedi.",
        telephone: "+91-7068999555",
        email: "contact.readputakwithavni@gmail.com",
        priceRange: "₹1,000 - ₹89,999",
        currenciesAccepted: "INR",
        paymentAccepted: "Cash, UPI, Credit Card, Net Banking",
        address: {
          "@type": "PostalAddress",
          streetAddress: "1/114, Vastu Khand, Gomti Nagar",
          addressLocality: "Lucknow",
          addressRegion: "Uttar Pradesh",
          postalCode: "226010",
          addressCountry: "IN",
        },
        hasMap: "https://maps.app.goo.gl/XgpLQEVKXNjpvNNn8?g_st=aw",
        geo: {
          "@type": "GeoCoordinates",
          latitude: 26.862410,
          longitude: 81.020348,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "19:00",
          },
        ],
        areaServed: [
          {
            "@type": "City",
            name: "Lucknow",
          },
          {
            "@type": "State",
            name: "Uttar Pradesh",
          },
          {
            "@type": "Country",
            name: "India",
          },
        ],
        founder: [
          {
            "@type": "Person",
            name: "Avni Chaturvedi",
            jobTitle: "Author & Co-Founder",
            url: "https://www.readpustakwithavni.com/founders",
            image: "https://www.readpustakwithavni.com/images/author/meet-the-author-avni.jpg",
            sameAs: [
              "https://www.instagram.com/author_avnic?srtk=bzBwcXg1ZW51M2Nt",
              "https://www.amazon.in/stores/author/B09XYZ",
            ],
            award: [
              "'उत्तर प्रदेश की बात' Mahasangam Honoree",
              "Lucknow Book Fair 2026 Speaker",
            ],
          },
          {
            "@type": "Person",
            name: "Neena Chaturvedi",
            jobTitle: "Educator & Co-Founder",
            url: "https://www.readpustakwithavni.com/founders",
            image: "https://www.readpustakwithavni.com/images/founders/neena-portrait.jpg",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Read Pustak Publishing, Educational & Digital Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Children's Book Publishing & First-Time Author Support in India",
                description:
                  "Complete self-publishing and editorial mentorship for children, students, and first-time authors across India (Basic Publishing Plan starting at ₹1,999), including ISBN registration, cover design, and Amazon/Flipkart distribution.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "School Reading Circles & Storytelling Workshops in Lucknow",
                description:
                  "Interactive literature workshops, story circles, and author visits for schools and colleges across Uttar Pradesh.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Website Development Services in Lucknow",
                description:
                  "Custom websites, personal portfolios, educational portals, and e-commerce websites starting at ₹7,999 in Lucknow.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Mobile App Development Services in Lucknow",
                description:
                  "Native Android and iOS mobile app development for businesses, schools, and creators in Lucknow and India.",
              },
            },
          ],
        },
        sameAs: [
          "https://www.google.com/search?kgmid=%2Fg%2F11_0hhtn7k",
          "https://www.instagram.com/author_avnic?srtk=bzBwcXg1ZW51M2Nt",
          "https://youtube.com/@neenachaturvedi8736",
          "https://www.amazon.com/author/avnic.author",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-7068999555",
          contactType: "Customer Support & Book Inquiries",
          email: "contact.readputakwithavni@gmail.com",
          areaServed: ["IN", "IN-UP"],
          availableLanguage: ["English", "Hindi"],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://www.readpustakwithavni.com/#website",
        url: "https://www.readpustakwithavni.com",
        name: "Read Pustak with Avni",
        alternateName: "Read Pustak Publications Lucknow",
        publisher: {
          "@id": "https://www.readpustakwithavni.com/#organization",
        },
        inLanguage: ["en-IN", "hi-IN"],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export const BooksJsonLd: React.FC = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": booksData.map((book) => {
      const offers = [];
      if (book.amazonUrl) {
        offers.push({
          "@type": "Offer",
          url: book.amazonUrl,
          seller: { "@type": "Organization", name: "Amazon India" },
          availability: "https://schema.org/InStock",
        });
      }
      if (book.flipkartUrl) {
        offers.push({
          "@type": "Offer",
          url: book.flipkartUrl,
          seller: { "@type": "Organization", name: "Flipkart" },
          availability: "https://schema.org/InStock",
        });
      }
      return {
        "@type": "Book",
        "@id": `https://www.readpustakwithavni.com/books#${book.id}`,
        name: book.title,
        alternateName: book.subtitle,
        author: {
          "@type": "Person",
          name: book.author,
          url: "https://www.readpustakwithavni.com/founders",
        },
        publisher: {
          "@type": "Organization",
          name: "Read Pustak Publications",
          url: "https://www.readpustakwithavni.com",
        },
        datePublished: book.publishedYear,
        inLanguage: "English",
        bookFormat: "https://schema.org/Paperback",
        image: `https://www.readpustakwithavni.com${book.coverImage}`,
        description: book.summary,
        audience: {
          "@type": "Audience",
          audienceType: book.ageRange,
        },
        offers,
      };
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

interface BreadcrumbItem {
  name: string;
  url: string;
}

export const BreadcrumbJsonLd: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http")
        ? item.url
        : `https://www.readpustakwithavni.com${item.url}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export interface FAQItem {
  question: string;
  answer: string;
}

export const defaultFaqs: FAQItem[] = [
  {
    question: "What is Read Pustak with Avni?",
    answer:
      "Read Pustak with Avni (Read Pustak Publications) is an independent children's book publishing house and educational initiative founded by young author Avni Chaturvedi and educator Neena Chaturvedi in Gomti Nagar, Lucknow, India. It helps children, students, and first-time authors across India read, write, and publish books.",
  },
  {
    question: "Where is Read Pustak Publications located?",
    answer:
      "Read Pustak Publications is located at 1/114, Vastu Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010, India. You can reach the editorial desk via WhatsApp or phone at +91-7068999555 or email contact.readputakwithavni@gmail.com.",
  },
  {
    question: "How can first-time authors and children publish a book in India with Read Pustak?",
    answer:
      "First-time authors, parents, and student writers can submit their manuscript or story idea through Read Pustak's Contact page or WhatsApp (+91-7068999555). Editorial Director Neena Chaturvedi provides step-by-step mentorship from developmental editing and dual-script (English/Hindi) typesetting to cover design, ISBN registration, printing, and Amazon/Flipkart distribution.",
  },
  {
    question: "How much does it cost to publish a book with Read Pustak?",
    answer:
      "Read Pustak offers an affordable Basic Publishing Plan starting at ₹1,999 designed specifically for students, children, and first-time authors in India. Custom publishing packages are also available based on page count, illustrations, and print run.",
  },
  {
    question: "Does Read Pustak provide ISBN registration and Amazon/Flipkart distribution?",
    answer:
      "Yes. Every published book receives official ISBN allocation, professional interior layout and cover artwork, archival-quality paperback printing, and online listing on major Indian marketplaces including Amazon India and Flipkart.",
  },
  {
    question: "How can schools invite Avni for storytelling and creative writing workshops?",
    answer:
      "Schools, colleges, and NGOs across Lucknow and India can invite Avni Chaturvedi for interactive storytelling circles and creative writing workshops by calling or messaging +91-7068999555 or submitting an invitation on www.readpustakwithavni.com/contact.",
  },
  {
    question: "Where can I purchase Avni Chaturvedi's published books in India?",
    answer:
      "All five published titles — 'Emma Finds Her Solution', 'The Panch Tatva Tales', 'Ancient Answers for Modern Problems', 'Incredible Bharat', and 'My Little Squirrel' — are available on Amazon India, Flipkart, and via www.readpustakwithavni.com/books.",
  },
];

export const FAQJsonLd: React.FC<{ faqs?: FAQItem[] }> = ({ faqs = defaultFaqs }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};


