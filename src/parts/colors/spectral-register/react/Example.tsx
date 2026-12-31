import React, {useState} from 'react';
import SpectralRegister from './SpectralRegister';
const initial = {
  "label": "色票台帳",
  "defaultValue": "#84808B",
  "palette": [
    "#84808B",
    "#C9BFBA",
    "#D8CCC7",
    "#FCF9F1",
    "#292D3C",
    "#555461"
  ]
};
export default function Example() {const [value,setValue]=useState('#84808B');return <SpectralRegister {...initial} value={value} onValueChange={setValue} />;}
