import React from 'react';
import IndexFlapWizard, {type IndexFlapWizardProps} from './IndexFlapWizard';
const initial: IndexFlapWizardProps = {
  "label": "索引 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "索引",
      "description": "索引に載せる言葉を一つ選びます。",
      "fields": [
        {
          "name": "workspace",
          "label": "見出し",
          "placeholder": "例：ガラス",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "関連",
      "description": "関連する用語を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "関連メモ",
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
 return <IndexFlapWizard {...initial} />;
}
