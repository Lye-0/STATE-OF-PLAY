import React from 'react';
import BookendStageWizard, {type BookendStageWizardProps} from './BookendStageWizard';
const initial: BookendStageWizardProps = {
  "label": "書籍 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "書籍",
      "description": "背表紙に入れる題名を決めます。",
      "fields": [
        {
          "name": "workspace",
          "label": "書名",
          "placeholder": "例：風の記録",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "紹介",
      "description": "帯に載せる一文を記入できます。",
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
 return <BookendStageWizard {...initial} />;
}
