import { expect, test } from '@playwright/experimental-ct-react';
import { Ticket, type TicketProps } from './ticket';

const mockUser = {
  name: 'John Doe',
  avatarUrl: '/avatar.png',
};

const mockProps: TicketProps = {
  IsLoading: false,
  Title: 'Test Ticket',
  Category: 'Bug',
  Status: 'Open',
  Priority: 'High',
  AssignedTo: mockUser,
  CreatedBy: mockUser,
  CreatedAt: '2026-05-15',
  UpdatedAt: '2026-05-16',
  DueDate: '2026-05-20',
  Tags: ['frontend', 'react'],
  Attachments: ['image.png', 'docs.pdf'],
  Description: 'This is a test description.',
};

test('should render ticket correctly with all props', async ({ mount }) => {
  const component = await mount(<Ticket {...mockProps} />);

  await expect(component.getByTestId('ticket-title')).toHaveText('Test Ticket');
  await expect(component.getByTestId('ticket-description')).toHaveText(
    'This is a test description.',
  );

  // Test badge variants (assuming Tailwind classes)
  // High priority -> destructive
  await expect(component.getByText('High')).toHaveClass(/bg-destructive/);
  // Open status -> default
  await expect(component.getByText('Open')).toHaveClass(/bg-primary/); // Typically default badge maps to primary bg

  // Check user summaries
  await expect(component.getByText('Assigned to')).toBeVisible();
  await expect(component.getByText('John Doe')).toHaveCount(2);

  // Check detail items
  await expect(component.getByText('Bug')).toBeVisible();
  await expect(component.getByText('2026-05-15')).toBeVisible();
  await expect(component.getByText('2026-05-16')).toBeVisible();
  await expect(component.getByText('2026-05-20')).toBeVisible();

  // Check tags
  await expect(component.getByText('frontend')).toBeVisible();
  await expect(component.getByText('react')).toBeVisible();

  // Check footer and attachments
  await expect(component.getByTestId('ticket-footer')).toContainText('2 attachments');
  await expect(component.getByText('image.png')).toBeVisible();
  await expect(component.getByText('docs.pdf')).toBeVisible();
});

test('should handle empty states', async ({ mount }) => {
  const emptyProps: TicketProps = {
    ...mockProps,
    Tags: [],
    Attachments: [],
    Description: '',
  };

  const component = await mount(<Ticket {...emptyProps} />);

  await expect(component.getByTestId('ticket-description')).toHaveText('No description provided.');
  await expect(component.getByText('No tags added.')).toBeVisible();
  await expect(component.getByText('No attachments')).toBeVisible();
});

test('should show loading state', async ({ mount }) => {
  const loadingProps: TicketProps = {
    ...mockProps,
    IsLoading: true,
  };

  const component = await mount(<Ticket {...loadingProps} />);
  await expect(component.getByTestId('ticket-title')).toHaveAttribute('loading', 'true');
});
