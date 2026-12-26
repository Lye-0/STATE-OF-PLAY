'use client';
import React,{useState} from 'react';
import LiquidLensMenu from './LiquidLensMenu';
const items=[
  {
    "value": "recent",
    "label": "再生履歴",
    "description": "最後に見た映像"
  },
  {
    "value": "name",
    "label": "クリップ名",
    "description": "素材名で探す"
  },
  {
    "value": "created",
    "label": "収録日",
    "description": "最新テイクから"
  },
  {
    "value": "priority",
    "label": "採用候補",
    "description": "印のある素材から"
  }
];
export default function Example(){const [value,setValue]=useState('recent');return <LiquidLensMenu label="映像素材の並び順" name="sort" items={items} value={value} onValueChange={setValue}/>;}
