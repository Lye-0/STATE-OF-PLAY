import React, {useState} from 'react';
import PorcelainRating from './PorcelainRating';
const initial = {
  "label": "仕上がり",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <PorcelainRating {...initial} value={value} onValueChange={setValue} />;}
