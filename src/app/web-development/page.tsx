import React from "react";
import { Metadata } from "next";
import { WebDevelopmentSection } from "@/components/digital/WebDevelopmentSection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Website & App Development Services in Lucknow | Read Pustak",
  description:
    "Affordable, responsive website design and mobile app development services in Gomti Nagar, Lucknow & India by Read Pustak. Starter websites from ₹2,999, corporate sites, e-commerce & Android/iOS apps.",
  alternates: {
    canonical: "https://www.readpustakwithavni.com/web-development",
  },
  openGraph: {
    title: "Website & App Development Services | Read Pustak Lucknow",
    description:
      "Building digital dreams into reality — custom websites, educational portals, e-commerce platforms, and mobile apps in Lucknow & India.",
    url: "https://www.readpustakwithavni.com/web-development",
    images: [
      {
        url: "/images/services/starter-website-2999.jpg",
        width: 1200,
        height: 630,
        alt: "Read Pustak Website and App Development Services Lucknow",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website & App Development Services | Read Pustak",
    description:
      "Professional, mobile-friendly website and app development services in Lucknow & India.",
    images: ["/images/services/starter-website-2999.jpg"],
  },
};

export default function WebDevelopmentPage() {
  return (
    <div className="flex flex-col gap-16 lg:gap-24 py-6 sm:py-10">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Web & App Development", url: "/web-development" },
        ]}
      />
      <WebDevelopmentSection />
    </div>
  );
}
