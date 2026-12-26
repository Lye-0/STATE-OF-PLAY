'use client';
import React from 'react';
import CurvedHeaderAccordion from './CurvedHeaderAccordion';
const items=[
{value:"section-1",title:"ろくろ体験",subtitle:"陶芸教室",badge:"",content:<><p>土を手のひらで包み、ゆっくりと器の口を広げます。</p></>},
{value:"section-2",title:"絵付け",subtitle:"陶芸教室",badge:"",content:<><p>素焼きの器に呉須で好きな模様を描きます。</p></>},
{value:"section-3",title:"窯出し",subtitle:"陶芸教室",badge:"",content:<><p>焼き上がりの色や、釉薬の流れを観察します。</p></>}
];
export default function Example(){return <CurvedHeaderAccordion items={items} defaultExpanded={['section-1']}/>;}
