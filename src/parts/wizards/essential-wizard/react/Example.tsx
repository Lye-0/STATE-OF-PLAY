import React from 'react';
import EssentialWizard, {type EssentialWizardProps} from './EssentialWizard';
const initial: EssentialWizardProps = {
  "label": "設定 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "設定",
      "description": "他のメンバーに見える名前です。",
      "fields": [
        {
          "name": "workspace",
          "label": "表示名",
          "placeholder": "例：Haru",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "紹介",
      "description": "ひとことを記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "紹介メモ",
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
 return <EssentialWizard {...initial} />;
}
