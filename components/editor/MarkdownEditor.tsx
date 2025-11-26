'use client';

import { useState } from 'react';
import MDEditor from '@uiw/react-md-editor';

const MarkdownEditor = () => {
  const [value, setValue] = useState<string | undefined>("**Hello world!!!**");

  return (
    <div data-color-mode="light">
      <MDEditor
        value={value}
        onChange={setValue}
        height={600}
      />
    </div>
  );
};

export default MarkdownEditor;