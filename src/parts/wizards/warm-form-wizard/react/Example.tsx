import React from 'react';
import WarmFormWizard, {type WarmFormWizardProps} from './WarmFormWizard';
const initial: WarmFormWizardProps = {
  "label": "予約 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "予約",
      "description": "受付でお伝えいただくお名前です。",
      "fields": [
        {
          "name": "workspace",
          "label": "予約名",
          "placeholder": "例：佐藤",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "要望",
      "description": "お店への連絡事項を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "要望メモ",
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
 return <WarmFormWizard {...initial} />;
}
