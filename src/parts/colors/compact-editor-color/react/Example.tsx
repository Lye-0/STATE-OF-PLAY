import React, {useState} from 'react';
import CompactEditorColor from './CompactEditorColor';
const initial = {
  "label": "ブロックの背景",
  "defaultValue": "#84BBFF",
  "palette": [
    "#84BBFF",
    "#BEE7FC",
    "#F9F7EF",
    "#BFC1CF",
    "#1E2138",
    "#2758FF"
  ]
};
export default function Example() {const [value,setValue]=useState('#84BBFF');return <CompactEditorColor {...initial} value={value} onValueChange={setValue} />;}
