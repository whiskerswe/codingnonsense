import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header.tsx";
import { SimpleAnalyticsScript } from "./components/SimpleAnalyticsScript.tsx";
import { HomeContext } from "./app/HomeContext.tsx";
import { lazy, Suspense, useCallback, useMemo } from "react";
import HomePage from "./pages/HomePage.tsx";
import EndPage from "./pages/EndPage.tsx";

const AboutPage = lazy(() => import("./pages/AboutPage"));
const StoryPage = lazy(() => import("./pages/StoryPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function App() {

	const resetHome = useCallback(() => undefined, []);
	const homeContextValue = useMemo(() => ({ resetHome }), [resetHome]);

	return (
		<HomeContext.Provider value={homeContextValue}>
			<SimpleAnalyticsScript />
			<BrowserRouter>
				<Header />
				<Suspense fallback={<div></div>}>
					<Routes>
						<Route path="/" element={<HomePage />} />
						<Route
							path="/chapter/:chapterId"
							element={<StoryPage key={window.location.pathname} />}
						/>
						<Route path="/about" element={<AboutPage />} />
						<Route path="/end" element={<EndPage />} />
						<Route path="/not-found" element={<NotFoundPage />} />
						<Route path="*" element={<NotFoundPage />} />
					</Routes>
				</Suspense>
			</BrowserRouter>
		</HomeContext.Provider>
	);
}

export default App;
