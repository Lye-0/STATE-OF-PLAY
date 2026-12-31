import React, {useState} from 'react';
import ShelvedHistory, {type ShelvedHistoryProps} from './ShelvedHistory';
const initial: ShelvedHistoryProps = {
  "label": "図書の移動",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "返却受付",
      "description": "返却ポストの本を回収しました。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "棚B4・記録"
    },
    {
      "id": "review",
      "title": "書架に配架",
      "description": "新刊コーナーから一般書架へ移動中。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "棚B4"
    },
    {
      "id": "release",
      "title": "貸出再開",
      "description": "予約順に受取案内をお送りします。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "棚B4・予定"
    }
  ]
};
export default function Example() {return <ShelvedHistory {...initial} />;}
