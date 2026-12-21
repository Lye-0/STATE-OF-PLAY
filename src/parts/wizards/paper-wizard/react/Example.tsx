import React from 'react';
import PaperWizard, {type PaperWizardProps} from './PaperWizard';
const initial: PaperWizardProps = {
  "label": "記録 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "記録",
      "description": "今日の出来事に題を付けましょう。",
      "fields": [
        {
          "name": "workspace",
          "label": "見出し",
          "placeholder": "例：朝の散歩",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "本文",
      "description": "今日の気づきを記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "本文メモ",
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
 return <PaperWizard {...initial} />;
}
