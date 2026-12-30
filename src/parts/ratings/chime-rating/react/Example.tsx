import React, {useState} from 'react';
import ChimeRating from './ChimeRating';
const initial = {
  "label": "音の余韻",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <ChimeRating {...initial} value={value} onValueChange={setValue} />;}
