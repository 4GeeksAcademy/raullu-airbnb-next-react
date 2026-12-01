import { Suspense } from "react";
import RoomDetailContent from "@/components/room/RoomDetailContent";
import LoadingIndicator from "@/components/shared/LoadingIndicator";

const RoomDetailPage = () => (
	<Suspense fallback={<LoadingIndicator label="Cargando alojamiento..." />}>
		<RoomDetailContent />
	</Suspense>
);

export default RoomDetailPage;