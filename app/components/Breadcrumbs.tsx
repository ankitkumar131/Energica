"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const routeLabelMap: Record<string, string> = {
  about: "About Us",
  awarenesscampaign: "Awareness Campaigns",
  training: "Training Campaigns",
  consultation: "Consultation",
  contact: "Contact Us",
  privacy: "Privacy Policy",
  terms: "Terms and Conditions",
  disclaimer: "Disclaimer",
  success: "Success",
  "business-consultation": "Business Consultation (B2B)",
  "domestic-residential-solar": "Solar Schemes Domestic / Residential (B2C)",
  "commercial-industrial-solar": "Commercial and Industrial Solar (B2B)",
};

const toTitle = (segment: string) => {
  if (routeLabelMap[segment]) return routeLabelMap[segment];

  return segment
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
};

export default function Breadcrumbs() {
  const pathname = usePathname();

  // Don't show breadcrumbs on home page
  if (!pathname || pathname === "/" || pathname === "") return null;

  const parts = pathname.split("/").filter(Boolean);
  const crumbs = parts.map((part, index) => ({
    label: toTitle(part),
    href: `/${parts.slice(0, index + 1).join("/")}`,
    isLast: index === parts.length - 1,
  }));

  return (
    <div className="w-full bg-gradient-to-b from-gray-50/80 to-white/90 backdrop-blur-sm border-b border-gray-100/50">
      <div className="pt-28 pb-6 md:pt-32 md:pb-8">
        <div className="mx-auto max-w-7xl px-4 md:px-12">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center rounded-full border border-gray-200/80 bg-white/95 backdrop-blur px-5 py-2.5 text-xs md:text-sm text-gray-600 shadow-sm"
          >
            <Link href="/" className="font-semibold text-[#C80000] hover:text-red-900 transition-colors duration-200">
              Home
            </Link>
            {crumbs.map((crumb) => (
              <span key={crumb.href} className="inline-flex items-center">
                <span className="mx-2 text-gray-400">/</span>
                {crumb.isLast ? (
                  <span className="font-semibold text-gray-900">{crumb.label}</span>
                ) : (
                  <Link href={crumb.href} className="hover:text-gray-900 transition-colors duration-200">
                    {crumb.label}
                  </Link>
                )}
              </span>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
