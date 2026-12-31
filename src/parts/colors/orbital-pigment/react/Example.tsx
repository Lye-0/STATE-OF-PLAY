import React, {useState} from 'react';
import OrbitalPigment from './OrbitalPigment';
const initial = {
  "label": "軌道の色",
  "defaultValue": "#9948EB",
  "palette": [
    "#9948EB",
    "#F571CB",
    "#F18B89",
    "#FFBD6B",
    "#FBF2DF",
    "#53295B"
  ]
};
export default function Example() {const [value,setValue]=useState('#9948EB');return <OrbitalPigment {...initial} value={value} onValueChange={setValue} />;}
