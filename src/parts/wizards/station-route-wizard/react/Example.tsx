import React from 'react';
import StationRouteWizard, {type StationRouteWizardProps} from './StationRouteWizard';
const initial: StationRouteWizardProps = {
  "label": "乗車 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "乗車",
      "description": "旅を始める駅を指定します。",
      "fields": [
        {
          "name": "workspace",
          "label": "出発駅",
          "placeholder": "例：上野",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "行程",
      "description": "乗り換えと目的地を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "行程メモ",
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
 return <StationRouteWizard {...initial} />;
}
