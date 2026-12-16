import React from 'react';
import FolioWizard, {type FolioWizardProps} from './FolioWizard';
const initial: FolioWizardProps = {
  "label": "作品 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "作品",
      "description": "作品に題を付けましょう。",
      "fields": [
        {
          "name": "workspace",
          "label": "作品名",
          "placeholder": "例：夏の標本",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "解説",
      "description": "制作の意図を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "解説メモ",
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
 return <FolioWizard {...initial} />;
}
