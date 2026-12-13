export type LibraryKind = 'component' | 'background' | 'svg' | 'email' | 'template';

export type Category = {
  id: string;
  label: string;
  kinds: LibraryKind[];
  description: string;
};

/** Live categories. A category with no published items stays hidden. */
export const categories: Category[] = [
  { id: 'actions', label: 'Actions', kinds: ['component'], description: 'Buttons and other controls that start something.' },
  { id: 'controls', label: 'Controls', kinds: ['component'], description: 'Switches, sliders, and other ongoing controls.' },
  { id: 'forms', label: 'Forms', kinds: ['component'], description: 'Fields and the pieces around them.' },
  { id: 'status', label: 'Status', kinds: ['component'], description: 'Badges, progress, and other state.' },
  { id: 'blocks', label: 'Blocks', kinds: ['component'], description: 'Larger sections such as heroes and footers.' },
  { id: 'text', label: 'Text', kinds: ['component'], description: 'Animated text treatments.' },
  { id: 'cursors', label: 'Cursors', kinds: ['component'], description: 'Pointer effects and cursor treatments.' },
  { id: 'cards', label: 'Cards & Tickets', kinds: ['component'], description: 'Cards, tickets, and similar objects.' },
  { id: 'emails', label: 'Emails', kinds: ['email'], description: 'Email layouts.' },
  { id: 'templates', label: 'Templates', kinds: ['template'], description: 'Full-page website templates.' },
  { id: 'backgrounds', label: 'Backgrounds', kinds: ['background'], description: 'Animated backgrounds behind a headline.' },
];

export const categoryOrder = categories.map((category) => category.label);

export function categoryByLabel(label: string) {
  return categories.find((category) => category.label === label || category.id === label);
}
