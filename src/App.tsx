import React from 'react';
import { InputExample } from './examples/InputExample';
import { DataTableExample } from './examples/DataTableExample';

export default function App() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Component Demo</h1>
      <InputExample />
      <DataTableExample />
    </div>
  );
}
