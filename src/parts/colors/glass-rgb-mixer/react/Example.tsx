import React, {useState} from 'react';
import GlassRgbMixer from './GlassRgbMixer';
const initial = {
  "label": "ガラスの透過色",
  "defaultValue": "#64A3FF",
  "palette": [
    "#64A3FF",
    "#AF82F2",
    "#FF628B",
    "#242830",
    "#C6FE47",
    "#7CEBC5"
  ]
};
export default function Example() {const [value,setValue]=useState('#64A3FF');return <GlassRgbMixer {...initial} value={value} onValueChange={setValue} />;}
