import React, {useState} from 'react';
import ChromaScaffold from './ChromaScaffold';
const initial = {
  "label": "製図色",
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
export default function Example() {const [value,setValue]=useState('#84BBFF');return <ChromaScaffold {...initial} value={value} onValueChange={setValue} />;}
