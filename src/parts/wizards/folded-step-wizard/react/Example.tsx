import React from 'react';
import FoldedStepWizard, {type FoldedStepWizardProps} from './FoldedStepWizard';
const initial: FoldedStepWizardProps = {
  "label": "手紙 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "手紙",
      "description": "手紙を届けたい相手を教えてください。",
      "fields": [
        {
          "name": "workspace",
          "label": "宛名",
          "placeholder": "例：青木様",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "本文",
      "description": "伝えたいことを記入できます。",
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
 return <FoldedStepWizard {...initial} />;
}
