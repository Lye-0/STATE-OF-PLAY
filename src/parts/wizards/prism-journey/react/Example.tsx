import React from 'react';
import PrismJourney, {type PrismJourneyProps} from './PrismJourney';
const initial: PrismJourneyProps = {
  "label": "配色 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "配色",
      "description": "色の組み合わせに名前を付けます。",
      "fields": [
        {
          "name": "workspace",
          "label": "テーマ名",
          "placeholder": "例：薄明",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "色彩",
      "description": "基調にする色を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "色彩メモ",
          "placeholder": "任意",
          "type": "textarea"
        }
      ]
    },
    {
      "id": "review",
      "title": "確認",
      "description": "項目名から修正できます。保存・送信はしません。",
      "review": true
    }
  ]
};
export default function Example() {
 return <PrismJourney {...initial} />;
}
