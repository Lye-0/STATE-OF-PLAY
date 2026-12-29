'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderBreadcrumbs, mountBreadcrumbs} from '../../../../shared/foundation/navigation';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "ledger-margin-trail",
  "kind": "breadcrumbs",
  "variant": "essential",
  "label": "資産台帳",
  "description": "",
  "defaultValue": null,
  "items": [
    {
      "value": "home",
      "label": "台帳",
      "href": "#home"
    },
    {
      "value": "library",
      "label": "備品",
      "href": "#library"
    },
    {
      "value": "objects",
      "label": "関東",
      "href": "#objects"
    },
    {
      "value": "materials",
      "label": "新宿",
      "href": "#materials"
    },
    {
      "value": "paper",
      "label": "Studio 04"
    }
  ]
};
export type LedgerMarginTrailProps = FoundationProps;
/** 余白に細い縦罫を通し、登録名を別行で読む。 */
export default forwardRef<HTMLDivElement, LedgerMarginTrailProps>(function LedgerMarginTrail(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderBreadcrumbs} mountContent={mountBreadcrumbs}/>;
});
