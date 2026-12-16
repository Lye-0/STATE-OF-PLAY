import React from 'react';
import EditorialChapters, {type EditorialChaptersProps} from './EditorialChapters';
const initial: EditorialChaptersProps = {
  "label": "連載 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "連載",
      "description": "各回を束ねるタイトルを決めます。",
      "fields": [
        {
          "name": "workspace",
          "label": "連載名",
          "placeholder": "例：都市の余白",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "概要",
      "description": "連載のテーマを記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "概要メモ",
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
 return <EditorialChapters {...initial} />;
}
