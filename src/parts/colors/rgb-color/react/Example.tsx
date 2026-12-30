import React, {useState} from 'react';
import RgbColor from './RgbColor';
const initial = {
  "label": "RGB",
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
export default function Example() {const [value,setValue]=useState('#BEE7FC');return <RgbColor {...initial} value={value} onValueChange={setValue} />;}
