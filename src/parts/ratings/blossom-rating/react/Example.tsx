import React, {useState} from 'react';
import BlossomRating from './BlossomRating';
const initial = {
  "label": "花の開き具合",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <BlossomRating {...initial} value={value} onValueChange={setValue} />;}
