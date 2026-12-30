import React, {useState} from 'react';
import LeafletRating from './LeafletRating';
const initial = {
  "label": "香りの強さ",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <LeafletRating {...initial} value={value} onValueChange={setValue} />;}
