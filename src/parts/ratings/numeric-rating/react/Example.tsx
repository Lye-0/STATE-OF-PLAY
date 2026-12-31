import React, {useState} from 'react';
import NumericRating from './NumericRating';
const initial = {
  "label": "難易度",
  "defaultValue": 3,
  "max": 5,
  "scrub": true,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <NumericRating {...initial} value={value} onValueChange={setValue} />;}
