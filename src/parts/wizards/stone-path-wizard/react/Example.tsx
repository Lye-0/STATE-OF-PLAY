import React from 'react';
import StonePathWizard, {type StonePathWizardProps} from './StonePathWizard';
const initial: StonePathWizardProps = {
  "label": "散策 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "散策",
      "description": "散策を始める場所を決めます。",
      "fields": [
        {
          "name": "workspace",
          "label": "出発地",
          "placeholder": "例：石橋",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "目的",
      "description": "見つけたいものを記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "目的メモ",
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
 return <StonePathWizard {...initial} />;
}
