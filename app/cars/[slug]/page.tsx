import VehiclePage, { vehicleMetadata, vehicleParams } from "@/components/VehiclePage";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => vehicleParams("car");
export const generateMetadata = async ({ params }: Props) => vehicleMetadata("car", (await params).slug);

export default async function Page({ params }: Props) {
  return <VehiclePage type="car" slug={(await params).slug} />;
}
