import React, {useState} from 'react';
import NativeColorField from './NativeColorField';
const initial = {
  "label": "塗り色",
  "defaultValue": "#FF5227",
  "palette": [
    "#FF5227",
    "#FFBD3C",
    "#FFE8AC",
    "#8EAB6C",
    "#327A66",
    "#112722"
  ]
};
export default function Example() {const [value,setValue]=useState('#FF5227');return <NativeColorField {...initial} value={value} onValueChange={setValue} />;}
