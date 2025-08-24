import React, { useState } from 'react';
import { InputField } from '../components/InputField/InputField';

export const InputExample = () => {
  const [value, setValue] = useState('');
  return (
    <div className="p-4 max-w-md mx-auto">
      <InputField
        label="Username"
        placeholder="Enter your username"
        value={value}
        onChange={e => setValue(e.target.value)}
        helperText="This is helper text"
      />
    </div>
  );
};
