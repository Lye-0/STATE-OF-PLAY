import {createArc} from '../../../../shared/workbench/arc-bloom';
import {bridge} from '../../../../shared/workbench/core';
import type {ContextOptions} from '../../../../shared/workbench/context';
export type {ContextOptions};
export function init(root:HTMLElement,options:ContextOptions={}){return bridge(createArc(root,options));}
