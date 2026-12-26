'use client';
import React,{useState} from 'react';
import RailcarSelect from './RailcarSelect';
const items=[
  {
    "value": "draft",
    "label": "上野",
    "description": "08時12分",
    "icon": "A1",
    "badge": ""
  },
  {
    "value": "review",
    "label": "大宮",
    "description": "08時36分",
    "icon": "A2",
    "badge": ""
  },
  {
    "value": "published",
    "label": "高崎",
    "description": "09時05分",
    "icon": "A3",
    "badge": ""
  }
];
export default function Example(){
 const [value,setValue]=useState(items[0].value);
 return <RailcarSelect label="乗車駅" name="choice" items={items} value={value} onValueChange={setValue}/>;
}
