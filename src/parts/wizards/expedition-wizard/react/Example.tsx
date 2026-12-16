import React from 'react';
import ExpeditionWizard, {type ExpeditionWizardProps} from './ExpeditionWizard';
const initial: ExpeditionWizardProps = {
  "label": "行先 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "行先",
      "description": "今回の旅で目指す場所を決めます。",
      "fields": [
        {
          "name": "workspace",
          "label": "目的地",
          "placeholder": "例：八ヶ岳",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "装備",
      "description": "持っていくものを記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "装備メモ",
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
 return <ExpeditionWizard {...initial} />;
}
