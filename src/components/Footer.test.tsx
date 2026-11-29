import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Footer } from './Footer.tsx';

describe('Footer', () => {
	it('closes the privacy dialog from the backdrop without closing from dialog content', async () => {
		const user = userEvent.setup();
		const openDialog = vi.fn();
		const closeDialog = vi.fn();

		const { rerender } = render(
			<Footer onClick={openDialog} open={false} onClick1={closeDialog} />
		);

		await user.click(screen.getByRole('button', { name: 'Privacy' }));
		expect(openDialog).toHaveBeenCalledTimes(1);

		rerender(<Footer onClick={openDialog} open={true} onClick1={closeDialog} />);

		await user.click(screen.getByRole('dialog', { name: 'Privacy information' }));
		expect(closeDialog).not.toHaveBeenCalled();

		await user.click(
			screen.getByRole('button', { name: 'Close privacy dialog' })
		);
		expect(closeDialog).toHaveBeenCalledTimes(1);
	});
});
