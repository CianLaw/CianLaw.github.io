var e=`3.19.1`,t=`纸片未来城`,n=`Paper Future City`,r={state:`littlecity.shell.state`,land:`littlecity.shell.land.`,migrated:`littlecity.shell.migrated`},i={island:{name:`小岛`,nameEn:`Island`,note:`有河、有沙滩、有一点点高低起伏`,noteEn:`A river, a beach and a little uneven ground`,blurb:`the classic paper island`},flat:{name:`平地`,nameEn:`Flat plot`,note:`一整块平地，适合从零规划`,noteEn:`One clean sheet of paper, for planning from scratch`,blurb:`a clean sheet of paper`}},a=[`high`,`medium`,`smooth`],o={high:{name:`高`,nameEn:`High`,note:`2× 像素 · 全墨线 · 纸面阴影`,noteEn:`2× pixels · full ink lines · paper shadows`,cap:2,shadow:1},medium:{name:`中`,nameEn:`Medium`,note:`1.5× 像素 · 半墨线 · 轻阴影（手机默认）`,noteEn:`1.5× pixels · half ink lines · light shadows (phone default)`,cap:1.5,shadow:.5},smooth:{name:`流畅`,nameEn:`Smooth`,note:`1× 像素 · 无墨线 · 无阴影 · 精简远景（老手机默认）`,noteEn:`1× pixels · no ink · no shadows · lighter scenery (old-phone default)`,cap:1,shadow:0}},s=`Little City
Copyright (c) Derek Yao
https://github.com/yaoderek/littlecity.io

MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

-- 
The lobby, land library and mobile shell are an independent modification of
the MIT-licensed original. The town-building rules in src/core, src/gen and
src/resolve are unchanged.`;function c(){let e=navigator,t=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent),n=e.hardwareConcurrency||4;return{isMobile:t,lowEnd:n<=4||e.deviceMemory!==void 0&&e.deviceMemory<=2,cores:n,memory:e.deviceMemory,dpr:Math.max(1,Math.min(3,window.devicePixelRatio||1))}}function l(e=c()){return e.isMobile?e.lowEnd?`smooth`:`medium`:`high`}function u(e){return o[e].shadow}export{n as a,s as c,r as d,t as i,o as l,c as n,e as o,u as r,i as s,l as t,a as u};