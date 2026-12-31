import { createSimpleToggleController, type SimpleToggleOptions } from '../../../../shared/simple-toggle';
const config = {
  "id": "vertical-sleeve-toggle",
  "name": "Vertical Sleeve Toggle",
  "initial": false,
  "stiffness": 270,
  "damping": 23,
  "tone": 631,
  "vertical": true,
  "travel": 32
};
export function init(element: HTMLElement, options: SimpleToggleOptions = {}) {
  if (!(element instanceof HTMLButtonElement)) throw new TypeError('A button is required for VerticalSleeveToggle.');
  return createSimpleToggleController(element, config, options);
}
