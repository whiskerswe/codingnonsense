import { ContentPage } from "../components/ContentPage";
import { getPage } from "../domain/content/pages.ts";
import { Navigate, useNavigate } from "react-router-dom";

export default function EndPage() {
	const navigate = useNavigate();
	const page = getPage("end");
	
	function toHomePage() {
		void navigate(`/`);
	}

	if (!page) {
		return <Navigate to="/not-found" replace />;
	}
	
	return (
		<ContentPage
			page={page}
			onButtonClick={toHomePage}
		/>
	);
}
