import React, {useState} from 'react';
import KeycapRating from './KeycapRating';
const initial = {
  "label": "押し心地",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <KeycapRating {...initial} value={value} onValueChange={setValue} />;}
