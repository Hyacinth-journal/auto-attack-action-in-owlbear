var e;function t(t){e??=new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
<defs>
  <g id="blinded" color="#ffce86"><path d="M3 3l18 18M9.8 5.4Q17 3.8 22 12l-2.8 3.5M5.3 6.9 2 12Q9 22 17.6 17.7"/><path d="M9.4 9.6a3.6 3.6 0 0 0 5 5M13 8.4q2.4.6 2.7 3"/></g>
  <g id="grappled" color="#ffb879"><path d="M4 13V6a1.8 1.8 0 0 1 3.6 0v5-7a1.8 1.8 0 0 1 3.6 0v7-8a1.8 1.8 0 0 1 3.6 0v8-5a1.8 1.8 0 0 1 3.6 0v9l-3 6H8l-5-6q-2-4 2-3l4 2h4"/></g>
  <g id="poisoned" color="#a7eb85"><path d="M8 3h8M10 3v5l-6 9q-2 4 2 4h12q4 0 2-4l-6-9V3"/><path fill="currentColor" stroke="none" d="m8 13 4 1 4-1 3 6H5z"/><circle cx="12" cy="11" r="1" fill="currentColor" stroke="none"/><path d="M4 5h2M5 4v2M18 8h2"/></g>
  <g id="charmed" color="#f998cd"><path d="M12 20C10 18 2 13 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 5-8 10-10 12Z" fill="currentColor" fill-opacity=".33"/><path d="M9 11h6M12 8v6"/></g>
  <g id="incapacitated" color="#ef966e"><circle cx="12" cy="12" r="9"/><path d="M6 6l12 12M6 18 18 6"/></g>
  <g id="prone" color="#f5bb93"><circle cx="5" cy="13" r="2.5"/><path d="m8 14 6-3 6 4M11 13l4 3M2 19h20M12 2v6m-3-3 3 3 3-3"/></g>
  <g id="deafened" color="#8bd3f0"><path d="M6 7a6.5 6.5 0 0 1 13 2M16 13l-3 4q-2 7-7 3M12 9q1-4 4-1M2 2l20 20"/></g>
  <g id="invisible" color="#81dadd"><path d="M3 19V8a9 7 0 0 1 18 0v12l-4-3-5 4-5-4-4 3Z" stroke-dasharray="4 3"/><path stroke-width="3" d="M9 9v2m6-2v2"/></g>
  <g id="restrained" color="#e6b775"><path d="m11 5 2-2a5.5 5.5 0 0 1 8 8l-3 3a5 5 0 0 1-7 0m2-4a5 5 0 0 0-7 0l-3 3a5.5 5.5 0 0 0 8 8l2-2M8 16l8-8"/></g>
  <g id="exhaustion" color="#ffac67"><path d="M5 3h14M5 21h14M7 3v4l5 5-5 5v4m10 0v-4l-5-5 5-5V3"/><path d="M8 19l4-4 4 4M8 6h8l-4 4Z" stroke-width="1" fill="currentColor"/></g>
  <g id="paralyzed" color="#ffe375"><path d="M14 2 4 14h7l-1 8 10-13h-7l1-7Z" fill="currentColor" fill-opacity=".55"/><path d="M4 4l2 2m12 12 2 2"/></g>
  <g id="stunned" color="#c7adff"><path d="M12 2l2.6 6 6.4.8-5 4.1 1.8 6.1-5.8-3.6L6.2 19 8 13 3 8.8 9.4 8z" fill="currentColor" fill-opacity=".25"/><path d="M3 15l-1 2m19-2 1 2M8 22h8"/></g>
  <g id="frightened" color="#da9bff"><path d="M5 16C-3-2 27-2 19 16l-3 1-1 4H9l-1-4Z"/><path d="m7 9 3 2m7-2-3 2M11 16l1-2 1 2" stroke-width="2.8"/></g>
  <g id="petrified" color="#ccd2d6"><path d="m7 3 9-1 5 7-2 11-12 1-5-9Z" fill="currentColor" fill-opacity=".24"/><path d="m13 3-4 7 5 2-4 8m4-8 6-3"/></g>
  <g id="unconscious" color="#92baff"><path d="M18 16A9 9 0 0 1 7 5a9 9 0 1 0 11 11Z" fill="currentColor" fill-opacity=".32"/><path d="M14 3h7l-7 8h7"/></g>
  <g id="bloodied" color="#ff8379"><path d="M12 2C10 6 4 11 5 15a7 7 0 1 0 14 0c1-4-5-9-7-13Z" fill="currentColor" fill-opacity=".57"/><path d="M9 15q0 2 2 2" stroke="#fff"/></g>
  <g id="concentrating" color="#b8afff"><path d="M12 2 3 12l9 10 9-10Z"/><circle cx="12" cy="12" r="3"/></g>
  <g id="surprised" color="#ffbd81"><path d="M12 7v6m0 4v.2M8 2h8l6 6v8l-6 6H8l-6-6V8Z"/></g>
  <g id="sap" color="#ffc594"><path d="M4 3l16 18M5 9l-2 7 5 5 5-3M11 4l8-2 2 9-3 3M10 14l-5 5"/></g>
  <g id="slow" color="#79dccc"><path d="M3 6h7M3 11h5M3 16h4M17 6a7 7 0 1 1-7 7M16 9v5l3 1"/></g>
  <g id="vex" color="#f997aa"><circle cx="12" cy="12" r="7"/><path d="M2 12h6m8 0h6M12 2v6m0 8v6M12 12v.1"/></g>
  <g id="house" color="#ffdc97"><path d="M3 3h9l10 10-9 9L3 12Z"/><circle cx="8" cy="8" r="1.5"/></g>
</defs>
</svg>
`,`image/svg+xml`);let n=e.getElementById(t)??e.getElementById(`house`),r=n.getAttribute(`color`),i=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);for(let[e,t]of Object.entries({viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linejoin":`round`,"stroke-linecap":`round`,"aria-hidden":`true`}))i.setAttribute(e,t);return i.append(...Array.from(n.children,e=>document.importNode(e,!0))),i.style.color=r,{svg:i,tone:r}}export{t};