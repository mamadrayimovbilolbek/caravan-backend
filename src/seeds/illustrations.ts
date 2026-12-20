// Original SVG artwork for Caravan. Coordinates use a 600 x 600 canvas.
export function illustrate(name: string, color: string) {
    const paint: Record<string,string> = {BLACK:'#34373e', WHITE:'#faf9f6', SILVER:'#cdd2d6', GREEN:'#586c65', OTHER:'#52565d', BLUE:'#91b9df'};
    const tint = name.startsWith('Tune') ? '#294b79' : name.includes('A55') ? '#c9e4ef' : paint[color];
    const body = 'url(#metal)', dark = '#151924', glass = 'url(#glass)';
    const box = (x:number,y:number,w:number,h:number,r:number,f=body) =>
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="#101625" stroke-opacity=".22" stroke-width="2"/>`;
    const dot = (x:number,y:number,r:number,f=body) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#151928" stroke-opacity=".25" stroke-width="2"/>`;
    const lens = (x:number,y:number,r=24) => dot(x,y,r+4)+dot(x,y,r,dark)+dot(x,y,r*.6,glass)+dot(x-4,y-5,3,'#adc6fa');
    const turn = (a:number,s:string) => `<g transform="rotate(${a} 300 300)">${s}</g>`;
    const has = (part:string) => name.includes(part);
    let art = '';
    if (has('Watch')) {
        const square = has('Apple'), ultra = has('Ultra');
        art = box(217,46,166,508,56)+box(422,240,28,54,12,ultra?'#ff7722':body);
        art += square ? box(160,141,280,318,ultra?52:79)+box(171,152,258,296,ultra?46:70,dark)
                      : dot(300,300,148)+dot(300,300,has('S3')?125:139,dark);
        for(let i=0;i<60;i++) art+=turn(i*6,box(298,183,4,i%5?5:13,2,i%5?'#516070':'#fff'));
        art+=turn(-55,box(294,223,12,80,6,'white'))+turn(60,box(296,200,8,104,4,'#a4eadd'))+turn(162,box(298,190,4,131,2,'#ff7440'))+dot(300,300,7,'white');
    } else if(has('Buds') || has('Pods Pro')) {
        const bud=box(169,236,has('Buds')?43:50,194,19)+box(139,157,128,122,58)+box(233,193,44,67,21)+box(157,196,22,48,11,dark)+box(180,397,20,6,3,dark);
        art=turn(14,bud)+'<g transform="translate(600 0) scale(-1 1)">'+turn(14,bud)+'</g>';
    } else if(has('Max USB') || has('WH-') || has('Tune')) {
        const max=has('Max'), r=max?49:70;
        art='<path d="M115 370 V260 A185 185 0 0 1 485 260 V370" fill="none" stroke="'+tint+'" stroke-width="'+(max?32:43)+'"/>';
        if(max) art+='<path d="M158 140 Q300 14 442 140 Q300 89 158 140" fill="'+tint+'"/>';
        const cup=box(135,293,88,191,40,has('WH-')?dark:body)+box(81,278,113,207,r);
        art+=turn(-13,cup)+'<g transform="translate(600 0) scale(-1 1)">'+turn(-13,cup)+'</g>';
    } else if(has('MagSafe')) art=box(290,340,20,260,8)+dot(300,256,172)+dot(300,256,159,'#fafafa');
    else if(has('Adapter')) art=box(229,89,27,146,4,'#abb2bd')+box(344,89,27,146,4,'#abb2bd')+box(158,205,284,270,43)+box(158,344,284,132,41)+box(257,398,86,26,13,dark)+box(270,408,60,6,3);
    else if(has('Pencil')) art=turn(42,box(278,36,44,467,22)+'<path d="M282 493 L300 562 L318 493Z" fill="#fff" stroke="#ccd1da"/>');
    else if(has('PowerCore')) art=turn(24,box(165,91,270,418,34)+[0,1,2,3].map(i=>dot(207+i*20,138,5,'#78baff')).join(''));
    else if(has('Pebble')) art=turn(24,box(175,87,250,426,124)+box(280,163,40,81,19,dark)+box(286,167,28,70,14));
    else if(has('Pad') || has('Tab')) {
        art=box(117,64,366,472,26);
        if(has('M4')||has('Pad 6')) art+=box(130,77,88,87,21,has('M4')?body:dark)+lens(161,108,19)+dot(186,141,10,dark);
        else art+=lens(153,100,has('Tab')?18:15);
        if(has('Tab')) art+=box(144,139,18,234,9,'#424651');
    } else {
        const pro=has('iPhone 16 Pro'), pixel=has('Pixel'), ultra=has('Ultra');
        art=box(184,60,232,480,ultra?9:37);
        if(pixel) art+=box(193,103,214,72,36)+box(201,111,has('Pro')?148:104,56,28,dark)+lens(230,139,16)+lens(275,139,16)+(has('Pro')?lens(320,139,16):'')+dot(376,139,10,'white');
        else if(has('iPhone')) {
            art+=box(197,74,pro?123:has('15')?104:58,112,28)+lens(226,103)+lens(has('15')?271:226,157);
            if(pro) art+=lens(279,130)+dot(306,166,10,dark);
            art+=dot(pro?306:275,94,8,'white');
        } else if(has('Redmi')) art+=box(193,73,135,129,18)+lens(229,107)+lens(229,168)+lens(291,108,13)+dot(291,166,11,'white');
        else art+=[103,159,215].map(y=>lens(222,y,ultra?22:18)).join('')+dot(271,159,8,'white')+(ultra?lens(271,103,12)+lens(271,215,12):'');
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><title>${name} — illustration</title>
    <defs><linearGradient id="metal" x2="1" y2=".55"><stop stop-color="#adb6c1"/><stop offset=".05" stop-color="${tint}"/><stop offset=".93" stop-color="${tint}"/><stop offset="1" stop-color="#89919c"/></linearGradient>
    <radialGradient id="glass"><stop stop-color="#020518"/><stop offset=".75" stop-color="#30426a"/><stop offset="1" stop-color="#080918"/></radialGradient></defs>
    <rect width="600" height="600" fill="#edf1f6"/>${art}</svg>`;
}
