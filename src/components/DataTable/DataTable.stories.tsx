import type { Meta, StoryObj } from '@storybook/react';
import { DataTable } from './DataTable';

interface User {
  id: number;
  name: string;
  email: string;
}

const meta: Meta<typeof DataTable<User>> = {
  title: 'Components/DataTable',
  component: DataTable<User>,
};

export default meta;
type Story = StoryObj<typeof DataTable<User>>;

const data: User[] = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' },
];

const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email' },
];

export const Default: Story = {
  args: {
    data,
    columns,
    selectable: true,
  },
};
