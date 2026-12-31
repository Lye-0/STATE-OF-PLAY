import React, {useState} from 'react';
import SurveyColorConsole from './SurveyColorConsole';
const initial = {
  "label": "校正値",
  "defaultValue": "#2758FF",
  "palette": [
    "#2758FF",
    "#84BBFF",
    "#BEE7FC",
    "#F9F7EF",
    "#BFC1CF",
    "#1E2138"
  ]
};
export default function Example() {const [value,setValue]=useState('#2758FF');return <SurveyColorConsole {...initial} value={value} onValueChange={setValue} />;}
