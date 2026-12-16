import React from 'react';
import StitchedJourneyWizard, {type StitchedJourneyWizardProps} from './StitchedJourneyWizard';
const initial: StitchedJourneyWizardProps = {
  "label": "旅程 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "旅程",
      "description": "旅のしおりに題を付けましょう。",
      "fields": [
        {
          "name": "workspace",
          "label": "旅の題",
          "placeholder": "例：島を巡る",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "準備",
      "description": "出発までの準備を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "準備メモ",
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
 return <StitchedJourneyWizard {...initial} />;
}
