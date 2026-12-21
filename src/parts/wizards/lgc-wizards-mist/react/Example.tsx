import React from 'react';
import LgcWizardsMist, {type LgcWizardsMistProps} from './LgcWizardsMist';
const initial: LgcWizardsMistProps = {
  "label": "予定 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "予定",
      "description": "カレンダーに表示するタイトルです。",
      "fields": [
        {
          "name": "workspace",
          "label": "予定名",
          "placeholder": "例：面談",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "詳細",
      "description": "当日の流れを記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "詳細メモ",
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
 return <LgcWizardsMist {...initial} />;
}
