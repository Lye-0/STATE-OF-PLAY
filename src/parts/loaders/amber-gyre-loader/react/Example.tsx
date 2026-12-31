import React from 'react';
import AmberGyreLoader from './AmberGyreLoader';
/** The callback is an integration point; this example never persists or sends data. */
export default function Example() { return <AmberGyreLoader onValueChange={value=>console.info(value)}/>; }
