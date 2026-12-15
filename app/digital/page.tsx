import type { Metadata } from "next";
import { ServiceIndex } from "../_components/ServiceIndex";

export const metadata: Metadata = { title: "Digital change and delivery", description: "Senior digital strategy, service design, delivery, data, technology and supplier support for public services.", alternates: { canonical: "/digital" } };

export default function DigitalPage() {
  return <ServiceIndex casePath="/digital/" title="Digital change and digital delivery" introduction="We help public services decide what staff and residents need from a digital service, choose systems and suppliers, and run the change. Our work includes courts and tribunals, social housing, and adult social care." items={["Digital strategy and operating models tied to service outcomes", "User research, inclusive service design and end-to-end journey redesign", "Product, programme and portfolio leadership", "Data, architecture, integration and technology choices", "Supplier selection, procurement and assurance", "Automation and self-service designed around real need and accessibility", "Practical skills transfer to in-house teams"]} />;
}
