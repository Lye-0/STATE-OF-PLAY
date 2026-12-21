import React from 'react';
import ProgressWizard, {type ProgressWizardProps} from './ProgressWizard';
const initial: ProgressWizardProps = {
  "label": "企画 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "企画",
      "description": "今回の企画を短い言葉で表します。",
      "fields": [
        {
          "name": "workspace",
          "label": "企画名",
          "placeholder": "例：新作発表",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "目標",
      "description": "達成したいことを記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "目標メモ",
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
 return <ProgressWizard {...initial} />;
}
