import VehiclePage, { vehicleMetadata, vehicleParams } from "@/components/VehiclePage";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => vehicleParams("bike");
export const generateMetadata = async ({ params }: Props) => vehicleMetadata("bike", (await params).slug);

export default async function Page({ params }: Props) {
  return <VehiclePage type="bike" slug={(await params).slug} />;
}
