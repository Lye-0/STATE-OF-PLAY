import React, {useState} from 'react';
import ChromaticOrbit from './ChromaticOrbit';
const initial = {
  "label": "色相環",
  "defaultValue": "#A5BCE0",
  "palette": [
    "#A5BCE0",
    "#84BBFF",
    "#BEE7FC",
    "#F9F7EF",
    "#BFC1CF",
    "#1E2138"
  ]
};
export default function Example() {const [value,setValue]=useState('#A5BCE0');return <ChromaticOrbit {...initial} value={value} onValueChange={setValue} />;}
