'use client';
import React,{useState} from 'react';
import SplitTicketSelect from './SplitTicketSelect';
const items=[
  {
    "value": "draft",
    "label": "午前の部",
    "description": "開場09時30分",
    "icon": "10",
    "badge": ""
  },
  {
    "value": "review",
    "label": "午後の部",
    "description": "開場13時30分",
    "icon": "14",
    "badge": ""
  },
  {
    "value": "published",
    "label": "夜の部",
    "description": "開場17時30分",
    "icon": "18",
    "badge": ""
  }
];
export default function Example(){
 const [value,setValue]=useState(items[0].value);
 return <SplitTicketSelect label="入場チケット" name="choice" items={items} value={value} onValueChange={setValue}/>;
}
