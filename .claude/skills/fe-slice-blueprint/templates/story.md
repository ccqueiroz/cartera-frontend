# Story (one per state)

Each UI piece (`features/<slice>/ui/`, `shared/ui/`, `shared/components/`) has a story per
state. Examples come from the slice schema, so a story never shows data the contract
rejects. The story only documents and opens; it has no assertion.

```tsx
// features/<slice>/ui/<Name>View.stories.tsx
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { <slice>Schema } from '../domain/<slice>.schema';
import { <Name>View } from './<Name>View';

const rows = <slice>Schema.array().parse([
  { id: '7f6c1c9e-0b1a-4f6e-9a51-3f1f0f6b9c11' /* ...fields */ },
]);

const meta = {
  component: <Name>View,
} satisfies Meta<typeof <Name>View>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithRows: Story = { args: { rows } };
export const Empty: Story = { args: { rows: [] } };
```

Checklist: one export per state (empty, filled, error when it exists) · examples parsed by the
schema · the `.storybook/main.ts` glob covers the file · Caio approves the design in Storybook
before the commit.
