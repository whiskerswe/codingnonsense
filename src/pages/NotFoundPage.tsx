import { ContentPage } from "../components/ContentPage";
import { getPage } from "../domain/content/pages.ts";

export default function NotFoundPage() {
	const page = getPage("not_found");

	if (!page) {
		return <div>Page not found</div>;
	}
	
	return (
		<ContentPage page={page} />
	);
}
