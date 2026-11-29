import { ContentPage } from '../components/ContentPage';
import { getPage } from '../domain/content/pages.ts';
import { Navigate } from 'react-router-dom';

export default function AboutPage() {
	const page = getPage('about');

	if (!page) {
		return <Navigate to="/not-found" replace />;
	}

	return <ContentPage page={page} />;
}
