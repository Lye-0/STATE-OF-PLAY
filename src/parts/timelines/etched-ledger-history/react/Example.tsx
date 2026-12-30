import React, {useState} from 'react';
import EtchedLedgerHistory, {type EtchedLedgerHistoryProps} from './EtchedLedgerHistory';
const initial: EtchedLedgerHistoryProps = {
  "label": "修理台帳",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "お預かり",
      "description": "時計の外装と動作を写真で記録。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "工房A・記録"
    },
    {
      "id": "review",
      "title": "部品交換",
      "description": "摩耗した歯車を同じ規格の新品に交換。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "工房A"
    },
    {
      "id": "release",
      "title": "動作検査",
      "description": "針の進みを一日かけて測定します。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "工房A・予定"
    }
  ]
};
export default function Example() {return <EtchedLedgerHistory {...initial} />;}
