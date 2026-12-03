'use client';
import React from 'react';
import {WizardView,type WizardProps} from '../../../../shared/signature/wizard-view';
import '../styles.css';
export type { WizardProps as StationRouteWizardProps };
/** 濃紺と琥珀の短い信号経路に実手順を並べ、入力欄の横から現在位置を読み取るウィザード。 */
export default function StationRouteWizard(props: WizardProps) {
  return <WizardView {...props} skin="station-route-wizard" />;
}
