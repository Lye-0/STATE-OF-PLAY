import React, {useState} from 'react';
import BlueprintHistory, {type BlueprintHistoryProps} from './BlueprintHistory';
const initial: BlueprintHistoryProps = {
  "label": "改修計画",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "現地実測",
      "description": "既存の窓と梁の寸法を採取。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "図面B・記録"
    },
    {
      "id": "review",
      "title": "断面を検討",
      "description": "階段の踊り場からの採光を検討。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "図面B"
    },
    {
      "id": "release",
      "title": "図面を提出",
      "description": "平面図と断面図を一組にして施主へ。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "図面B・予定"
    }
  ]
};
export default function Example() {return <BlueprintHistory {...initial} />;}
