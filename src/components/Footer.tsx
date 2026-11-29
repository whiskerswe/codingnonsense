import { getBuildTime } from '../app/buildInfo.ts';
import type { MouseEventHandler } from 'react';
import { SimpleAnalyticsBadge } from './SimpleAnalyticsBadge.tsx';

export function Footer(props: {
	onClick: () => void;
	open: boolean;
	onClick1: () => void;
	onClick2: MouseEventHandler<HTMLDivElement>;
}) {
	return (
		<>
			<footer className="m-3 flex flex-col items-center gap-2 text-sm mt-auto">
				<div className="flex gap-4 justify-center">
					<span>{getBuildTime()}</span>
					<button
						className="underline cursor-pointer"
						onClick={props.onClick}
					>
						Privacy
					</button>
				</div>

				<SimpleAnalyticsBadge />
			</footer>

			{props.open && (
				<div
					className="fixed inset-0 bg-black/40 flex items-center justify-center"
					onClick={props.onClick1}
				>
					<div
						className="bg-white p-5 max-w-sm border border-gray-300"
						onClick={props.onClick2}
					>
						<p className="text-sm">
							This site uses{' '}
							<a
								href="https://www.simpleanalytics.com/"
								target="_blank"
								rel="noopener noreferrer"
							>
								Simple Analytics
							</a>{' '}
							for anonymous, privacy-friendly traffic statistics.
							No cookies are used, and no personal profiles are
							created. We use aggregated visit information such as
							page views, referrers, and approximate location
							signals.
						</p>
					</div>
				</div>
			)}
		</>
	);
}
