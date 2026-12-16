'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderCombobox, mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "ribbon-query-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "ギフトの用途",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "贈る場面で検索",
  "items": [
    {
      "value": "aurora",
      "label": "誕生日",
      "description": "特別な一年の始まりに",
      "badge": "BIRTH",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "お礼",
      "description": "感謝の気持ちを添えて",
      "badge": "THANKS",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "結婚祝い",
      "description": "新しい門出に",
      "badge": "WEDDING",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "季節の挨拶",
      "description": "遠くのあの人へ",
      "badge": "SEASON",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "記念日",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export type RibbonQueryFinderProps = FoundationProps;
/** 候補そのものを、両端が割れて裏へ返る幅広いリボンとして展開する入力。右の紫の札を廃止し、全幅の上下4pxの織縁と、両端の14pxの割尾、後ろへ10px返る同じ帯を作る。種別文字は読む帯の面へ置き、activeでも形と文字を動かさない。 */
export default forwardRef<HTMLDivElement, RibbonQueryFinderProps>(function RibbonQueryFinder(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderCombobox} mountContent={mountCombobox}/>;
});
