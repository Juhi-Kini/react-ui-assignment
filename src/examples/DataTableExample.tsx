import React from 'react';
import { DataTable } from '../components/DataTable/DataTable';

export const DataTableExample = () => {
  const data = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' },
  ];

  const columns = [
    { key: 'name', title: 'Name', dataIndex: 'name' },
    { key: 'email', title: 'Email', dataIndex: 'email' },
  ];

  return (
    <div className="p-4">
      <DataTable data={data} columns={columns} selectable />
    </div>
  );
};
