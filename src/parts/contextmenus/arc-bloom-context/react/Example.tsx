import React from 'react';
import ArcBloomContext from './ArcBloomContext';
export default function Example(){
 return <ArcBloomContext onAction={item=>{console.log('操作要求',item.id);}}/>;
}
