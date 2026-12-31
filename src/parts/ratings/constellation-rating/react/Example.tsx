import React, {useState} from 'react';
import ConstellationRating from './ConstellationRating';
const initial = {
  "label": "星空の見え方",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <ConstellationRating {...initial} value={value} onValueChange={setValue} />;}
