import React, {useState} from 'react';
import GemVote from './GemVote';
const initial = {
  "label": "輝き",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <GemVote {...initial} value={value} onValueChange={setValue} />;}
