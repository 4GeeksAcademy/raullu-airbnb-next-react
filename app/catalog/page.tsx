import { Suspense } from "react";
import CatalogContent from "@/components/catalog/CatalogContent";
import LoadingIndicator from "@/components/shared/LoadingIndicator";

const CatalogPage = () => (
	<Suspense fallback={<LoadingIndicator />}>
		<CatalogContent />
	</Suspense>
);

export default CatalogPage;