import React from 'react';
import SoftEnrollmentWizard, {type SoftEnrollmentWizardProps} from './SoftEnrollmentWizard';
const initial: SoftEnrollmentWizardProps = {
  "label": "講座 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "講座",
      "description": "受講したい講座を教えてください。",
      "fields": [
        {
          "name": "workspace",
          "label": "講座名",
          "placeholder": "例：写真入門",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "希望",
      "description": "学びたいことを記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "希望メモ",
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
 return <SoftEnrollmentWizard {...initial} />;
}
