import React, {useState} from 'react';
import CoinValueRating from './CoinValueRating';
const initial = {
  "label": "コストに見合うか",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <CoinValueRating {...initial} value={value} onValueChange={setValue} />;}
