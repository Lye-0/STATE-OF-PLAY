import React from 'react';
import MintOrreryLoader from './MintOrreryLoader';
/** The callback is an integration point; this example never persists or sends data. */
export default function Example() { return <MintOrreryLoader onValueChange={value=>console.info(value)}/>; }
