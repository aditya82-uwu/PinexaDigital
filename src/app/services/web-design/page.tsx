import { getService } from "@/lib/services-data";
import ServicePageTemplate, { serviceMetadata } from "@/components/ui/ServicePageTemplate";

const service = getService("web-design")!;

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServicePageTemplate service={service} />;
}
