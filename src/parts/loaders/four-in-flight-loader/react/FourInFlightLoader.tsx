'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderLoader, mountLoader} from '../juggle';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "four-in-flight-loader",
  "kind": "loaders",
  "variant": "four-in-flight",
  "label": "",
  "description": "",
  "defaultValue": null,
  "content": "読み込み中…"
};
export type FourInFlightLoaderProps = FoundationProps;
/** Four in Flight Loader: Aタイプ。頭も交代する四球のお手玉。 */
export default forwardRef<HTMLDivElement, FourInFlightLoaderProps>(function FourInFlightLoader(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderLoader} mountContent={mountLoader}/>;
});
