'use client';
import React,{useState} from 'react';
import IrisMenu from './IrisMenu';
const items=[
  {
    "value": "recent",
    "label": "編集日時",
    "description": "現像を続ける"
  },
  {
    "value": "name",
    "label": "ファイル名",
    "description": "番号順に確認"
  },
  {
    "value": "created",
    "label": "撮影日時",
    "description": "新しいカットから"
  },
  {
    "value": "priority",
    "label": "星の数",
    "description": "厳選した写真から"
  }
];
export default function Example(){const [value,setValue]=useState('recent');return <IrisMenu label="撮影リストの並び順" name="sort" items={items} value={value} onValueChange={setValue}/>;}
