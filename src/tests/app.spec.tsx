import { expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom'
import Form from "../modules/dashboard/components/Form.tsx";

test('submits the form', async () => {
    const user = userEvent.setup();
    const mockOnSubmit = vi.fn();

    render(<Form onSubmit={mockOnSubmit} rate={2}/>);

    const usdInput = screen.getByTestId('USD');
    const btcInput = screen.getByTestId('BTC');
    const buyButton = screen.getByTestId('buy');
    const sellButton = screen.getByTestId('sell');


    // Simulate user interaction
    await user.type(usdInput, '100');
    await user.click(buyButton);

    // Assertion: Check if the mock function was called with correct data
    expect(mockOnSubmit).toHaveBeenCalledWith('buy', {
        btc: 50,
        usd: 100,
    });

    // Simulate user interaction
    await user.clear(btcInput);
    await user.type(btcInput, '0.5');
    await user.click(sellButton);

    expect(mockOnSubmit).toHaveBeenCalledWith('sell', {
        btc: 0.5,
        usd: 1,
    });
});
