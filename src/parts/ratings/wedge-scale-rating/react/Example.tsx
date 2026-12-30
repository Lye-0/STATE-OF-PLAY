import React, {useState} from 'react';
import WedgeScaleRating from './WedgeScaleRating';
const initial = {
  "label": "強度",
  "defaultValue": 3,
  "max": 5,
  "scrub": true,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <WedgeScaleRating {...initial} value={value} onValueChange={setValue} />;}
