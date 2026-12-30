import React, {useState} from 'react';
import SpectralWave from './SpectralWave';
const initial = {
  "label": "波長",
  "defaultValue": "#BEE7FC",
  "palette": [
    "#BEE7FC",
    "#F9F7EF",
    "#BFC1CF",
    "#1E2138",
    "#2758FF",
    "#84BBFF"
  ]
};
export default function Example() {const [value,setValue]=useState('#BEE7FC');return <SpectralWave {...initial} value={value} onValueChange={setValue} />;}
