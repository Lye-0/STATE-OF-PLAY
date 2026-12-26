'use client';
import React,{useState} from 'react';
import FoldingCaptionSelect from './FoldingCaptionSelect';
const items=[
  {
    "value": "draft",
    "label": "原文",
    "description": "音声と同じ言語",
    "icon": "Aa",
    "badge": ""
  },
  {
    "value": "review",
    "label": "翻訳",
    "description": "日本語",
    "icon": "訳",
    "badge": ""
  },
  {
    "value": "published",
    "label": "二か国語",
    "description": "原文と日本語",
    "icon": "二",
    "badge": ""
  }
];
export default function Example(){
 const [value,setValue]=useState(items[0].value);
 return <FoldingCaptionSelect label="字幕の表示" name="choice" items={items} value={value} onValueChange={setValue}/>;
}
