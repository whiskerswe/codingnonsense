import { ContentPage } from "../components/ContentPage.tsx";
import { getPage } from "../domain/content/pages.ts";
import { storyConfig } from "../domain/engine/storyConfig.ts";
import { Navigate, useNavigate } from "react-router-dom";

export default function HomePage() {
	const navigate = useNavigate();
	const page = getPage("start");
	
	function startStory() {
		void navigate(`/chapter/book${storyConfig.startChapterId}`);
	}

	if (!page) {
		return <Navigate to="/not-found" replace />;
	}
	
	return (
		<ContentPage
			page={page}
			onButtonClick={startStory}
		/>
	);
}
