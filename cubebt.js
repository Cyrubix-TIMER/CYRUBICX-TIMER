var wn=Object.defineProperty;var Tr=t=>{throw TypeError(t)};var vn=(t,e,r)=>e in t?wn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r;var L=(t,e,r)=>vn(t,typeof e!="symbol"?e+"":e,r),x0=(t,e,r)=>e.has(t)||Tr("Cannot "+r);var w=(t,e,r)=>(x0(t,e,"read from private field"),r?r.call(t):e.get(t)),re=(t,e,r)=>e.has(t)?Tr("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,r),X=(t,e,r,i)=>(x0(t,e,"write to private field"),i?i.call(t,r):e.set(t,r),r),ve=(t,e,r)=>(x0(t,e,"access private method"),r);var L0=(t,e,r,i)=>({set _(o){X(t,e,o,r)},get _(){return w(t,e,i)}});var Dn=Object.create,Cn=Object.getPrototypeOf,B0=Object.defineProperty,bn=Object.getOwnPropertyNames,kn=Object.prototype.hasOwnProperty;function Nn(t){return this[t]}var Ir,Ur,Oi=(t,e,r)=>{var i=t!=null&&typeof t=="object";if(i){var o=e?Ir??(Ir=new WeakMap):Ur??(Ur=new WeakMap),n=o.get(t);if(n)return n}r=t!=null?Dn(Cn(t)):{};let s=e||!t||!t.__esModule?B0(r,"default",{value:t,enumerable:!0}):r;for(let l of bn(t))kn.call(s,l)||B0(s,l,{get:Nn.bind(t,l),enumerable:!0});return i&&o.set(t,s),s},xn=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports),Ln=t=>t;function An(t,e){this[t]=Ln.bind(null,e)}var it=(t,e)=>{for(var r in e)B0(t,r,{get:e[r],enumerable:!0,configurable:!0,set:An.bind(e,r)})},_t=(t,e)=>()=>(t&&(e=t(t=0)),e);function On(t,e=!0){if(!e)return t;switch(t){case 1:return-1;case-1:return 1}}function _n(t,e){return e===-1?Array.from(t).reverse():t}function zn(t){return Array.from(t).reverse()}function Gt(t,e){return t?parseInt(t):e}function _i(t){return new Rr().parseAlg(t)}function Mn(t){return new Rr().parseMove(t)}function Gn(t){return new Rr().parseQuantumMove(t)}function de(t,e,r){let i=t;return i[ft]=e,i[ct]=r,i}function Tn(t,e){return ft in t&&(e[ft]=t[ft]),ct in t&&(e[ct]=t[ct]),e}function Pr(t){V0.has(t)||(console.warn(t),V0.add(t))}function ze(t,e){return t instanceof e}function In(t){return ze(t,Se)||ze(t,mt)||ze(t,ge)||ze(t,Ee)||ze(t,p)||ze(t,Fe)||ze(t,me)}function Un(t,e){return t*Math.sign(e.amount)>=0}function Pn(t,e,r=0){return((t-r)%e+e)%e+r}function Fn(t,e,r){let i=new Fi(r),o=Array.from(t.childAlgNodes()),n=[e];function s(){return new K([...o,...n])}function l(a){if(i.cancelPuzzleSpecificModWrap()==="none")return a;let d=i.puzzleSpecificSimplifyOptions()?.quantumMoveOrder;if(!d)return a;let u=d(e.quantum),y;switch(i.cancelPuzzleSpecificModWrap()){case"gravity":{y=-Math.floor((u-(a.amount<0?0:1))/2);break}case"canonical-centered":{y=-Math.floor((u-1)/2);break}case"canonical-positive":{y=0;break}case"preserve-sign":{y=a.amount<0?1-u:0;break}default:throw new Error("Unknown mod wrap")}let m=Pn(a.amount,u,y);return a.modified({amount:m})}if(i.cancelAny()){let a,d=i.puzzleSpecificSimplifyOptions()?.axis;if(d)a=f=>d.areQuantumMovesSameAxis(e.quantum,f.quantum);else{let f=e.quantum.toString();a=c=>c.quantum.toString()===f}let u=i.cancelQuantum()==="same-direction",y=new Map;y.set(e.quantum.toString(),Math.sign(e.amount));let m;for(m=o.length-1;m>=0;m--){let f=o[m].as(p);if(!f||!a(f))break;let c=f.quantum.toString();if(u){let E=y.get(c);if(E&&!Un(E,f))break;y.set(c,Math.sign(f.amount))}}let h=[...o.splice(m+1),e];if(d)n=d.simplifySameAxisMoves(h,i.cancelPuzzleSpecificModWrap()!=="none");else{let f=h.reduce((c,E)=>c+E.amount,0);if(y.size!==1)throw new Error("Internal error: multiple quantums when one was expected");n=[new p(e.quantum,f)]}}return n=n.map(a=>l(a)).filter(a=>a.amount!==0),s()}function Bn(t,e,r){let i=e.as(p);return i?Fn(t,i,r):new K([...t.childAlgNodes(),e])}function Wn(t,e,r){if(e.is(Se))return t.traverseGrouping(e,r);if(e.is(p))return t.traverseMove(e,r);if(e.is(ge))return t.traverseCommutator(e,r);if(e.is(Ee))return t.traverseConjugate(e,r);if(e.is(me))return t.traversePause(e,r);if(e.is(Fe))return t.traverseNewline(e,r);if(e.is(mt))return t.traverseLineComment(e,r);throw new Error("unknown AlgNode")}function Kn(t){if(t.is(Se)||t.is(p)||t.is(ge)||t.is(Ee)||t.is(me)||t.is(Fe)||t.is(mt))return t;throw new Error("internal error: expected AlgNode")}function zi(t,e){let r=new t(...e??[]);return r.traverseAlg.bind(r)}function Fr(t){if(!t)return[];if(ze(t,K))return t.childAlgNodes();if(typeof t=="string")return _i(t).childAlgNodes();let e=t;if(typeof e[Symbol.iterator]=="function")return e;throw new Error("Invalid AlgNode")}function gt(t){return ze(t,K)?t:new K(t)}function jn(t,e){return t.is(Fe)||e.is(Fe)||e.as(Se)?.experimentalNISSPlaceholder?"":t.is(mt)&&!e.is(Fe)?`
`:" "}var Vn=!1,Br=class{is(t){return this instanceof t}as(t){return this instanceof t?this:null}},Oe,ge,Ee,W0=2147483647,K0="2^31 - 1",$n=-2147483648,Ze,ki,Hn=(ki=class{constructor(){re(this,Ze,[])}push(t){w(this,Ze).push(t)}experimentalPushAlg(t){for(let e of t.childAlgNodes())this.push(e)}experimentalNumAlgNodes(){return w(this,Ze).length}toAlg(){return new K(w(this,Ze))}reset(){X(this,Ze,[])}},Ze=new WeakMap,ki),mt,Fe,me,Mi,j0,Gi,Ti,Ii,Ui,Pi,ft,ct,ye,q,dt,Ni,Rr=(Ni=class{constructor(){re(this,ye,"");re(this,q,0);re(this,dt,[])}parseAlg(t){X(this,ye,t),X(this,q,0);let e=this.parseAlgWithStopping([]);this.mustBeAtEndOfInput();let r=Array.from(e.childAlgNodes());if(w(this,dt).length>0)for(let s of w(this,dt).reverse())r.push(s);let i=new K(r),{[ft]:o,[ct]:n}=e;return de(i,o,n),i}parseMove(t){X(this,ye,t),X(this,q,0);let e=this.parseMoveImpl();return this.mustBeAtEndOfInput(),e}parseQuantumMove(t){X(this,ye,t),X(this,q,0);let e=this.parseQuantumMoveImpl();return this.mustBeAtEndOfInput(),e}mustBeAtEndOfInput(){if(w(this,q)!==w(this,ye).length)throw new Error("parsing unexpectedly ended early")}parseAlgWithStopping(t){let e=w(this,q),r=w(this,q),i=new Hn,o=!1,n=s=>{if(o)throw new Error(`Unexpected character at index ${s}. Are you missing a space?`)};for(;w(this,q)<w(this,ye).length;){let s=w(this,q);if(t.includes(w(this,ye)[w(this,q)]))return de(i.toAlg(),e,r);if(this.tryConsumeNext(" "))o=!1,i.experimentalNumAlgNodes()===0&&(e=w(this,q));else if(Gi.test(w(this,ye)[w(this,q)])){n(s);let l=this.parseMoveImpl();i.push(l),o=!0,r=w(this,q)}else if(this.tryConsumeNext("(")){n(s);let l=this.tryRegex(Ui);if(l){let a=l[1],d=w(this,q),u=this.parseRegex(Pi),y=de(new p(new Z("U_SQ_"),parseInt(a)),s+1,s+1+a.length),m=de(new p(new Z("D_SQ_"),parseInt(u[1])),d,w(this,q)-1),h=de(new K([y,m]),s+1,w(this,q)-1);i.push(de(new Se(h),s,w(this,q))),o=!0,r=w(this,q)}else{let a=this.parseAlgWithStopping([")"]);this.mustConsumeNext(")");let d=this.parseAmount();i.push(de(new Se(a,d),s,w(this,q))),o=!0,r=w(this,q)}}else if(this.tryConsumeNext("^")){if(!Mi.caretNISSNotationEnabled)throw new Error("Alg contained a caret but caret NISS notation is not enabled.");this.mustConsumeNext("(");let l=this.parseAlgWithStopping([")"]);this.popNext();let a=new Se(l,-1),d=new me;a.experimentalNISSPlaceholder=d,d.experimentalNISSGrouping=a,w(this,dt).push(a),i.push(d)}else if(this.tryConsumeNext("[")){n(s);let l=this.parseAlgWithStopping([",",":"]),a=this.popNext(),d=this.parseAlgWithStopping(["]"]);this.mustConsumeNext("]");let u;switch(a){case":":{u=de(new Ee(l,d),s,w(this,q)),o=!0,r=w(this,q);break}case",":{u=de(new ge(l,d),s,w(this,q)),o=!0,r=w(this,q);break}default:throw new Error("unexpected parsing error")}let y=w(this,q),m=this.parseAmount();if(m===1)i.push(u);else{let h=de(new K([u]),s,y),f=de(new Se(h,m),s,w(this,q));i.push(f)}o=!0,r=w(this,q)}else if(this.tryConsumeNext(`
`))i.push(de(new Fe,s,w(this,q))),o=!1,r=w(this,q);else if(this.tryConsumeNext("/"))if(this.tryConsumeNext("/")){n(s);let[l]=this.parseRegex(Ii);i.push(de(new mt(l),s,w(this,q))),o=!1,r=w(this,q)}else i.push(de(new p("_SLASH_"),s,w(this,q))),o=!0,r=w(this,q);else if(this.tryConsumeNext("."))n(s),i.push(de(new me,s,w(this,q))),o=!0,r=w(this,q);else throw new Error(`Unexpected character: ${this.popNext()}`)}if(w(this,q)!==w(this,ye).length)throw new Error("did not finish parsing?");if(t.length>0)throw new Error("expected stopping");return de(i.toAlg(),e,r)}parseQuantumMoveImpl(){let[,,,t,e,r]=this.parseRegex(Ti);return new Z(r,Gt(e,void 0),Gt(t,void 0))}parseMoveImpl(){let t=w(this,q);if(this.tryConsumeNext("/"))return de(new p("_SLASH_"),t,w(this,q));let e=this.parseQuantumMoveImpl(),[r,i]=this.parseAmountAndTrackEmptyAbsAmount(),o=this.parseMoveSuffix();if(o){if(r<0)throw new Error("uh-oh");if((o==="++"||o==="--")&&r!==1)throw new Error("Pochmann ++ or -- moves cannot have an amount other than 1.");if((o==="++"||o==="--")&&!i)throw new Error("Pochmann ++ or -- moves cannot have an amount written as a number.");if((o==="+"||o==="-")&&i)throw new Error("Clock dial moves must have an amount written as a natural number followed by + or -.");o.startsWith("+")&&(e=e.modified({family:`${e.family}_${o==="+"?"PLUS":"PLUSPLUS"}_`})),o.startsWith("-")&&(e=e.modified({family:`${e.family}_${o==="-"?"PLUS":"PLUSPLUS"}_`}),r*=-1)}return de(new p(e,r),t,w(this,q))}parseMoveSuffix(){return this.tryConsumeNext("+")?this.tryConsumeNext("+")?"++":"+":this.tryConsumeNext("-")?this.tryConsumeNext("-")?"--":"-":null}parseAmountAndTrackEmptyAbsAmount(){let t=w(this,q),[,e,r]=this.parseRegex(j0);if(e?.startsWith("0")&&e!=="0")throw new Error(`Error at char index ${t}: An amount can only start with 0 if it's exactly the digit 0.`);return[Gt(e,1)*(r==="'"?-1:1),!e]}parseAmount(){let t=w(this,q),[,e,r]=this.parseRegex(j0);if(e?.startsWith("0")&&e!=="0")throw new Error(`Error at char index ${t}: An amount number can only start with 0 if it's exactly the digit 0.`);return Gt(e,1)*(r==="'"?-1:1)}parseRegex(t){let e=t.exec(this.remaining());if(e===null)throw new Error("internal parsing error");return X(this,q,w(this,q)+e[0].length),e}tryRegex(t){let e=t.exec(this.remaining());return e===null?null:(X(this,q,w(this,q)+e[0].length),e)}remaining(){return w(this,ye).slice(w(this,q))}popNext(){let t=w(this,ye)[w(this,q)];return L0(this,q)._++,t}tryConsumeNext(t){return w(this,ye)[w(this,q)]===t?(L0(this,q)._++,!0):!1}mustConsumeNext(t){let e=this.popNext();if(e!==t)throw new Error(`expected \`${t}\` while parsing, encountered ${e}`);return e}},ye=new WeakMap,q=new WeakMap,dt=new WeakMap,Ni),V0,A0=class{constructor(t,e=1){L(this,"quantum");L(this,"amount");if(this.quantum=t,this.amount=e,!Number.isInteger(this.amount)||this.amount<$n||this.amount>W0)throw new Error(`AlgNode amount absolute value must be a non-negative integer below ${K0}.`)}suffix(){let t="",e=Math.abs(this.amount);return e!==1&&(t+=e),this.amount<0&&(t+="'"),t}isIdentical(t){return this.quantum.isIdentical(t.quantum)&&this.amount===t.amount}*experimentalExpand(t,e){let r=Math.abs(this.amount),i=On(t,this.amount<0);for(let o=0;o<r;o++)yield*this.quantum.experimentalExpand(i,e)}},Z,p,Qn=class{constructor(){L(this,"quantumU_SQ_",null);L(this,"quantumD_SQ_",null)}format(t,e){if(e?.notation==="LGN"||t.amount!==1)return null;let r=this.tuple(t);return r?`(${r.map(i=>i.amount).join(", ")})`:null}tuple(t){if(t.amount!==1)return null;this.quantumU_SQ_||(this.quantumU_SQ_=new Z("U_SQ_")),this.quantumD_SQ_||(this.quantumD_SQ_=new Z("D_SQ_"));let e=t.alg;if(e.experimentalNumChildAlgNodes()===2){let[r,i]=e.childAlgNodes();if(r.as(p)?.quantum.isIdentical(this.quantumU_SQ_)&&i.as(p)?.quantum.isIdentical(this.quantumD_SQ_))return[r,i]}return null}},Tt,Se,qn="any-direction",Fi=class{constructor(t={}){this.config=t}cancelQuantum(){let{cancel:t}=this.config;return t===!0?qn:t===!1?"none":t?.directional??"none"}cancelAny(){return this.config.cancel&&this.cancelQuantum()!=="none"}cancelPuzzleSpecificModWrap(){let{cancel:t}=this.config;return t===!0||t===!1?"canonical-centered":t?.puzzleSpecificModWrap?t?.puzzleSpecificModWrap:t?.directional==="same-direction"?"preserve-sign":"canonical-centered"}puzzleSpecificSimplifyOptions(){return this.config.puzzleLoader?.puzzleSpecificSimplifyOptions??this.config.puzzleSpecificSimplifyOptions}},Bi=class{traverseAlgNode(t,e){return Wn(this,t,e)}traverseIntoAlgNode(t,e){return Kn(this.traverseAlgNode(t,e))}},Wr,Kr,K,Yn,ot=_t(()=>{var t,e,r,i,o,n,s,l,a,d,u,y,m,h,f,$0,E,D,k,ji,b,U,j,H0,wt,Q0,I,F,G;Oe=class extends Br{constructor(){super(),Vn&&Object.defineProperty(this,"_debugStr",{get:()=>this.toString()})}get log(){return console.log.bind(console,this,this.toString())}},ge=(r=class extends Oe{constructor(g,C){super();re(this,t);re(this,e);X(this,t,gt(g)),X(this,e,gt(C))}get A(){return w(this,t)}get B(){return w(this,e)}isIdentical(g){let C=g.as(r);return!!(C?.A.isIdentical(this.A)&&C?.B.isIdentical(this.B))}invert(){return new r(w(this,e),w(this,t))}*experimentalExpand(g=1,C){C??(C=1/0),C===0?yield g===1?this:this.invert():g===1?(yield*this.A.experimentalExpand(1,C-1),yield*this.B.experimentalExpand(1,C-1),yield*this.A.experimentalExpand(-1,C-1),yield*this.B.experimentalExpand(-1,C-1)):(yield*this.B.experimentalExpand(1,C-1),yield*this.A.experimentalExpand(1,C-1),yield*this.B.experimentalExpand(-1,C-1),yield*this.A.experimentalExpand(-1,C-1))}toString(g){return`[${w(this,t).toString(g)}, ${w(this,e).toString(g)}]`}},t=new WeakMap,e=new WeakMap,r),Ee=(n=class extends Oe{constructor(g,C){super();re(this,i);re(this,o);X(this,i,gt(g)),X(this,o,gt(C))}get A(){return w(this,i)}get B(){return w(this,o)}isIdentical(g){let C=g.as(n);return!!(C?.A.isIdentical(this.A)&&C?.B.isIdentical(this.B))}invert(){return new n(w(this,i),w(this,o).invert())}*experimentalExpand(g,C){C??(C=1/0),C===0?yield g===1?this:this.invert():(yield*this.A.experimentalExpand(1,C-1),yield*this.B.experimentalExpand(g,C-1),yield*this.A.experimentalExpand(-1,C-1))}toString(g){return`[${this.A.toString(g)}: ${this.B.toString(g)}]`}},i=new WeakMap,o=new WeakMap,n),mt=(l=class extends Oe{constructor(g){super();re(this,s);if(g.includes(`
`)||g.includes("\r"))throw new Error("LineComment cannot contain newline");X(this,s,g)}get text(){return w(this,s)}isIdentical(g){let C=g;return g.is(l)&&w(this,s)===w(C,s)}invert(){return this}*experimentalExpand(g=1,C=1/0){yield this}toString(g){return`//${w(this,s)}`}},s=new WeakMap,l),Fe=class Wi extends Oe{toString(_){return`
`}isIdentical(_){return _.is(Wi)}invert(){return this}*experimentalExpand(_=1,g=1/0){yield this}},me=class Ki extends Oe{constructor(){super(...arguments);L(this,"experimentalNISSGrouping")}toString(g){return"."}isIdentical(g){return g.is(Ki)}invert(){return this}*experimentalExpand(g=1,C=1/0){yield this}},Mi={caretNISSNotationEnabled:!0},j0=/^(\d+)?('?)/,Gi=/^[_\dA-Za-z]/,Ti=/^((([1-9]\d*)-)?([1-9]\d*))?([_A-Za-z]+)/,Ii=/^[^\n]*/,Ui=/^(-?\d+), ?/,Pi=/^(-?\d+)\)/,ft=Symbol("startCharIndex"),ct=Symbol("endCharIndex"),V0=new Set,Z=(y=class extends Br{constructor(g,C,z){super();re(this,a);re(this,d);re(this,u);if(X(this,a,g),X(this,d,C??null),X(this,u,z??null),Object.freeze(this),w(this,d)!==null&&(!Number.isInteger(w(this,d))||w(this,d)<1||w(this,d)>W0))throw new Error(`QuantumMove inner layer must be a positive integer below ${K0}.`);if(w(this,u)!==null&&(!Number.isInteger(w(this,u))||w(this,u)<1||w(this,u)>W0))throw new Error(`QuantumMove outer layer must be a positive integer below ${K0}.`);if(w(this,u)!==null&&w(this,d)!==null&&w(this,d)<=w(this,u))throw new Error("QuantumMove outer layer must be smaller than inner layer.");if(w(this,u)!==null&&w(this,d)===null)throw new Error("QuantumMove with an outer layer must have an inner layer")}static fromString(g){return Gn(g)}modified(g){return new y(g.family??w(this,a),g.innerLayer??w(this,d),g.outerLayer??w(this,u))}isIdentical(g){let C=g;return g.is(y)&&w(this,a)===w(C,a)&&w(this,d)===w(C,d)&&w(this,u)===w(C,u)}get family(){return w(this,a)}get outerLayer(){return w(this,u)}get innerLayer(){return w(this,d)}experimentalExpand(){throw new Error("experimentalExpand() cannot be called on a `QuantumMove` directly.")}toString(g){let C=w(this,a);return w(this,d)!==null&&(C=String(w(this,d))+C,w(this,u)!==null&&(C=`${String(w(this,u))}-${C}`)),C}},a=new WeakMap,d=new WeakMap,u=new WeakMap,y),p=(E=class extends Oe{constructor(...g){super();re(this,f);re(this,m);re(this,h);if(typeof g[0]=="string")if(g[1]??null){X(this,m,new A0(Z.fromString(g[0]),g[1]));return}else return E.fromString(g[0]);X(this,m,new A0(g[0],g[1]))}isIdentical(g){let C=g.as(E);return!!C&&w(this,m).isIdentical(w(C,m))}invert(){return Tn(this,new E(w(this,m).quantum,ve(this,f,$0).call(this)?this.amount:-this.amount))}*experimentalExpand(g=1){g===1?yield this:yield this.modified({amount:-this.amount})}get quantum(){return w(this,m).quantum}modified(g){return new E(w(this,m).quantum.modified(g),g.amount??this.amount)}static fromString(g){return Mn(g)}get amount(){return w(this,m).amount}get type(){return Pr("deprecated: type"),"blockMove"}get family(){return w(this,m).quantum.family??void 0}get outerLayer(){return w(this,m).quantum.outerLayer??void 0}get innerLayer(){return w(this,m).quantum.innerLayer??void 0}toString(g){if(g?.notation!=="LGN"){if(ve(this,f,$0).call(this))return"/";if(this.family.endsWith("_PLUS_"))return w(this,m).quantum.toString().slice(0,-6)+Math.abs(this.amount)+(this.amount<0?"-":"+");if(this.family.endsWith("_PLUSPLUS_")){let C=Math.abs(this.amount);return w(this,m).quantum.toString().slice(0,-10)+(C===1?"":C)+(this.amount<0?"--":"++")}}return w(this,m).quantum.toString(g)+w(this,m).suffix()}},m=new WeakMap,h=new WeakMap,f=new WeakSet,$0=function(){return this.isIdentical(w(this,h)??X(this,h,new E("_SLASH_")))},E),Tt=new Qn,Se=(b=class extends Oe{constructor(g,C){super();re(this,k);re(this,D);L(this,"experimentalNISSPlaceholder");let z=gt(g);X(this,D,new A0(z,C))}isIdentical(g){let C=g;return g.is(b)&&w(this,D).isIdentical(w(C,D))}get alg(){return w(this,D).quantum}get amount(){return w(this,D).amount}get experimentalRepetitionSuffix(){return w(this,D).suffix()}invert(){let g=Tt.tuple(this);if(g){let[C,z]=g;return new b(new K([C.invert(),z.invert()]))}return new b(w(this,D).quantum,-w(this,D).amount)}*experimentalExpand(g=1,C){C??(C=1/0),C===0?yield g===1?this:this.invert():yield*w(this,D).experimentalExpand(g,C-1)}static fromString(){throw new Error("unimplemented")}toString(g){return Tt.format(this,g)??`${ve(this,k,ji).call(this,g)}${w(this,D).suffix()}`}experimentalAsSquare1Tuple(){return Tt.tuple(this)}},D=new WeakMap,k=new WeakSet,ji=function(g){let C=w(this,D).quantum.toString(g),z=this.alg.childAlgNodes(),{value:B}=z.next();return z.next().done&&(B?.is(ge)||B?.is(Ee))?C:`(${C})`},b),Wr=(I=class extends Bi{constructor(){super(...arguments);re(this,j);re(this,U)}*traverseAlg(_,g){if(g.depth===0){yield*_.childAlgNodes();return}let C=[],z=ve(this,j,wt).call(this,g);for(let B of _.childAlgNodes())for(let Y of this.traverseAlgNode(B,z))C=Array.from(Bn(new K(C),Y,z).childAlgNodes());for(let B of C)yield B}*traverseGrouping(_,g){if(g.depth===0){yield _;return}if(_.amount===0)return;let C=new Se(this.traverseAlg(_.alg,ve(this,j,wt).call(this,g)),_.amount);if(C.alg.experimentalIsEmpty())return;let z=ve(this,j,H0).call(this).get(_);z&&(C.experimentalNISSPlaceholder=z,z.experimentalNISSGrouping=C),yield C}*traverseMove(_,g){yield _}*traverseCommutator(_,g){if(g.depth===0){yield _;return}let C=ve(this,j,wt).call(this,g),z=new ge(this.traverseAlg(_.A,C),this.traverseAlg(_.B,C));z.A.experimentalIsEmpty()||z.B.experimentalIsEmpty()||z.A.isIdentical(z.B)||z.A.isIdentical(z.B.invert())||ve(this,j,Q0).call(this,z.A,z.B,g)||(yield z)}*traverseConjugate(_,g){if(g.depth===0){yield _;return}let C=ve(this,j,wt).call(this,g),z=new Ee(this.traverseAlg(_.A,C),this.traverseAlg(_.B,C));if(!z.B.experimentalIsEmpty()){if(z.A.experimentalIsEmpty()||z.A.isIdentical(z.B)||z.A.isIdentical(z.B.invert())||ve(this,j,Q0).call(this,z.A,z.B,g)){yield*_.B.childAlgNodes();return}yield z}}*traversePause(_,g){if(_.experimentalNISSGrouping){let C=new me;ve(this,j,H0).call(this).set(_.experimentalNISSGrouping,C),yield C}else yield _}*traverseNewline(_,g){yield _}*traverseLineComment(_,g){yield _}},U=new WeakMap,j=new WeakSet,H0=function(){return w(this,U)??X(this,U,new Map)},wt=function(_){return{..._,depth:_.depth?_.depth-1:null}},Q0=function(_,g,C){if(_.experimentalNumChildAlgNodes()===1&&g.experimentalNumChildAlgNodes()===1){let z=Array.from(_.childAlgNodes())[0]?.as(p),B=Array.from(g.childAlgNodes())[0]?.as(p);if(!(z&&B))return!1;if(B.quantum.isIdentical(z.quantum)||new Fi(C).puzzleSpecificSimplifyOptions()?.axis?.areQuantumMovesSameAxis(z.quantum,B.quantum))return!0}return!1},I),Kr=zi(Wr),K=(G=class extends Oe{constructor(g){super();re(this,F);X(this,F,Array.from(Fr(g)));for(let C of w(this,F))if(!In(C))throw new Error("An alg can only contain alg nodes.")}isIdentical(g){let C=g;if(!g.is(G))return!1;let z=Array.from(w(this,F)),B=Array.from(w(C,F));if(z.length!==B.length)return!1;for(let Y=0;Y<z.length;Y++)if(!z[Y].isIdentical(B[Y]))return!1;return!0}invert(){return new G(zn(Array.from(w(this,F)).map(g=>g.invert())))}*experimentalExpand(g=1,C){C??(C=1/0);for(let z of _n(w(this,F),g))yield*z.experimentalExpand(g,C)}expand(g){return new G(this.experimentalExpand(1,g?.depth??1/0))}*experimentalLeafMoves(){for(let g of this.experimentalExpand())g.is(p)&&(yield g)}concat(g){return new G(Array.from(w(this,F)).concat(Array.from(Fr(g))))}experimentalIsEmpty(){for(let g of w(this,F))return!1;return!0}static fromString(g){return _i(g)}units(){return this.childAlgNodes()}*childAlgNodes(){for(let g of w(this,F))yield g}experimentalNumUnits(){return this.experimentalNumChildAlgNodes()}experimentalNumChildAlgNodes(){return Array.from(w(this,F)).length}get type(){return Pr("deprecated: type"),"sequence"}toString(g){let C="",z=null;for(let B of w(this,F)){z&&(C+=jn(z,B));let Y=B.as(me)?.experimentalNISSGrouping;if(Y){if(Y.amount!==-1)throw new Error("Invalid NISS Grouping amount!");C+=`^(${Y.alg.toString(g)})`}else B.as(Se)?.experimentalNISSPlaceholder||(C+=B.toString(g));z=B}return C}experimentalSimplify(g){return new G(Kr(this,g??{}))}simplify(g){return this.experimentalSimplify(g)}},F=new WeakMap,G),Yn={Sune:new K([new p("R",1),new p("U",1),new p("R",-1),new p("U",1),new p("R",1),new p("U",-2),new p("R",-1)]),AntiSune:new K([new p("R",1),new p("U",2),new p("R",-1),new p("U",-1),new p("R",1),new p("U",-1),new p("R",-1)]),SuneCommutator:new K([new ge(new K([new p("R",1),new p("U",1),new p("R",-2)]),new K([new Ee(new K([new p("R",1)]),new K([new p("U",1)]))]))]),Niklas:new K([new p("R",1),new p("U",-1),new p("L",-1),new p("U",1),new p("R",-1),new p("U",-1),new p("L",1),new p("U",1)]),EPerm:new K([new p("x",-1),new ge(new K([new Ee(new K([new p("R",1)]),new K([new p("U",-1)]))]),new K([new p("D",1)])),new ge(new K([new Ee(new K([new p("R",1)]),new K([new p("U",1)]))]),new K([new p("D",1)])),new p("x",1)]),FURURFCompact:new K([new Ee(new K([new p("F",1)]),new K([new ge(new K([new p("U",1)]),new K([new p("R",1)]))]))]),APermCompact:new K([new Ee(new K([new p("R",2)]),new K([new ge(new K([new p("F",2)]),new K([new p("R",-1),new p("B",-1),new p("R",1)]))]))]),FURURFMoves:new K([new p("F",1),new p("U",1),new p("R",1),new p("U",-1),new p("R",-1),new p("F",-1)]),TPerm:new K([new p("R",1),new p("U",1),new p("R",-1),new p("U",-1),new p("R",-1),new p("F",1),new p("R",2),new p("U",-1),new p("R",-1),new p("U",-1),new p("R",1),new p("U",1),new p("R",-1),new p("F",-1)]),HeadlightSwaps:new K([new Ee(new K([new p("F",1)]),new K([new Se(new K([new ge(new K([new p("R",1)]),new K([new p("U",1)]))]),3)]))]),TriplePause:new K([new me,new me,new me])}}),zt={};it(zt,{schreierSims:()=>$i,parsePuzzleDescription:()=>wr,parseOptions:()=>Es,getPuzzleGeometryByName:()=>ys,getPuzzleGeometryByDesc:()=>Hi,getPuzzleDescriptionString:()=>ps,getPG3DNamedPuzzles:()=>hs,Quat:()=>se,PuzzleGeometry:()=>so,ExperimentalPGNotation:()=>xs,EXPERIMENTAL_PUZZLE_CUT_TYPES:()=>no,EXPERIMENTAL_PUZZLE_BASE_SHAPES:()=>oo});function Zn(){return{4:{F:"#44ee00",D:"#f4f400",L:"#ff0000",R:"#2266ff"},6:{U:"#ffffff",F:"#44ee00",R:"#ff0000",D:"#f4f400",B:"#2266ff",L:"#ff8000"},8:{U:"#ffffff",F:"#44ee00",R:"#ff0000",D:"#f4f400",BB:"#2266ff",L:"#8800dd",BL:"#ff8000",BR:"#888888"},12:{U:"#ffffff",F:"#008800",R:"#ff0000",C:"#e8d0a0",A:"#3399ff",L:"#8800dd",E:"#ff66cc",BF:"#99ff00",BR:"#0000ff",BL:"#f4f400",I:"#ff8000",D:"#888888"},20:{R:"#f4f400",C:"#d41f69",F:"#008800",E:"#5c5c5c",L:"#8800dd",U:"#ffffff",A:"#007a89",G:"#ff0000",I:"#7d3b11",S:"#b9a1ff",H:"#3399ff",J:"#5ec4b6",B:"#44ee00",K:"#e8d0a0",D:"#aaaaaa",M:"#ff66cc",O:"#292929",P:"#ff8000",N:"#980000",Q:"#0000ff"}}}function Jn(t,e){let r={...t,moves:{}};for(let[i,o]of Object.entries(t.moves)){let n=i,s="";["v","w"].includes(i.at(-1))&&(n=i.slice(0,-1),s=i.slice(-1));let l=e.notationToExternal(p.fromString(n));if(!l)continue;let a=l+s;if(!a)throw new Error(`Missing external move name for: ${i.toString()}`);r.moves[a.toString()]=o}return r}function He(t){if(!$t[t]){let e=Array(t);for(let r=0;r<t;r++)e[r]=0;$t[t]=e}return $t[t]}function Pe(t){if(!Ht[t]){let e=Array(t);for(let r=0;r<t;r++)e[r]=r;Ht[t]=e}return Ht[t]}function Xn(t){return new Ct(Pe(t))}function es(t){let e=BigInt(1);for(;t>1;)e*=BigInt(t),t--;return e}function ts(t,e){if(t>e){let r=t;t=e,e=r}for(;t>0;){let r=e%t;e=t,t=r}return e}function Vi(t,e){return t/ts(t,e)*e}function t0(t,e){let r=p.fromString(e),i=t.notationToExternal(r);return i===null||r===i?e:i.toString()}function rs(t,e){let r=t.moveops.length;if(r>30)throw new Error("Canon info too big for bitmask");let i=[],o=[];for(let s=0;s<r;s++){let l=t.moveops[s];i.push(l.order());let a=0;for(let d=0;d<r;d++){if(d===s)continue;let u=t.moveops[d];l.mul(u).equal(u.mul(l))&&(a|=1<<d)}o.push(a)}let n={};n[0]=1;for(let s=0;s<100;s++){let l=0,a={},d=0;for(let u in n){let y=+u,m=n[y];l+=m,d++;for(let h=0;h<i.length;h++)if((y>>h&1)===0&&(y&o[h]&(1<<h)-1)===0){let f=y&o[h]|1<<h;a[f]===void 0&&(a[f]=0),a[f]+=(i[h]-1)*m}}e(`${s}: canonseq ${l} states ${d}`),n=a}}function O0(t){let e=new se(0,0,0,0);for(let r=0;r<t.length;r++)e=e.sum(t[r]);return e.smul(1/t.length)}function is(t,e,r,i){let o=i[t].intersect3(i[e],i[r]);if(!o)return o;for(let n=0;n<i.length;n++)if(n!==t&&n!==e&&n!==r){let s=i[n].b*o.b+i[n].c*o.c+i[n].d*o.d;if(i[n].a>0&&s>i[n].a||i[n].a<0&&s<i[n].a)return!1}return o}function os(){let t=Math.sqrt(.5);return[new se(t,t,0,0),new se(t,0,t,0)]}function ns(){return[new se(.5,.5,.5,.5),new se(.5,.5,.5,-.5)]}function ss(){let t=2*Math.PI/10,e=.5+.3*Math.sqrt(5),r=.5+.1*Math.sqrt(5),i=Math.sqrt(e*e+r*r);return e/=i,r/=i,[new se(Math.cos(t),e*Math.sin(t),r*Math.sin(t),0),new se(.5,.5,.5,.5)]}function ls(){let t=.16666666666666666+Math.sqrt(5)/6,e=2/3+Math.sqrt(5)/3,r=Math.sqrt(t*t+e*e);t/=r,e/=r;let i=2*Math.PI/6;return[new se(Math.cos(i),t*Math.sin(i),e*Math.sin(i),0),new se(Math.cos(i),-t*Math.sin(i),e*Math.sin(i),0)]}function as(){let t=Math.sqrt(.5);return[new se(.5,.5,.5,.5),new se(t,0,0,t)]}function fs(t){let e=[new se(1,0,0,0)];for(let r=0;r<e.length;r++)for(let i=0;i<t.length;i++){let o=t[i].mul(e[r]),n=o.smul(-1),s=!1;for(let l=0;l<e.length;l++)if(o.dist(e[l])<r0||n.dist(e[l])<r0){s=!0;break}s||e.push(o)}return e}function jr(t,e){let r=[],i=[];for(let o=0;o<e.length;o++){let n=t.rotateplane(e[o]),s=!1;for(let l=0;l<r.length;l++)if(n.dist(r[l])<r0){s=!0;break}s||(r.push(n),i.push(e[o]))}return i}function Vr(t){let e=[];for(let r=1;r<t.length;r++)for(let i=r+1;i<t.length;i++){let o=is(0,r,i,t);if(o){let n=!1;for(let s=0;s<e.length;s++)if(o.dist(e[s])<r0){n=!0;break}n||e.push(o)}}for(;;){let r=!1;for(let i=0;i<e.length;i++){let o=(i+1)%e.length;if(t[0].dot(e[i].cross(e[o]))<0){let n=e[i];e[i]=e[o],e[o]=n,r=!0}}if(!r)break}return e}function $i(t,e){let r=t[0].p.length,i=Xn(r),o=[],n=[],s=[],l=[],a=[];function d(h){for(let f=h.p.length-1;f>=0;f--){let c=h.p[f];if(c!==f){if(!o[f][c])return!1;h=h.mul(n[f][c])}}return!0}function u(h,f,c){l[h].push(f),a[h].push(c);for(let E=0;E<o[h].length;E++)o[h][E]&&y(h,o[h][E].mul(f),c+s[h][E])}function y(h,f,c){let E=f.p[h];if(!o[h][E]){o[h][E]=f,n[h][E]=f.inv(),s[h][E]=c;for(let k=0;k<l[h].length;k++)y(h,f.mul(l[h][k]),c+a[h][k]);return}let D=f.mul(n[h][E]);d(D)||u(h-1,D,c+s[h][E])}function m(){o=[],n=[],l=[],s=[],a=[];for(let c=0;c<r;c++)o.push([]),n.push([]),s.push([]),l.push([]),a.push([]),o[c][c]=i,n[c][c]=i,s[c][c]=0;let h=0,f=BigInt(1);for(let c=0;c<t.length;c++){u(r-1,t[c],1),f=BigInt(1);let E=0,D=0,k=[],S=new Cs;for(let b=0;b<r;b++){let U=0,j=0;for(let W=0;W<r;W++)o[b][W]&&(U++,j+=s[b][W],b!==W&&h++);E+=l[b].length,f*=BigInt(U),U>1&&S.multiply(U);let V=j/U;k.push(V),D+=V}e(`${c}: sz ${f} T ${E} sol ${D} none ${h} mults ${S.toString()}`)}return f}return m()}function cs(t,e){let r=[];for(let i of t)for(let o of e)r.push(o.rotate(i));return r}function ds(){return{4:[["F","D","L","R"]],6:[["F","D","L","U","R"],["R","F","","B",""]],8:[["F","D","L","R"],["D","F","BR",""],["BR","D","","BB"],["BB","BR","U","BL"]],12:[["U","F","","","",""],["F","U","R","C","A","L"],["R","F","","","E",""],["E","R","","BF","",""],["BF","E","BR","BL","I","D"]],20:[["R","C","F","E"],["F","R","L","U"],["L","F","A",""],["E","R","G","I"],["I","E","S","H"],["S","I","J","B"],["B","S","K","D"],["K","B","M","O"],["O","K","P","N"],["P","O","Q",""]]}}function us(){return{4:[["FLR",[0,1,0]],["F",[0,0,1]]],6:[["U",[0,1,0]],["F",[0,0,1]]],8:[["U",[0,1,0]],["F",[0,0,1]]],12:[["U",[0,1,0]],["F",[0,0,1]]],20:[["GUQMJ",[0,1,0]],["F",[0,0,1]]]}}function It(t,e){for(let r=0;r<t.length;r++)if(t[r][0].dist(e)<le)return r;throw Error("Element not found")}function hs(){return E0}function ps(t){return E0[t]}function wr(t){let e=t.split(/ /).filter(Boolean);if(e.length%2===0)return null;let r=e[0];if(r!=="o"&&r!=="c"&&r!=="i"&&r!=="d"&&r!=="t")return null;let i=[];for(let o=1;o<e.length;o+=2){if(e[o]!=="f"&&e[o]!=="v"&&e[o]!=="e")return null;i.push({cutType:e[o],distance:parseFloat(e[o+1])})}return{shape:r,cuts:i}}function Hi(t,e={}){let r=wr(t);if(r===null)throw Error("Could not parse the puzzle description");let i=new so(r,Object.assign({},{allMoves:!0},e));return i.allstickers(),i.genperms(),i}function ys(t,e){return Hi(E0[t],e)}function ms(t,e,r){let i=!1;r-e[1]<e[0]&&(t=[t[2],t[3],t[0],t[1]],e=[r-e[1],r-e[0]],i=!0);let o=t[0],n="";if(e[0]===0&&e[1]===r)o=`${o}v`;else if(e[0]===e[1])e[1]>0&&(n=String(e[1]+1));else if(e[0]===0)o=o.toLowerCase(),e[1]>1&&(n=String(e[1]+1));else throw Error(`We only support slice and outer block moves right now. ${e}`);return[n+o,i]}function gs(t,e){let r=[],i=0;for(;i<t.length;){i>0&&i<t.length&&t[i]==="_"&&i++;let o="";for(let n of e)t.substr(i).startsWith(n[1])&&n[1].length>o.length&&(o=n[1]);if(o!=="")r.push(o),i+=o.length;else throw Error(`Could not split ${t} into face names.`)}return r}function Wt(t,e){return[t.b/e,-t.c/e,t.d/e]}function _0(t,e){let r=[],i=t.length;for(let o=0;o<i;o++){let n=Wt(t.get(i-o-1),e);r[3*o]=n[0],r[3*o+1]=n[1],r[3*o+2]=n[2]}return r}function Es(t){let e=0,r={};for(;e<t.length&&t[e][0]==="-";){let o=t[e++];if(o==="--rotations")r.addRotations=!0;else if(o==="--allmoves")r.allMoves=!0;else if(o==="--outerblockmoves")r.outerBlockMoves=!0;else if(o==="--vertexmoves")r.vertexMoves=!0;else if(o==="--nocorners")r.includeCornerOrbits=!1;else if(o==="--noedges")r.includeEdgeOrbits=!1;else if(o==="--noorientation")r.fixedOrientation=!0;else if(o==="--nocenters")r.includeCenterOrbits=!1;else if(o==="--omit")r.excludeOrbits=t[e].split(","),e++;else if(o==="--moves")r.moveList=t[e].split(","),e++;else if(o==="--optimize")r.optimizeOrbits=!0;else if(o==="--scramble")r.scrambleAmount=100;else if(o==="--fixcorner")r.fixedPieceType="v";else if(o==="--fixedge")r.fixedPieceType="e";else if(o==="--fixcenter")r.fixedPieceType="f";else if(o==="--orientcenters")r.orientCenters=!0;else if(o==="--puzzleorientation")r.puzzleOrientation=JSON.parse(t[e]),e++;else throw new Error(`Bad option: ${o}`)}return{puzzleDescription:wr(t.slice(e).join(" ")),options:r}}var z0=class{constructor(t,e){L(this,"prefixFree",!0);L(this,"gripnames",[]);this.facenames=t,e&&(this.gripnames=e);for(let r=0;this.prefixFree&&r<t.length;r++)for(let i=0;this.prefixFree&&i<t.length;i++)r!==i&&t[r].startsWith(t[i])&&(this.prefixFree=!1)}setGripNames(t){this.gripnames=t}splitByFaceNames(t){let e=[],r=0;for(;r<t.length;){r>0&&r<t.length&&t[r]==="_"&&r++;let i=-1;for(let o=0;o<this.facenames.length;o++)t.substr(r).startsWith(this.facenames[o])&&(i<0||this.facenames[o].length>this.facenames[i].length)&&(i=o);if(i>=0)e.push(i),r+=this.facenames[i].length;else throw new Error(`Could not split ${t} into face names.`)}return e}joinByFaceIndices(t){let e="",r=[];for(let i=0;i<t.length;i++)r.push(e),r.push(this.facenames[t[i]]),this.prefixFree||(e="_");return r.join("")}spinmatch(t,e){if(t===e)return!0;try{let r=this.splitByFaceNames(t),i=this.splitByFaceNames(e);if(r.length!==i.length&&r.length<3)return!1;for(let o=0;o<r.length;o++){for(let s=0;s<o;s++)if(r[o]===r[s])return!1;let n=!1;for(let s=0;s<i.length;s++)if(r[o]===i[s]){n=!0;break}if(!n)return!1}return!0}catch{return!1}}spinmatchv(t,e){return t.endsWith("v")&&e.endsWith("v")?this.spinmatch(t.slice(0,t.length-1),e.slice(0,e.length-1)):this.spinmatch(t,e)}unswizzle(t){(t.endsWith("v")||t.endsWith("w"))&&t[0]<="Z"&&(t=t.slice(0,t.length-1));let e=t.toUpperCase();for(let r=0;r<this.gripnames.length;r++){let i=this.gripnames[r];if(this.spinmatch(e,i))return i}return t}},$r=class{constructor(t,e){this.internalNames=t,this.externalNames=e}convertString(t,e,r){let i="";(t.endsWith("v")||t.endsWith("v"))&&t<="_"&&(i=t.slice(t.length-1),t=t.slice(0,t.length-1));let o=t.toUpperCase(),n=!1;return t!==o&&(n=!0,t=o),t=r.joinByFaceIndices(e.splitByFaceNames(t)),n&&(t=t.toLowerCase()),t+i}convert(t,e,r){let i=t.family,o=this.convertString(i,e,r);return i===o?t:new p(new Z(o,t.innerLayer,t.outerLayer),t.amount)}notationToInternal(t){return this.convert(t,this.externalNames,this.internalNames)}notationToExternal(t){return this.convert(t,this.internalNames,this.externalNames)}},Ss=class{constructor(t,e){this.child=t,this.sw=e}notationToInternal(t){return t.family==="T"&&t.innerLayer===void 0&&t.outerLayer===void 0?new p(new Z("FLRv",t.innerLayer,t.outerLayer),t.amount):this.child.notationToInternal(t)}notationToExternal(t){let e=t.family;return e.length>0&&e[e.length-1]==="v"&&(e=e.substring(0,e.length-1)),this.sw.spinmatch(e,"FLUR")?new p(new Z("T",t.innerLayer,t.outerLayer),t.amount):this.child.notationToExternal(t)}},Rs=class{constructor(t){this.child=t}notationToInternal(t){if(t.innerLayer===void 0&&t.outerLayer===void 0){if(Math.abs(t.amount)===1){if(t.family==="R++")return new p(new Z("L",3,2),-2*t.amount);if(t.family==="R--")return new p(new Z("L",3,2),2*t.amount);if(t.family==="D++")return new p(new Z("U",3,2),-2*t.amount);if(t.family==="D--")return new p(new Z("U",3,2),2*t.amount);if(t.family==="R_PLUSPLUS_")return new p(new Z("L",3,2),-2*t.amount);if(t.family==="D_PLUSPLUS_")return new p(new Z("U",3,2),-2*t.amount)}if(t.family==="y")return new p("Uv",t.amount);if(t.family==="x"&&Math.abs(t.amount)===2)return new p("ERv",t.amount/2)}return this.child.notationToInternal(t)}notationToExternal(t){return t.family==="ERv"&&Math.abs(t.amount)===1?new p(new Z("x",t.innerLayer,t.outerLayer),t.amount*2):t.family==="ILv"&&Math.abs(t.amount)===1?new p(new Z("x",t.innerLayer,t.outerLayer),-t.amount*2):t.family==="Uv"?new p(new Z("y",t.innerLayer,t.outerLayer),t.amount):t.family==="Dv"?new p("y",-t.amount):this.child.notationToExternal(t)}},Qi=class{notationToInternal(t){return t}notationToExternal(t){return t}},ws=class{constructor(t){this.slices=t}notationToInternal(t){let e=t.family;return t.innerLayer||t.outerLayer||(e==="x"?t=new p("Rv",t.amount):e==="y"?t=new p("Uv",t.amount):e==="z"&&(t=new p("Fv",t.amount)),(this.slices&1)===1&&(e==="E"?t=new p(new Z("D",(this.slices+1)/2),t.amount):e==="M"?t=new p(new Z("L",(this.slices+1)/2),t.amount):e==="S"&&(t=new p(new Z("F",(this.slices+1)/2),t.amount))),this.slices>2&&(e==="e"?t=new p(new Z("D",this.slices-1,2),t.amount):e==="m"?t=new p(new Z("L",this.slices-1,2),t.amount):e==="s"&&(t=new p(new Z("F",this.slices-1,2),t.amount)))),t}notationToExternal(t){let e=t.family;if(!(t.innerLayer||t.outerLayer)){if(e==="Rv")return new p("x",t.amount);if(e==="Uv")return new p("y",t.amount);if(e==="Fv")return new p("z",t.amount);if(e==="Lv")return new p("x",-t.amount);if(e==="Dv")return new p("y",-t.amount);if(e==="Bv")return new p("z",-t.amount)}return t}},qi,Hr,q0,Y0,Z0,Yi=class{constructor(t){L(this,"wcaHack",!1);L(this,"map",qi);this.child=t}notationToInternal(t){if(this.wcaHack&&t.innerLayer===2&&t.outerLayer===null){let r=q0[t.family];if(r)return new p(new Z(r,t.innerLayer,t.outerLayer),t.amount)}let e=this.map[t.family];return e?new p(new Z(e,t.innerLayer,t.outerLayer),t.amount):Y0.isIdentical(t.quantum)?new p(Z0,-t.amount):null}notationToExternal(t){if(this.wcaHack&&t.innerLayer===2&&t.outerLayer===null){for(let[e,r]of Object.entries(q0))if(this.child.spinmatch(t.family,r))return new p(new Z(e,t.innerLayer,t.outerLayer),t.amount)}for(let[e,r]of Object.entries(this.map))if(this.child.spinmatch(t.family,r))return new p(new Z(e,t.innerLayer,t.outerLayer),t.amount);return Z0.isIdentical(t.quantum)?new p(Y0,-t.amount):null}},Zi,J0,Kt,X0,Ji,jt,er,Xi,Vt,tr,eo,vs=class{constructor(t){this.child=t}notationToInternal(t){if(t.innerLayer||t.outerLayer)return null;let e=J0[t.family];return e?new p(new Z(e,t.outerLayer,t.innerLayer),t.amount):Kt.isIdentical(t.quantum)?new p(X0,t.amount):jt.isIdentical(t.quantum)?new p(er,t.amount):Vt.isIdentical(t.quantum)?new p(tr,t.amount):null}notationToExternal(t){for(let[e,r]of Object.entries(J0))if(this.child.spinmatchv(t.family,r))return new p(new Z(e,t.innerLayer,t.outerLayer),t.amount);return X0.isIdentical(t.quantum)?new p(Kt,t.amount):Ji.isIdentical(t.quantum)?new p(Kt,-t.amount):er.isIdentical(t.quantum)?new p(jt,t.amount):Xi.isIdentical(t.quantum)?new p(jt,-t.amount):tr.isIdentical(t.quantum)?new p(Vt,t.amount):eo.isIdentical(t.quantum)?new p(Vt,-t.amount):null}},$t,Ht,Ct=class Qt{constructor(e){L(this,"n");L(this,"p");this.n=e.length,this.p=e}toString(){return`Perm[${this.p.join(" ")}]`}mul(e){let r=Array(this.n);for(let i=0;i<this.n;i++)r[i]=e.p[this.p[i]];return new Qt(r)}rmul(e){let r=Array(this.n);for(let i=0;i<this.n;i++)r[i]=this.p[e.p[i]];return new Qt(r)}inv(){let e=Array(this.n);for(let r=0;r<this.n;r++)e[this.p[r]]=r;return new Qt(e)}compareTo(e){for(let r=0;r<this.n;r++)if(this.p[r]!==e.p[r])return this.p[r]-e.p[r];return 0}toGap(){let e=[],r=new Array(this.n);for(let i=0;i<this.p.length;i++){if(r[i]||this.p[i]===i)continue;let o=[];for(let n=this.p[i];!r[n];n=this.p[n])o.push(1+n),r[n]=!0;e.push(`(${o.reverse().join(",")})`)}return e.join("")}toMathematica(){let e=[],r=new Array(this.n);for(let i=0;i<this.p.length;i++){if(r[i]||this.p[i]===i)continue;let o=[];for(let n=this.p[i];!r[n];n=this.p[n])o.push(1+n),r[n]=!0;e.push(`{${o.reverse().join(",")}}`)}return`Cycles[{${e.join(",")}}]`}order(){let e=1,r=new Array(this.n);for(let i=0;i<this.p.length;i++){if(r[i]||this.p[i]===i)continue;let o=0;for(let n=i;!r[n];n=this.p[n])o++,r[n]=!0;e=Vi(e,o)}return e}},rr=class{constructor(t,e){this.size=t,this.mod=e}reassemblySize(){return es(this.size)*BigInt(this.mod)**BigInt(this.size)}},Ds=0,to=class ro{constructor(e,r,i,o,n,s,l){this.orbitnames=e,this.orbitdefs=r,this.solved=i,this.movenames=o,this.moveops=n,this.isRotation=s,this.forcenames=l}toKTransformationData(e){let r={};for(let i=0;i<this.orbitnames.length;i++)r[this.orbitnames[i]]=e.orbits[i].toKTransformationOrbitData();return r}toKPatternData(e){let r={};for(let i=0;i<this.orbitnames.length;i++)r[this.orbitnames[i]]=e.orbits[i].toKPatternOrbitData();return r}static transformToKTransformationData(e,r){let i={};for(let o=0;o<e.length;o++)i[e[o]]=r.orbits[o].toKTransformationOrbitData();return i}describeSet(e,r,i){let o=this.orbitdefs[e].size,n=new Array(o);for(let s=0;s<o;s++)n[s]=[];for(let s=0;s<this.movenames.length;s++){if(this.isRotation[s])continue;let l=this.movenames[s];this.forcenames[s]||(l=t0(i,l),l[l.length-1]==="'"&&(l=l.substring(0,l.length-1)));let a=this.moveops[s].orbits[e];for(let d=0;d<o;d++)(a.perm[d]!==d||a.ori[d]!==0)&&n[d].push(l)}for(let s=0;s<o;s++)r.push(`# ${s+1} ${n[s].join(" ")}`)}toKsolve(e,r=new Qi){let i=[];i.push(`Name ${e}`),i.push("");for(let o=0;o<this.orbitnames.length;o++)i.push(`Set ${this.orbitnames[o]} ${this.orbitdefs[o].size} ${this.orbitdefs[o].mod}`),this.describeSet(o,i,r);i.push(""),i.push("Solved");for(let o=0;o<this.orbitnames.length;o++)this.solved.orbits[o].appendDefinition(i,this.orbitnames[o],!1,!1);i.push("End");for(let o=0;o<this.movenames.length;o++){i.push("");let n=this.movenames[o];this.forcenames[o]||(n=t0(r,this.movenames[o]));let s=!1;n[n.length-1]==="'"&&(s=!0,n=n.substring(0,n.length-1)),i.push(`Move ${n}`);for(let l=0;l<this.orbitnames.length;l++)s?this.moveops[o].orbits[l].inv().appendDefinition(i,this.orbitnames[l],!0):this.moveops[o].orbits[l].appendDefinition(i,this.orbitnames[l],!0);i.push("End")}return i}toKPuzzleDefinition(e){let r=[],i={};for(let n=0;n<this.orbitnames.length;n++){r.push({orbitName:this.orbitnames[n],numPieces:this.orbitdefs[n].size,numOrientations:this.orbitdefs[n].mod});let s=this.solved.orbits[n].toKTransformationOrbitData();i[this.orbitnames[n]]={pieces:s.permutation,orientation:s.orientationDelta}}let o={};if(e)for(let n=0;n<this.movenames.length;n++)o[this.movenames[n]]=this.toKTransformationData(this.moveops[n]);return{name:`PG3D #${++Ds}`,orbits:r,defaultPattern:i,moves:o}}optimize(){let e=[],r=[],i=[],o=[];for(let n=0;n<this.moveops.length;n++)o.push([]);for(let n=0;n<this.orbitdefs.length;n++){let s=this.orbitdefs[n].mod,l=this.orbitdefs[n].size,a=new qr(l),d=new Array(this.orbitdefs[n].size);for(let h=0;h<l;h++)d[h]=!1;for(let h=0;h<this.moveops.length;h++)for(let f=0;f<l;f++)(this.moveops[h].orbits[n].perm[f]!==f||this.moveops[h].orbits[n].ori[f]!==0)&&(this.isRotation[h]||(d[f]=!0),a.union(f,this.moveops[h].orbits[n].perm[f]));let u=!0;if(s>1){u=!1;let h=new qr(this.orbitdefs[n].size*s);for(let f=0;f<this.moveops.length;f++)for(let c=0;c<l;c++)if(this.moveops[f].orbits[n].perm[c]!==c||this.moveops[f].orbits[n].ori[c]!==0)for(let E=0;E<s;E++)h.union(c*s+E,this.moveops[f].orbits[n].perm[c]*s+(E+this.moveops[f].orbits[n].ori[c])%s);for(let f=0;!u&&f<l;f++)for(let c=1;c<s;c++)h.find(f*s)===h.find(f*s+c)&&(u=!0);for(let f=0;!u&&f<l;f++)for(let c=0;c<f;c++)this.solved.orbits[n].perm[f]===this.solved.orbits[n].perm[c]&&(u=!0)}let y=-1,m=!1;for(let h=0;h<this.orbitdefs[n].size;h++)if(d[h]){let f=a.find(h);y<0?y=f:y!==f&&(m=!0)}for(let h=0;h<this.orbitdefs[n].size;h++){if(!d[h]||a.find(h)!==h)continue;let c=[],E=[],D=0;for(let k=0;k<this.orbitdefs[n].size;k++)a.find(k)===h&&(c[D]=k,E[k]=D,D++);if(m?e.push(`${this.orbitnames[n]}_p${h}`):e.push(this.orbitnames[n]),u){r.push(new rr(D,this.orbitdefs[n].mod)),i.push(this.solved.orbits[n].remapVS(c,D));for(let k=0;k<this.moveops.length;k++)o[k].push(this.moveops[k].orbits[n].remap(c,E,D))}else{r.push(new rr(D,1)),i.push(this.solved.orbits[n].remapVS(c,D).killOri());for(let k=0;k<this.moveops.length;k++)o[k].push(this.moveops[k].orbits[n].remap(c,E,D).killOri())}}}return new ro(e,r,new Dr(i),this.movenames,o.map(n=>new vr(n)),this.isRotation,this.forcenames)}scramble(e){this.solved=this.solved.mul(this.getScrambleTransformation(e))}getScrambleTransformation(e){e<100&&(e=100);let r=[];for(let o=0;o<this.moveops.length;o++)r[o]=this.moveops[o];for(let o=0;o<r.length;o++){let n=Math.floor(Math.random()*r.length),s=r[o];r[o]=r[n],r[n]=s}e<r.length&&(e=r.length);for(let o=0;o<e;o++){let n=Math.floor(Math.random()*r.length),s=Math.floor(Math.random()*r.length),l=Math.floor(Math.random()*this.moveops.length);r[n]=r[n].mul(r[s]).mul(this.moveops[l]),Math.random()<.1&&(r[n]=r[n].mul(this.moveops[l]))}let i=r[0];for(let o=1;o<r.length;o++)i=i.mul(r[o]);return i}reassemblySize(){let e=BigInt(1);for(let r=0;r<this.orbitdefs.length;r++)e*=this.orbitdefs[r].reassemblySize();return e}},Qe,Qr=class{constructor(t){this.orbits=t}internalMul(t){let e=[];for(let r=0;r<this.orbits.length;r++)e.push(this.orbits[r].mul(t.orbits[r]));return e}internalInv(){let t=[];for(let e of this.orbits)t.push(e.inv());return t}equal(t){for(let e=0;e<this.orbits.length;e++)if(!this.orbits[e].equal(t.orbits[e]))return!1;return!0}killOri(){for(let t of this.orbits)t.killOri();return this}toPerm(){let t=[],e=0;for(let i of this.orbits){let o=i.toPerm();t.push(o),e+=o.n}let r=new Array(e);e=0;for(let i of t){for(let o=0;o<i.n;o++)r[e+o]=e+i.p[o];e+=i.n}return new Ct(r)}identicalPieces(){let t=[],e=0;for(let r of this.orbits){let i=r.orimod,o=r.identicalPieces();for(let n=0;n<o.length;n++)t.push(o[n].map(s=>s*i+e));e+=i*r.perm.length}return t}order(){let t=1;for(let e of this.orbits)t=Vi(t,e.order());return t}},vr,Dr,qr=class{constructor(t){L(this,"heads");this.n=t,this.heads=new Array(t);for(let e=0;e<t;e++)this.heads[e]=e}find(t){let e=this.heads[t];return this.heads[e]===e||(e=this.find(this.heads[e]),this.heads[t]=e),e}union(t,e){let r=this.find(t),i=this.find(e);r<i?this.heads[i]=r:r>i&&(this.heads[r]=i)}},E0,Ke=1e-9,se=class he{constructor(e,r,i,o){this.a=e,this.b=r,this.c=i,this.d=o}mul(e){return new he(this.a*e.a-this.b*e.b-this.c*e.c-this.d*e.d,this.a*e.b+this.b*e.a+this.c*e.d-this.d*e.c,this.a*e.c-this.b*e.d+this.c*e.a+this.d*e.b,this.a*e.d+this.b*e.c-this.c*e.b+this.d*e.a)}toString(){return`Q[${this.a},${this.b},${this.c},${this.d}]`}dist(e){return Math.hypot(this.a-e.a,this.b-e.b,this.c-e.c,this.d-e.d)}len(){return Math.hypot(this.a,this.b,this.c,this.d)}cross(e){return new he(0,this.c*e.d-this.d*e.c,this.d*e.b-this.b*e.d,this.b*e.c-this.c*e.b)}dot(e){return this.b*e.b+this.c*e.c+this.d*e.d}normalize(){let e=Math.sqrt(this.dot(this));return new he(this.a/e,this.b/e,this.c/e,this.d/e)}makenormal(){return new he(0,this.b,this.c,this.d).normalize()}normalizeplane(){let e=Math.hypot(this.b,this.c,this.d);return new he(this.a/e,this.b/e,this.c/e,this.d/e)}smul(e){return new he(this.a*e,this.b*e,this.c*e,this.d*e)}sum(e){return new he(this.a+e.a,this.b+e.b,this.c+e.c,this.d+e.d)}sub(e){return new he(this.a-e.a,this.b-e.b,this.c-e.c,this.d-e.d)}angle(){return 2*Math.acos(this.a)}invrot(){return new he(this.a,-this.b,-this.c,-this.d)}det3x3(e,r,i,o,n,s,l,a,d){return e*(n*d-s*a)+r*(s*l-o*d)+i*(o*a-n*l)}rotateplane(e){let r=e.mul(new he(0,this.b,this.c,this.d)).mul(e.invrot());return r.a=this.a,r}orthogonal(){let e=Math.abs(this.b),r=Math.abs(this.c),i=Math.abs(this.d);return e<r&&e<i?this.cross(new he(0,1,0,0)).normalize():r<e&&r<i?this.cross(new he(0,0,1,0)).normalize():this.cross(new he(0,0,0,1)).normalize()}pointrotation(e){let r=this.normalize();if(e=e.normalize(),r.sub(e).len()<Ke)return new he(1,0,0,0);let i=r.sum(e);i.len()<Ke?i=i.orthogonal():i=i.normalize();let o=r.cross(i);return o.a=r.dot(i),o}unproject(e){return this.sum(e.smul(-this.dot(e)/(this.len()*e.len())))}rotatepoint(e){return e.mul(this).mul(e.invrot())}rotateface(e){return e.map(r=>r.rotatepoint(this))}intersect3(e,r){let i=this.det3x3(this.b,this.c,this.d,e.b,e.c,e.d,r.b,r.c,r.d);return Math.abs(i)<Ke?!1:new he(0,this.det3x3(this.a,this.c,this.d,e.a,e.c,e.d,r.a,r.c,r.d)/i,this.det3x3(this.b,this.a,this.d,e.b,e.a,e.d,r.b,r.a,r.d)/i,this.det3x3(this.b,this.c,this.a,e.b,e.c,e.a,r.b,r.c,r.a)/i)}side(e){return e>Ke?1:e<-Ke?-1:0}cutface(e){let r=this.a,i=0,o=null;for(let n=0;n<e.length;n++)i|=1<<this.side(e[n].dot(this)-r)+1;if((i&5)===5){o=[];let n=e.map(s=>this.side(s.dot(this)-r));for(let s=-1;s<=1;s+=2){let l=[];for(let a=0;a<e.length;a++){(n[a]===s||n[a]===0)&&l.push(e[a]);let d=(a+1)%e.length;if(n[a]+n[d]===0&&n[a]!==0){let u=e[a].dot(this)-r,y=e[d].dot(this)-r,m=u/(u-y),h=e[a].smul(1-m).sum(e[d].smul(m));l.push(h)}}o.push(l)}}return o}cutfaces(e){let r=[];for(let i=0;i<e.length;i++){let o=e[i],n=this.cutface(o);n?(r.push(n[0]),r.push(n[1])):r.push(o)}return r}faceside(e){let r=this.a;for(let i=0;i<e.length;i++){let o=this.side(e[i].dot(this)-r);if(o!==0)return o}throw new Error("Could not determine side of plane in faceside")}sameplane(e){let r=this.normalize(),i=e.normalize();return r.dist(i)<Ke||r.dist(i.smul(-1))<Ke}makecut(e){return new he(e,this.b,this.c,this.d)}},r0=1e-9,Cs=class{constructor(){L(this,"mult");this.mult=[]}multiply(t){for(let e=2;e*e<=t;e++)for(;t%e===0;)this.mult[e]!==void 0?this.mult[e]++:this.mult[e]=1,t/=e;t>1&&(this.mult[t]!==void 0?this.mult[t]++:this.mult[t]=1)}toString(){let t="";for(let e=0;e<this.mult.length;e++)this.mult[e]!==void 0&&(t!==""&&(t+="*"),t+=e,this.mult[e]>1&&(t+=`^${this.mult[e]}`));return t}},ir=class or{constructor(e){L(this,"coords");L(this,"length");this.coords=new Array(e.length*3);for(let r=0;r<e.length;r++)this.coords[3*r]=e[r].b,this.coords[3*r+1]=e[r].c,this.coords[3*r+2]=e[r].d;this.length=e.length}get(e){return new se(0,this.coords[3*e],this.coords[3*e+1],this.coords[3*e+2])}centermass(){let e=0,r=0,i=0;for(let o=0;o<this.length;o++)e+=this.coords[3*o],r+=this.coords[3*o+1],i+=this.coords[3*o+2];return new se(0,e/this.length,r/this.length,i/this.length)}rotate(e){let r=[];for(let i=0;i<this.length;i++)r.push(this.get(i).rotatepoint(e));return new or(r)}rotateforward(){let e=[];for(let r=1;r<this.length;r++)e.push(this.get(r));return e.push(this.get(0)),new or(e)}},bs=class nr{constructor(e,r,i){this.face=e,this.left=r,this.right=i}split(e){let r=e.cutface(this.face);return r!==null&&(this.left===void 0?(this.left=new nr(r[0]),this.right=new nr(r[1])):(this.left=this.left?.split(e),this.right=this.right?.split(e))),this}collect(e,r){return this.left===void 0?e.push(new ir(this.face)):r?(this.left?.collect(e,!1),this.right?.collect(e,!0)):(this.right?.collect(e,!1),this.left?.collect(e,!0)),e}},le=1e-9,ks="PuzzleGeometry 0.1 Copyright 2018 Tomas Rokicki.",Ns=!1,io,oo,no,so=class{constructor(t,e){L(this,"rotations");L(this,"basePlaneRotations");L(this,"basePlanes");L(this,"faceNames");L(this,"facePlanes");L(this,"edgeNames");L(this,"vertexNames");L(this,"geometryNormals");L(this,"movePlanes");L(this,"movePlanesFiltered");L(this,"movePlaneSets");L(this,"movePlaneNormals");L(this,"movesetorders");L(this,"movesetgeos");L(this,"baseFaces");L(this,"faces");L(this,"faceCenterMass");L(this,"baseFaceCount");L(this,"stickersPerFace");L(this,"shortestEdge");L(this,"markedFaceLookup");L(this,"cubies");L(this,"vertexDistance");L(this,"edgeDistance");L(this,"faceToCubie");L(this,"faceToCubieOrd");L(this,"moveRotations");L(this,"faceListHash");L(this,"cubieSetNames");L(this,"cubieOrbitSizes");L(this,"cubieSetNums");L(this,"cubieOrdNums");L(this,"orbitOrientations");L(this,"cubieValueMap");L(this,"cubieSetCubies");L(this,"cmovesBySlice",[]);L(this,"parsedMoveList");L(this,"duplicatedFaces",[]);L(this,"duplicatedCubies",[]);L(this,"fixedCubie",-1);L(this,"net",[]);L(this,"colors",[]);L(this,"swizzler");L(this,"notationMapper",new Qi);L(this,"addNotationMapper","");L(this,"setReidOrSpeffzOrder",!1);L(this,"options");this.puzzleDescription=t;let r="genperms";this.options=new Ls(e),this.options.verbosity>0&&console.log(this.header("# "));let{shape:i,cuts:o}=t;this.movePlanes=[],this.movePlanesFiltered=[],this.faces=[],this.cubies=[];let n=null;switch(i){case"c":{n=os();break}case"o":{n=as();break}case"i":{n=ls();break}case"t":{n=ns();break}case"d":{n=ss();break}default:throw Error(`Bad shape argument: ${i}`)}this.rotations=fs(n),this.options.verbosity&&console.log(`# Rotations: ${this.rotations.length}`);let s=n[0];this.basePlaneRotations=jr(s,this.rotations);let l=this.basePlaneRotations.map(v=>s.rotateplane(v));this.basePlanes=l,this.baseFaceCount=l.length;let a=ds()[l.length];this.net=a,this.colors=Zn()[l.length],this.options.verbosity>0&&console.log(`# Base planes: ${l.length}`);let d=Vr(l),u=new se(0,0,0,0);this.options.verbosity>0&&console.log(`# Face vertices: ${d.length}`);let y=l[0].makenormal(),m=d[0].sum(d[1]).makenormal(),h=d[0].makenormal(),f=new se(1,y.b,y.c,y.d);this.options.verbosity>0&&console.log(`# Boundary is ${f}`);let E=jr(f,this.rotations).map(v=>f.rotateplane(v)),D=Vr(E);this.edgeDistance=D[0].sum(D[1]).smul(.5).dist(u),this.vertexDistance=D[0].dist(u);let k=[],S=[],b=!1,U=!1,j=!1;for(let v of o){let T=null,$=0;switch(v.cutType){case"f":{T=y,$=1,b=!0;break}case"v":{T=h,$=this.vertexDistance,j=!0;break}case"e":{T=m,$=this.edgeDistance,U=!0;break}default:throw Error(`Bad cut argument: ${v.cutType}`)}k.push(T.makecut(v.distance)),S.push(v.distance<$)}this.options.addRotations&&(b||k.push(y.makecut(10)),j||k.push(h.makecut(10)),U||k.push(m.makecut(10))),this.baseFaces=[];for(let v of this.basePlaneRotations){let T=v.rotateface(D);this.baseFaces.push(new ir(T))}let V=[],W=[],A=[],I=[],F=D.length;function G(v,T,$){for(let Q of v)if(Q[0].dist(T)<le){Q.push($);return}v.push([T,$])}for(let v=0;v<this.basePlaneRotations.length;v++){let T=this.basePlaneRotations[v].rotateface(D);for(let $=0;$<T.length;$++){let Q=($+1)%T.length,J=T[$].sum(T[Q]).smul(.5);G(I,J,v)}}let P=[];for(let v=0;v<this.basePlaneRotations.length;v++){let T=this.basePlaneRotations[v].rotateface(D),$=[];for(let Q=0;Q<T.length;Q++){let J=(Q+1)%T.length,te=T[Q].sum(T[J]).smul(.5),ce=I[It(I,te)];if(v===ce[1])$.push(ce[2]);else if(v===ce[2])$.push(ce[1]);else throw Error("Could not find edge")}P.push($)}let _={},g=[];g.push(a[0][0]),_[a[0][0]]=0,g[P[0][0]]=a[0][1],_[a[0][1]]=P[0][0];for(let v of a){let T=v[0],$=_[T];if($===void 0)throw Error("Bad edge description; first edge not connected");let Q=-1;for(let J=0;J<P[$].length;J++){let te=g[P[$][J]];if(te!==void 0&&te===v[1]){Q=J;break}}if(Q<0)throw Error("First element of a net not known");for(let J=2;J<v.length;J++){if(v[J]==="")continue;let te=P[$][(J+Q-1)%F],ce=g[te];if(ce!==void 0&&ce!==v[J])throw Error("Face mismatch in net");g[te]=v[J],_[v[J]]=te}}for(let v=0;v<this.basePlaneRotations.length;v++){let T=this.basePlaneRotations[v].rotateface(D),$=f.rotateplane(this.basePlaneRotations[v]),Q=g[v];V.push([T,Q]),W.push([$,Q])}for(let v=0;v<this.basePlaneRotations.length;v++){let T=this.basePlaneRotations[v].rotateface(D),$=g[v];for(let Q=0;Q<T.length;Q++){let J=(Q+1)%T.length,te=T[Q].sum(T[J]).smul(.5),ce=(Q+2)%T.length,En=T[J].sum(T[ce]).smul(.5),Sn=It(I,te),Rn=It(I,En);G(A,T[J],[$,Rn,Sn])}}this.swizzler=new z0(V.map(v=>v[1]));let C=this.swizzler.prefixFree?"":"_",z=io[this.baseFaceCount],B=[];for(let v=0;v<this.baseFaceCount;v++)B[1<<v]=v;{let v=z.v;for(let T of v){let $=this.swizzler.splitByFaceNames(T),Q=0;for(let J of $)Q|=1<<J;B[Q]=$[0]}}{let v=z.e;for(let T of v){let $=this.swizzler.splitByFaceNames(T),Q=0;for(let J of $)Q|=1<<J;B[Q]=$[0]}}{let v=z.c;for(let T of v){let $=this.swizzler.splitByFaceNames(T),Q=1<<$[0]|1<<this.baseFaceCount;B[Q]=$[1]}}for(let v=0;v<I.length;v++){if(I[v].length!==3)throw Error(`Bad length in edge names ${I[v]}`);let T=I[v][1],$=I[v][2],Q=g[T],J=g[$],te=1<<T|1<<$;B[te]===T?Q=Q+C+J:Q=J+C+Q,I[v]=[I[v][0],Q]}for(let v=0;v<A.length;v++){let T=0;if(A[v].length<4)throw Error("Bad length in vertex names");for(let te=1;te<A[v].length;te++)T|=1<<_[A[v][te][0]];let $=B[T],Q=-1;for(let te=1;te<A[v].length;te++)$===_[A[v][te][0]]&&(Q=te);if(Q<0)throw Error("Internal error; couldn't find face name when fixing corners");let J="";for(let te=1;te<A[v].length;te++){te===1?J=A[v][Q][0]:J=J+C+A[v][Q][0];for(let ce=1;ce<A[v].length;ce++)if(A[v][Q][1]===A[v][ce][2]){Q=ce;break}}A[v]=[A[v][0],J]}this.markedFaceLookup=B,this.options.verbosity>1&&(console.log(`# Face names: ${V.map(v=>v[1]).join(" ")}`),console.log(`# Edge names: ${I.map(v=>v[1]).join(" ")}`),console.log(`# Vertex names: ${A.map(v=>v[1]).join(" ")}`));let Y=[];for(let v of W)Y.push([v[0].makenormal(),v[1],"f"]);for(let v of I)Y.push([v[0].makenormal(),v[1],"e"]);for(let v of A)Y.push([v[0].makenormal(),v[1],"v"]);this.faceNames=V,this.facePlanes=W,this.edgeNames=I,this.vertexNames=A,this.geometryNormals=Y;let ee=Y.map(v=>v[1]);this.swizzler.setGripNames(ee),this.options.verbosity>0&&console.log(`# Distances: face 1 edge ${this.edgeDistance} vertex ${this.vertexDistance}`);for(let v=0;v<k.length;v++)for(let T of this.rotations){let $=k[v].rotateplane(T),Q=!1;for(let J of this.movePlanes)if($.sameplane(J)){Q=!0;break}Q||(this.movePlanes.push($),S[v]&&this.movePlanesFiltered.push($))}let R=new bs(D),N=this.movePlanesFiltered.slice(),M=31;for(let v=0;v<N.length;v++){let T=v+Math.floor((N.length-v)*(M/65536));R=R.split(N[T]),N[T]=N[v],M=(M*1657+101)%65536}let O=R.collect([],!0);this.faces=O,this.options.verbosity>0&&console.log(`# Faces is now ${O.length}`),this.stickersPerFace=O.length;let x=[],H=O0(D);for(let v of this.rotations){let T=v.rotateface(D);H.dist(O0(T))<le&&x.push(v)}let ne=new Array(O.length),ie=[];for(let v=0;v<O.length;v++){let T=O[v].centermass();ie.push([H.dist(T),T,v])}ie.sort((v,T)=>v[0]-T[0]);for(let v=0;v<O.length;v++){let T=ie[v][2];if(!ne[T]){ne[T]=!0;for(let $ of x){let Q=O[T].rotate($),J=Q.centermass();for(let te=v+1;te<O.length&&!(ie[te][0]-ie[v][0]>le);te++){let ce=ie[te][2];if(!ne[ce]&&J.dist(ie[te][1])<le){ne[ce]=!0,O[ce]=Q;break}}}}}this.shortestEdge=1e99;for(let v of O)for(let T=0;T<v.length;T++){let $=(T+1)%v.length,Q=v.get(T).dist(v.get($));Q<this.shortestEdge&&(this.shortestEdge=Q)}this.options.verbosity>0&&console.log(`# Short edge is ${this.shortestEdge}`),i==="c"&&b&&!U&&!j&&(this.addNotationMapper="NxNxNCubeMapper",this.setReidOrSpeffzOrder=!0),i==="c"&&j&&!b&&!U&&(this.addNotationMapper="SkewbMapper"),i==="t"&&(j||b)&&!U&&(this.addNotationMapper="PyraminxOrTetraminxMapper"),i==="o"&&b&&(this.notationMapper=new $r(this.swizzler,new z0(["F","D","L","BL","R","U","BR","B"])),U||j||(this.addNotationMapper="FTOMapper")),i==="d"&&b&&(this.addNotationMapper="MegaminxMapper",this.notationMapper=new $r(this.swizzler,new z0(["U","F","L","BL","BR","R","FR","FL","DL","B","DR","D"])))}keyface(t){return this.keyface2(t.centermass())}keyface2(t){let e="",r=String.fromCharCode;for(let i of this.movePlaneSets)if(i.length>0){let o=t.dot(i[0]),n=0,s=1;for(;s*2<=i.length;)s*=2;for(;s>0;s>>=1)n+s<=i.length&&o>i[n+s-1].a&&(n+=s);if(n<47)e=e+r(33+n);else if(n<2256)e=e+r(80+Math.floor(n/47)-1)+r(33+n%47);else if(n<2256+2209*47)e=e+r(80+Math.floor((n-47)/2209-1))+r(80+Math.floor((n-47)/47)%47)+r(33+n%47);else throw Error("Too many slices for cubie encoding")}return e}keyface3(t){let e=t.centermass(),r=[];for(let i of this.movePlaneSets)if(i.length>0){let o=e.dot(i[0]),n=0,s=1;for(;s*2<=i.length;)s*=2;for(;s>0;s>>=1)n+s<=i.length&&o>i[n+s-1].a&&(n+=s);r.push(n)}return r}findface(t){let e=this.keyface2(t),r=this.faceListHash.get(e);if(r.length===1)return r[0];for(let i=0;i+1<r.length;i++){let o=this.faceListHash.get(e)[i];if(Math.abs(t.dist(this.faceCenterMass[o]))<le)return o}return r[r.length-1]}project2d(t,e,r){let i=this.faceNames[t][0],o=(e+1)%i.length,n=this.basePlanes[t],s=i[o].sub(i[e]),l=s.len();s=s.normalize();let a=s.cross(n).normalize(),d=r[1].sub(r[0]),u=d.len()/l;d=d.normalize();let y=d.b,m=d.c,h=s.smul(y).sub(a.smul(m)).smul(u),f=a.smul(y).sum(s.smul(m)).smul(u),c=new se(0,r[0].b-h.dot(i[e]),r[0].c-f.dot(i[e]),0);return[h,f,c]}upperStringToBitSet(t){let e=0;for(let r=0;r<t.length;r++)e|=1<<t.charCodeAt(r)-65;return e}allstickers(){let t="allstickers";this.faces=cs(this.basePlaneRotations,this.faces),this.options.verbosity>0&&console.log(`# Total stickers is now ${this.faces.length}`),this.faceCenterMass=new Array(this.faces.length);for(let A=0;A<this.faces.length;A++)this.faceCenterMass[A]=this.faces[A].centermass();let e=[],r=[];for(let A of this.movePlanes){let I=A.makenormal(),F=!1;for(let G of r)I.sameplane(G.makenormal())&&(F=!0);F||(r.push(I),e.push([]))}for(let A of this.movePlanesFiltered){let I=A.makenormal();for(let F=0;F<r.length;F++)if(I.sameplane(r[F])){e[F].push(A);break}}for(let A=0;A<e.length;A++){let I=e[A].map(G=>G.normalizeplane()),F=r[A];for(let G=0;G<I.length;G++)I[G].makenormal().dist(F)>le&&(I[G]=I[G].smul(-1));I.sort((G,P)=>G.a-P.a),e[A]=I}this.movePlaneSets=e,this.movePlaneNormals=r;let i=e.map(A=>A.length);this.options.verbosity>0&&console.log(`# Move plane sets: ${i}`);let o=[];for(let A=0;A<e.length;A++)o.push([]);for(let A of this.rotations){if(Math.abs(Math.abs(A.a)-1)<le)continue;let I=A.makenormal();for(let F=0;F<e.length;F++)if(I.sameplane(r[F])){o[F].push(A);break}}this.moveRotations=o;for(let A=0;A<o.length;A++){let I=o[A],F=I[0].makenormal();for(let G=0;G<I.length;G++)F.dist(I[G].makenormal())>le&&(I[G]=I[G].smul(-1));I.sort((G,P)=>G.angle()-P.angle()),o[A][0].dot(r[A])<0&&I.reverse()}let n=o.map(A=>1+A.length);this.movesetorders=n;let s=[],l="?";for(let A=0;A<e.length;A++){let I=r[A],F=null,G=null;for(let P of this.geometryNormals){let _=I.dot(P[0]);Math.abs(_-1)<le?(G=[P[1],P[2]],l=P[2]):Math.abs(_+1)<le&&(F=[P[1],P[2]],l=P[2])}if(G===null||F===null)throw Error("Saw positive or negative sides as null");s.push([G[0],G[1],F[0],F[1],1+e[A].length]),this.addNotationMapper==="NxNxNCubeMapper"&&l==="f"&&(this.notationMapper=new ws(1+e[A].length),this.addNotationMapper=""),this.addNotationMapper==="SkewbMapper"&&e[0].length===1&&(this.notationMapper=new vs(this.swizzler),this.addNotationMapper=""),this.addNotationMapper==="PyraminxOrTetraminxMapper"&&(e[0].length===2&&e[0][0].a===.333333333333333&&e[0][1].a===1.66666666666667?(this.notationMapper=new Yi(this.swizzler),this.addNotationMapper=""):(this.notationMapper=new Zi(this.swizzler),this.addNotationMapper="")),this.addNotationMapper==="MegaminxMapper"&&l==="f"&&(1+e[A].length===3&&(this.notationMapper=new Rs(this.notationMapper)),this.addNotationMapper=""),this.addNotationMapper==="FTOMapper"&&l==="f"&&(1+e[A].length===3&&(this.notationMapper=new Ss(this.notationMapper,this.swizzler)),this.addNotationMapper="")}this.movesetgeos=s;let a=new Map,d=this.faces;for(let A=0;A<d.length;A++){let I=d[A],F=this.keyface(I);if(!a.get(F))a.set(F,[A]);else{let G=a.get(F);if(G.push(A),G.length===this.baseFaceCount){this.options.verbosity>0&&console.log("# Splitting core.");for(let P=0;P<G.length;P++){let _=`${F} ${P}`;a.set(_,[G[P]])}}}}this.faceListHash=a,this.options.verbosity>0&&console.log(`# Cubies: ${a.size}`);let u=[],y=[],m=[];for(let A of a.values())if(A.length!==this.baseFaceCount){if(A.length>1){let I=A.map(g=>d[g].centermass()),F=O0(I);for(let g=0;A.length>2;g++){let C=!1;for(let z=0;z<A.length;z++){let B=(z+1)%A.length;if(F.dot(I[z].cross(I[B]))<0){let Y=I[z];I[z]=I[B],I[B]=Y;let ee=A[z];A[z]=A[B],A[B]=ee,C=!0}}if(!C)break;if(g>1e3)throw Error("Bad epsilon math; too close to border")}let G=0;for(let g of A)G|=1<<Math.floor(g/this.stickersPerFace);let P=this.markedFaceLookup[G],_=-1;for(let g=0;g<A.length;g++)Math.floor(A[g]/this.stickersPerFace)===P&&(_=g);if(_<0)throw Error("Could not find marked face in list");if(_!==0){let g=A.slice();for(let C=0;C<A.length;C++)A[C]=g[(_+C)%A.length]}}for(let I=0;I<A.length;I++){let F=A[I];y[F]=u.length,m[F]=I}u.push(A)}this.cubies=u,this.faceToCubie=y,this.faceToCubieOrd=m;let h=["?","CENTERS","EDGES","CORNERS","C4RNER","C5RNER"],f=[],c=[0,0,0,0,0,0],E=[],D=[],k=0,S=[],b=[],U=[],j=[],V=A=>u[A].map(I=>this.getfaceindex(I)).join(" "),W=[];for(let A=0;A<u.length;A++){let I=u[A];if(I.length===0||D[A])continue;let F={},G=0;U.push(0),W.push([]);let P=I.length,_=c[P]++,g=h[P];(g===void 0||P===this.baseFaceCount)&&(g="CORE"),g=g+(_===0?"":_+1),f[k]=g,E[k]=P;let C=[A],z=0;for(D[A]=!0;z<C.length;){let B=C[z++],Y=V(B);if((I.length>1||F[Y]===void 0)&&(F[Y]=G++),j[B]=F[Y],S[B]=k,W[k].push(B),b[B]=U[k]++,C.length<this.rotations.length){let ee=this.faceCenterMass[u[B][0]];for(let R of o){let N=this.faceToCubie[this.findface(ee.rotatepoint(R[0]))];D[N]||(C.push(N),D[N]=!0)}}}k++}if(this.setReidOrSpeffzOrder&&4<=this.stickersPerFace){let A=[["UF","UR","UB","UL","DF","DR","DB","DL","FR","FL","BR","BL"],["UFR","URB","UBL","ULF","DRF","DFL","DLB","DBR"],["U","L","F","R","B","D"]],I=["U","L","F","R","B","D"],F=["UBL","URB","UFR","ULF","UBL","ULF","DFL","DLB","ULF","UFR","DRF","DFL","UFR","URB","DBR","DRF","URB","UBL","DLB","DBR","DFL","DRF","DBR","DLB"],G={};for(let z of A)for(let B=0;B<z.length;B++)G[this.upperStringToBitSet(z[B])]=B;let P={},_={},g=[],C=[-1,0,1,0,2,-1,1,-1,3,3,-1,-1,2,-1,-1,-1];if(this.stickersPerFace>9){for(let z of this.vertexNames)P[this.upperStringToBitSet(z[1])]=z[0];for(let z=0;z<6;z++)_[I[z]]=z;for(let z of F)g.push(P[this.upperStringToBitSet(z)])}for(let z of W)for(let B of z)if(u[B].length===3||this.stickersPerFace<=9){let Y=0;for(let ee of u[B])Y|=1<<this.faceNames[this.getfaceindex(ee)][1].charCodeAt(0)-65;b[B]=G[Y]}else if(u[B].length<=2){let Y=[];for(let ee=0;ee<u[B].length;ee++){let R=u[B][ee],N=_[this.faceNames[this.getfaceindex(R)][1]],M=1e20,O=this.faces[R].centermass(),x=0;for(let H=0;H<4;H++){let ne=O.dist(g[4*N+H]);ne+le<M?(M=ne,x=1<<H):ne<M+le&&(x|=1<<H)}if(x=C[x],x>=0){let H=4*N+x;Y.push([H,F[H]])}}if(Y.length>0){if(u[B].length===1)b[B]=Y[0][0];else if(Y.length===2&&Y[0][1]===Y[1][1]){let ee=0,R=I[Y[0][0]>>2],N=I[Y[1][0]>>2],M=Y[0][1];for(;ee<3&&(R===M.charAt(ee)||N===M.charAt(ee));)ee++;if(ee===3)throw Error("Internal error (2) in Speffz");if(ee=(ee+1)%3,R===M.charAt(ee))b[B]=Y[0][0];else if(N===M.charAt(ee))b[B]=Y[1][0];else throw console.log(R,N,M,ee,Y),Error("Internal error (3) in Speffz")}}}}if(this.cubieSetNums=S,this.cubieOrdNums=b,this.cubieSetNames=f,this.cubieOrbitSizes=U,this.orbitOrientations=E,this.cubieValueMap=j,this.cubieSetCubies=W,this.options.fixedPieceType!==null){for(let A=0;A<u.length;A++)if(this.options.fixedPieceType==="v"&&u[A].length>2||this.options.fixedPieceType==="e"&&u[A].length===2||this.options.fixedPieceType==="f"&&u[A].length===1){this.fixedCubie=A;break}if(this.fixedCubie<0)throw Error(`Could not find a cubie of type ${this.options.fixedPieceType} to fix.`)}this.options.verbosity>0&&console.log(`# Cubie orbit sizes ${U}`)}unswizzle(t){let e=this.notationMapper.notationToInternal(t);return e===null?null:e.modified({family:this.swizzler.unswizzle(e.family)})}stringToBlockMove(t){let e=/^(([0-9]+)-)?([0-9]+)?([^0-9]+)([0-9]+'?)?$/,r=t.match(e);if(r===null)throw Error(`Bad move passed ${t}`);let i=r[4],o,n;if(r[2]!==void 0){if(r[3]===void 0)throw Error("Missing second number in range");o=parseInt(r[2],10)}r[3]!==void 0&&(n=parseInt(r[3],10));let s="1",l=1;return r[5]!==void 0&&(s=r[5],s[0]==="'"&&(s=`-${s.substring(1)}`),l=parseInt(s,10)),new p(new Z(i,n,o),l)}parseMove(t){let e=this.notationMapper.notationToInternal(t);if(e===null)throw Error(`Bad move ${t.family}`);t=e;let r=t.family,i=!1;if(r.endsWith("v")&&r[0]<="Z"){if(t.innerLayer!==void 0||t.outerLayer!==void 0)throw Error("Cannot use a prefix with full cube rotations");r=r.slice(0,-1),i=!0}r.endsWith("w")&&r[0]<="Z"&&(r=r.slice(0,-1).toLowerCase());let o,n=-1,s=this.swizzler.unswizzle(r),l=!1;for(let y=0;y<this.movesetgeos.length;y++){let m=this.movesetgeos[y];s===m[0]&&(l=!0,o=m,n=y),s===m[2]&&(l=!1,o=m,n=y)}let a=1,d=1;if(r.toUpperCase()!==r&&(d=2),o===void 0)throw Error(`Bad grip in move ${t.family}`);t.outerLayer!==void 0&&(a=t.outerLayer),t.innerLayer!==void 0&&(t.outerLayer===void 0?(d=t.innerLayer,r<="Z"?a=d:a=1):d=t.innerLayer),a--,d--;let u=this.movePlaneSets;if(i&&(a=0,d=u[n].length),a<0||a>u[n].length||d<0||d>u[n].length)throw Error(`Bad slice spec ${a} ${d} vs ${u[n].length}`);if(!Ns&&a===0&&d===u[n].length&&!i)throw Error("! full puzzle rotations must be specified with v suffix.");return[void 0,n,a,d,l,t.amount]}parsemove(t){let e=this.parseMove(this.stringToBlockMove(t));return e[0]=t,e}genperms(){let t="genperms";if(this.cmovesBySlice.length>0)return;let e=[];if(this.options.orientCenters){for(let r=0;r<this.cubies.length;r++)if(this.cubies[r].length===1){let i=this.cubies[r][0],o=this.getfaceindex(i),n=this.baseFaces[o].centermass();if(n.dist(this.faceCenterMass[i])<le){let s=1<<o|1<<this.baseFaceCount,l=this.markedFaceLookup[s],a=this.basePlanes[l].makenormal(),d=-1,u=-1;for(let h=0;h<this.faces[i].length;h++){let f=this.faces[i].get(h),c=a.dot(f.sub(n));c>d&&(d=c,u=h)}let y=(u+1)%this.faces[i].length;if(Math.abs(a.dot(this.faces[i].get(y).sub(n))-d)<le&&(u=y),u!==0){let h=[];for(let f=0;f<this.faces[i].length;f++)h.push(this.faces[i].get((f+u)%this.faces[i].length));this.faces[i]=new ir(h)}let m=this.baseFaces[o].length;for(let h=1;h<m;h++)this.cubies[r].push(this.cubies[r][h-1]);this.duplicatedFaces[i]=m,this.duplicatedCubies[r]=m,this.orbitOrientations[this.cubieSetNums[r]]=m}}}for(let r=0;r<this.movePlaneSets.length;r++){let i=this.movePlaneSets[r],o=[],n=[i.length+1,0],s=1;for(;s*2<=i.length;)s*=2;for(let d=0;d<this.faces.length;d++){let u=0;if(i.length>0){let y=this.faceCenterMass[d].dot(i[0]);for(let m=s;m>0;m>>=1)u+m<=i.length&&y>i[u+m-1].a&&(u+=m);u=i.length-u}for(o.push(u);n.length<=u;)n.push(0);n[u]++}let l=new Array(n.length);for(let d=0;d<n.length;d++)l[d]=[];let a=[];for(let d=0;d<this.faces.length;d++){if(o[d]<0)continue;let u=[this.faceToCubie[d],this.faceToCubieOrd[d]],y=this.faceCenterMass[d],m=y,h=d,f=o[h];for(;;){o[h]=-1;let c=y.rotatepoint(this.moveRotations[r][0]);if(c.dist(m)<le)break;h=this.findface(c),u.push(this.faceToCubie[h],this.faceToCubieOrd[h]),y=c}if(u.length>2&&this.options.orientCenters&&(this.cubies[u[0]].length===1||this.duplicatedCubies[u[0]]>1)&&this.faceCenterMass[d].dist(this.baseFaces[this.getfaceindex(d)].centermass())<le){let c=this.faces[this.cubies[u[0]][0]];for(let E=0;E<u.length;E+=2){let D=this.faces[this.cubies[u[E]][0]],k=-1;for(let S=0;S<c.length;S++)if(D.get(S).dist(c.get(0))<le){k=S;break}if(k<0)throw Error("Couldn't find rotation of center faces; ignoring for now.");u[E+1]=k,c=c.rotate(this.moveRotations[r][0])}}if(u.length===2&&this.options.orientCenters){let c=this.faceCenterMass[d].dot(this.movePlaneNormals[r]);for(let E=1;E<this.movesetorders[r];E++)c>0?u.push(u[0],E):u.push(u[0],(this.movesetorders[r]-E)%this.movesetorders[r])}if(u.length>2&&!a[u[0]]){if(u.length!==2*this.movesetorders[r])throw Error("Bad length in perm gen");for(let c of u)l[f].push(c)}for(let c=0;c<u.length;c+=2)a[u[c]]=!0}for(let d=0;d<l.length;d++)l[d]=l[d].slice();e.push(l)}if(this.cmovesBySlice=e,this.options.moveList){let r=[];for(let i of this.options.moveList)r.push(this.parsemove(i));this.parsedMoveList=r}this.faceListHash.clear(),this.faceCenterMass=[]}getboundarygeometry(){return{baseplanes:this.basePlanes,facenames:this.faceNames,faceplanes:this.facePlanes,vertexnames:this.vertexNames,edgenames:this.edgeNames,geonormals:this.geometryNormals}}getmovesets(t){let e=this.movePlaneSets[t].length,r=[];if(this.parsedMoveList!==void 0)for(let i of this.parsedMoveList)i[1]===t&&(i[4]?r.push([i[2],i[3]]):r.push([e-i[3],e-i[2]]),r.push(i[5]));else{let i=this.movesetgeos[t],o=i[1]!==i[3];if(this.options.vertexMoves&&o&&!this.options.allMoves){if(i[1]!==i[3])for(let n=0;n<e;n++)i[1]!=="v"?(this.options.outerBlockMoves?r.push([n+1,e]):r.push([n+1,n+1]),r.push(1)):(this.options.outerBlockMoves?r.push([0,n]):r.push([n,n]),r.push(1))}else for(let n=0;n<=e;n++)!this.options.allMoves&&n+n===e||(this.options.outerBlockMoves?n+n>e?r.push([n,e]):r.push([0,n]):r.push([n,n]),r.push(1))}if(this.fixedCubie>=0){let i=this.keyface3(this.faces[this.cubies[this.fixedCubie][0]])[t],o=[];for(let n=0;n<r.length;n+=2){let s=r[n];if(i>=s[0]&&i<=s[1])if(s[0]===0)s=[s[1]+1,e];else if(e===s[1])s=[0,s[0]-1];else throw Error("fixed cubie option would disconnect move");let l=!1;for(let a=0;a<o.length;a+=2)if(o[a][0]===s[0]&&o[a][1]===s[1]&&o[a+1]===r[n+1]){l=!0;break}l||(o.push(s),o.push(r[n+1]))}r=o}return r}graybyori(t){let e=this.cubies[t].length;return this.duplicatedCubies[t]&&(e=1),e===1&&(this.options.grayCenters||!this.options.includeCenterOrbits)||e===2&&(this.options.grayEdges||!this.options.includeEdgeOrbits)||e>2&&(this.options.grayCorners||!this.options.includeCornerOrbits)}skipbyori(t){let e=this.cubies[t].length;return this.duplicatedCubies[t]&&(e=1),e===1&&!this.options.includeCenterOrbits||e===2&&!this.options.includeEdgeOrbits||e>2&&!this.options.includeCornerOrbits}skipcubie(t){return this.skipbyori(t)}header(t){return`${t+ks}
${t}
`}writegap(){let t=this.getOrbitsDef(!1),e=[],r=[];for(let o=0;o<t.moveops.length;o++){let n=t.movenames[o];t.forcenames[o]||(n=`M_${t0(this.notationMapper,n)}`),n=`M_${n}`;let s=!1;n[n.length-1]==="'"&&(n=n.substring(0,n.length-1),s=!0),r.push(n),s?e.push(`${n}:=${t.moveops[o].toPerm().inv().toGap()};`):e.push(`${n}:=${t.moveops[o].toPerm().toGap()};`)}e.push("Gen:=["),e.push(r.join(",")),e.push("];");let i=t.solved.identicalPieces();return e.push(`ip:=[${i.map(o=>`[${o.map(n=>n+1).join(",")}]`).join(",")}];`),e.push("# Size(Group(Gen));"),e.push("# Size(Stabilizer(Group(Gen), ip, OnTuplesSets));"),e.push(""),this.header("# ")+e.join(`
`)}writemathematica(){let t=this.getOrbitsDef(!1),e=[],r=[];e.push(`(* ${this.header("").trim()} *)`);for(let i=0;i<t.moveops.length;i++){let o=`m${t0(this.notationMapper,t.movenames[i])}`,n=!1;o[o.length-1]==="'"&&(o=o.substring(0,o.length-1),n=!0),r.push(o),n?e.push(`${o}=${t.moveops[i].toPerm().inv().toMathematica()};`):e.push(`${o}=${t.moveops[i].toPerm().toMathematica()};`)}return e.push(`gen={${r.join(",")}};`),e.join(`
`)}writeksolve(t="PuzzleGeometryPuzzle"){let e=this.getOrbitsDef(!1);return this.header("# ")+e.toKsolve(t,this.notationMapper).join(`
`)}getKPuzzleDefinition(t=!0,e=!0){let i=this.getOrbitsDef(t,e).toKPuzzleDefinition(e);if(i.experimentalPuzzleDescription=this.puzzleDescription,!i)throw Error("Missing definition!");return i}getMoveFromBits(t,e,r,i,o,n){let s=[],l=[],a=[];for(let y of this.cubieOrbitSizes)l.push(Pe(y)),a.push(He(y));for(let y=t[0];y<=t[1];y++){let m=i[y];for(let h=0;h<m.length;h+=2*n){let f=m.slice(h,h+2*n),c=this.cubieSetNums[f[0]];for(let k=0;k<f.length;k+=2)f[k]=this.cubieOrdNums[f[k]];let E=2,D=3;r&&(E=f.length-2,D=f.length-1),l[c]===Pe(this.cubieOrbitSizes[c])&&(l[c]=l[c].slice(),this.orbitOrientations[c]>1&&!this.options.fixedOrientation&&(a[c]=a[c].slice()));for(let k=0;k<f.length;k+=2)l[c][f[(k+E)%f.length]]=f[k],this.orbitOrientations[c]>1&&!this.options.fixedOrientation&&(a[c][f[k]]=(f[(k+D)%f.length]-f[(k+1)%f.length]+2*this.orbitOrientations[c])%this.orbitOrientations[c])}}let d=new Qe(Pe(24),He(24),1);for(let y=0;y<this.cubieSetNames.length;y++)if(!(o&&!o[y]))if(this.orbitOrientations[y]===1||this.options.fixedOrientation)l[y]===Pe(d.perm.length)?(l[y]!==d.perm&&(d=new Qe(l[y],a[y],1)),s.push(d)):s.push(new Qe(l[y],a[y],1));else{let m=new Array(a[y].length);for(let h=0;h<l[y].length;h++)m[h]=a[y][l[y][h]];s.push(new Qe(l[y],m,this.orbitOrientations[y]))}let u=new vr(s);return e!==1&&(u=u.mulScalar(e)),u}omitSet(t){for(let e of this.options.excludeOrbits)if(e===t)return!0;return!1}diffmvsets(t,e,r,i){for(let o=0;o<t.length;o+=2){let n=!1;for(let s=0;!n&&s<e.length;s+=2)i?t[o][0]+e[s][1]===r&&t[o][1]+e[s][0]===r&&t[o+1]===e[s+1]&&(n=!0):t[o][0]===e[s][0]&&t[o][1]===e[s][1]&&t[o+1]===e[s+1]&&(n=!0);if(!n)return!0}return!1}getOrbitsDef(t,e=!0){let r=[];if(t)for(let f=0;f<this.cubieSetNames.length;f++)r.push(1);let i=[],o=[],n=[],s=[];for(let f=0;f<this.movePlaneSets.length;f++){let c=this.getmovesets(f);n.push(c),this.options.addRotations?s.push(1):s.push(0)}let l=[];for(let f=0;f<this.movePlaneSets.length;f++){let c=this.movePlaneSets[f].length,E=!1,D=n[f];for(let k=0;k<D.length;k+=2)D[k][0]===0&&D[k][1]===c&&(E=!0);l[f]=E}if(this.options.addRotations&&(this.options.moveList||this.options.fixedPieceType!==null)){for(let f=0;f<this.moveRotations.length;f++)s[f]=0;for(let f=0;f<this.movePlaneSets.length;f++){if(l[f]){s[f]=3;continue}for(let c=0;c<this.moveRotations.length;c++){let E=this.movePlaneNormals[f];for(let D=1;D*2<=this.movesetorders[c];D++){if(E=E.rotatepoint(this.moveRotations[c][0]),s[c]&D)continue;let k=-1,S=!1;for(let U=0;U<this.movePlaneNormals.length;U++)if(E.dist(this.movePlaneNormals[U])<le){k=U;break}else if(E.dist(this.movePlaneNormals[U].smul(-1))<le){k=U,S=!0;break}if(k<0)throw Error("Could not find rotation");let b=n[k];(b.length!==n[f].length||this.movePlaneSets[f].length!==this.movePlaneSets[k].length||this.diffmvsets(b,n[f],this.movePlaneSets[k].length,S))&&(s[c]|=D)}}}for(let f=0;f<this.moveRotations.length;f++)if(s[f]===0)s[f]=1;else if(s[f]===1)this.movesetorders[f]>3?s[f]=2:s[f]=0;else if(s[f]===3)s[f]=0;else throw Error("Impossible addrot val")}for(let f=0;f<this.movePlaneSets.length;f++)s[f]!==0&&!l[f]&&(n[f].push([0,this.movePlaneSets[f].length]),n[f].push(s[f]));for(let f=0;f<this.movePlaneSets.length;f++){let c=n[f],E=this.movesetorders[f];for(let S=0;S<c.length;S+=2)for(let b=0;b<S;b+=2)if(c[S][0]===c[b][0]&&c[S][1]===c[b][1])throw Error("Redundant moves in moveset.");let D=[];for(let S=0;S<c.length;S+=2)for(let b=c[S][0];b<=c[S][1];b++)D[b]=1;let k=this.cmovesBySlice[f];for(let S=0;S<k.length;S++){if(D[S]!==1)continue;let b=k[S];for(let U=0;U<b.length;U+=2*E){if(this.skipcubie(b[U]))continue;let j=this.cubieSetNums[b[U]];r[j]=1}}}for(let f=0;f<this.cubieSetNames.length;f++)if(r[f]){if(this.omitSet(this.cubieSetNames[f])){r[f]=0;continue}i.push(this.cubieSetNames[f]),o.push(new rr(this.cubieOrbitSizes[f],this.options.fixedOrientation?1:this.orbitOrientations[f]))}let a=[];for(let f=0;f<this.cubieSetNames.length;f++){if(!r[f]||this.omitSet(this.cubieSetNames[f]))continue;let c=Array(this.cubieOrbitSizes[f]).fill(-1),E=[];for(let D=0;D<this.cubieOrbitSizes[f];D++){if(t)c[D]=D;else{let k=this.cubieSetCubies[f][D];c[this.cubieOrdNums[k]]=this.cubieValueMap[k]}E.push(0)}a.push(new Qe(c,E,this.options.fixedOrientation?1:this.orbitOrientations[f]))}let d=[],u=[],y=[],m=[];if(e)for(let f=0;f<this.movePlaneSets.length;f++){let E=this.movePlaneSets[f].length,D=n[f],k=this.movesetgeos[f];for(let S=0;S<D.length;S+=2){let b=D[S],U,j=!1;if(this.parsedMoveList!==void 0)for(let W of this.parsedMoveList){if(W[1]!==f)continue;let A=[];W[4]?A=[W[2],W[3]]:A=[E-W[3],E-W[2]],A[0]===b[0]&&A[1]===b[1]&&(U=W[0],j=!W[4])}if(U)d.push(U),u.push(!0);else{let W=ms(k,b,E);j=W[1];let A=W[0];D[S+1]===1?d.push(A):d.push(A+D[S+1]),u.push(!1)}m.push(b[0]===0&&b[1]===E);let V=this.getMoveFromBits(b,D[S+1],j,this.cmovesBySlice[f],r,this.movesetorders[f]);y.push(V)}}let h=new to(i,o,new Dr(a),d,y,m,u);return this.options.optimizeOrbits&&(h=h.optimize()),this.options.scrambleAmount!==0&&h.scramble(this.options.scrambleAmount),h}getScramble(t=0){let e=this.getOrbitsDef(!1);return e.toKTransformationData(e.getScrambleTransformation(t))}getMovesAsPerms(){return this.getOrbitsDef(!1).moveops.map(t=>t.toPerm())}showcanon(t){rs(this.getOrbitsDef(!1),t)}getsolved(){let t=[];for(let e=0;e<this.baseFaceCount;e++)for(let r=0;r<this.stickersPerFace;r++)t.push(e);return new Ct(t)}getOrientationRotation(t){let[e,[r,i,o]]=t[0],n=new se(0,r,-i,o),[s,[l,a,d]]=t[1],u=new se(0,l,-a,d),y=null,m=null,h=this.swizzler.unswizzle(e),f=this.swizzler.unswizzle(s);for(let k of this.geometryNormals)h===k[1]&&(y=k[0]),f===k[1]&&(m=k[0]);if(!y)throw Error(`Could not find feature ${e}`);if(!m)throw Error(`Could not find feature ${s}`);let c=y.pointrotation(n);return m.rotatepoint(c).unproject(n).pointrotation(u.unproject(n)).mul(c)}getInitial3DRotation(){let t=this.baseFaceCount,e=null;if(this.options.puzzleOrientation?e=this.options.puzzleOrientation:this.options.puzzleOrientations&&(e=this.options.puzzleOrientations[t]),e||(e=us()[t]),!e)throw Error("No default orientation?");return this.getOrientationRotation(e)}generate2dmapping(t=800,e=500,r=10,i=!1,o=.92){t-=2*r,e-=2*r;function n(G,P){let _=G[1][0]-G[0][0],g=G[1][1]-G[0][1],C=2*Math.PI/P,z=Math.cos(C),B=Math.sin(C);for(let Y=2;Y<P;Y++){let ee=_*z+g*B;g=g*z-_*B,_=ee,G.push([G[Y-1][0]+_,G[Y-1][1]+g])}}this.genperms();let a=this.getboundarygeometry().facenames[0][0].length,d=this.net;if(d===null)throw Error("No net?");let u={},y=0,m=0,h=1,f=0;u[d[0][0]]=[[1,0],[0,0]],n(u[d[0][0]],a);for(let G of d){let P=G[0];if(!u[P])throw Error("Bad edge description; first edge not connected.");for(let _=1;_<G.length;_++){let g=G[_];g===""||u[g]||(u[g]=[u[P][_%a],u[P][(_+a-1)%a]],n(u[g],a))}}for(let G in u){let P=u[G];for(let _ of P)y=Math.min(y,_[0]),h=Math.max(h,_[0]),m=Math.min(m,_[1]),f=Math.max(f,_[1])}let c=Math.min(t/(h-y),e/(f-m)),E=.5*(t-c*(h+y)),D=.5*(e-c*(f+m)),k={},S=this.getboundarygeometry(),b={},U=[[c+E,D],[E,D]];b[d[0][0]]=U,n(b[d[0][0]],a),k[this.faceNames[0][1]]=this.project2d(0,0,[new se(0,U[0][0],U[0][1],0),new se(0,U[1][0],U[1][1],0)]);let j=[];j[0]=0;for(let G of d){let P=G[0];if(!b[P])throw Error("Bad edge description; first edge not connected.");let _=-1;for(let C=0;C<S.facenames.length;C++)if(P===S.facenames[C][1]){_=C;break}if(_<0)throw Error(`Could not find first face name ${P}`);let g=S.facenames[_][0];for(let C=1;C<G.length;C++){let z=G[C];if(z===""||b[z])continue;b[z]=[b[P][C%a],b[P][(C+a-1)%a]],n(b[z],a);let B=j[_],Y=g[(B+C)%a].sum(g[(B+C+a-1)%a]).smul(.5),ee=It(S.edgenames,Y),R=S.edgenames[ee][1],N=gs(R,this.faceNames),M=N[P===N[0]?1:0],O=-1;for(let H=0;H<S.facenames.length;H++)if(M===S.facenames[H][1]){O=H;break}if(O<0)throw Error("Could not find second face name");let x=S.facenames[O][0];for(let H=0;H<x.length;H++)if(x[H].sum(x[(H+1)%a]).smul(.5).dist(Y)<=le){let ie=b[P][(C+a-1)%a],v=b[P][C%a];j[O]=H,k[M]=this.project2d(O,H,[new se(0,v[0],v[1],0),new se(0,ie[0],ie[1],0)]);break}}}let V=0,W=0,A=this.getInitial3DRotation();for(let G of this.faces){i&&(G=G.rotate(A));for(let P=0;P<G.length;P++)V=Math.max(V,Math.abs(G.get(P).b)),W=Math.max(W,Math.abs(G.get(P).c))}let I=Math.min(e/W/2,(t-r)/V/4);return(G,P)=>{if(i){P=P.rotatepoint(A);let _=.5*r+.25*t,g=this.basePlanes[G].rotateplane(A).d<0?1:-1;return[r+t*.5+g*(_-P.b*I),r+e*.5+P.c*I]}else{let _=k[this.faceNames[G][1]];return[r+o*P.dot(_[0])+_[2].b,r+e-o*P.dot(_[1])-_[2].c]}}}generatesvg(t=800,e=500,r=10,i=!1){let o=this.generate2dmapping(t,e,r,i);function n(y,m,h){return`<polygon id="${y}" class="sticker" style="fill: ${h}" points="${m.map(f=>`${f[0]} ${f[1]}`).join(" ")}"/>
`}let s=this.getsolved(),l=[],a=[];for(let y=0;y<this.baseFaceCount;y++)l[y]=this.colors[this.faceNames[y][1]];for(let y=0;y<this.faces.length;y++){let m=this.faces[y],h=Math.floor(y/this.stickersPerFace),f=[];for(let c=0;c<m.length;c++)f.push(o(h,m.get(c)));a.push(f)}let d=[];for(let y=0;y<this.baseFaceCount;y++){d.push("<g>"),d.push(`<title>${this.faceNames[y][1]}</title>
`);for(let m=0;m<this.stickersPerFace;m++){let h=y*this.stickersPerFace+m,f=this.faceToCubie[h],c=this.faceToCubieOrd[h],E=this.cubieSetNums[f],D=this.cubieOrdNums[f],k=this.graybyori(f)?"#808080":l[s.p[h]],S=`${this.cubieSetNames[E]}-l${D}-o${c}`;if(d.push(n(S,a[h],k)),this.duplicatedFaces[h])for(let b=1;b<this.duplicatedFaces[h];b++)S=`${this.cubieSetNames[E]}-l${D}-o${b}`,d.push(n(S,a[h],k))}d.push("</g>")}return`<svg id="svg" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 800 500">
<style type="text/css"><![CDATA[.sticker { stroke: #000000; stroke-width: 1px; }]]></style>
${d.join("")}</svg>`}get3d(t){let e=[],r=this.getInitial3DRotation(),i=[],o=.52*this.baseFaces[0].get(0).len();for(let a=0;a<this.baseFaces.length;a++){let d=this.baseFaces[a].rotate(r),u=this.faceNames[a][1];i.push({coords:_0(d,o),name:u})}for(let a=0;a<this.faces.length;a++){let d=Math.floor(a/this.stickersPerFace),u=this.faceToCubie[a],y=this.faceToCubieOrd[a],m=this.cubieSetNums[u],h=this.cubieOrdNums[u],f=this.graybyori(u)?t?.darkIgnoredOrbits?"#222222":"#808080":this.colors[this.faceNames[d][1]];t?.stickerColors&&(f=t.stickerColors[a]);let c=this.faces[a].rotate(r);e.push({coords:_0(c,o),color:f,orbit:this.cubieSetNames[m],ord:h,ori:y,face:d});let E=c;if(this.duplicatedFaces[a]){let D=E.length/this.duplicatedFaces[a];for(let k=1;k<this.duplicatedFaces[a];k++){for(let S=0;S<D;S++)E=E.rotateforward();e.push({coords:_0(E,o),color:f,orbit:this.cubieSetNames[m],ord:h,ori:k,face:d,isDup:!0})}}}let n=[];for(let a=0;a<this.movesetgeos.length;a++){let d=this.movesetgeos[a],u=this.movesetorders[a];for(let y of this.geometryNormals)d[0]===y[1]&&d[1]===y[2]&&(n.push({coordinates:Wt(y[0].rotatepoint(r),1),quantumMove:new p(d[0]),order:u}),n.push({coordinates:Wt(y[0].rotatepoint(r).smul(-1),1),quantumMove:new p(d[2]),order:u}))}let s=this.generate2dmapping(2880,2160,0,!1,1),l=(()=>{let a=r.invrot();return(d,u)=>{let y=new se(0,u[0]*o,-u[1]*o,u[2]*o);y=y.rotatepoint(a);let m=s(d,y);return m[0]/=2880,m[1]=1-m[1]/2160,m}})().bind(this);return{stickers:e,faces:i,axis:n,unswizzle:this.unswizzle.bind(this),notationMapper:this.notationMapper,textureMapper:{getuv:l}}}getGeoNormal(t){let e=this.getInitial3DRotation(),r=this.swizzler.unswizzle(t);for(let i of this.geometryNormals)if(r===i[1]){let o=Wt(i[0].rotatepoint(e),1);return Math.abs(o[0])<le&&Math.abs(o[2])<le&&(o[0]=0,o[2]=1e-6),o}}getfaceindex(t){let e=this.stickersPerFace;return Math.floor(t/e)}textForTwizzleExplorer(){return`Faces ${this.basePlaneRotations.length}
Stickers per face ${this.stickersPerFace}
Short edge ${this.shortestEdge}
Cubies ${this.cubies.length}
Edge distance ${this.edgeDistance}
Vertex distance ${this.vertexDistance}`}writeSchreierSims(t){let r=this.getOrbitsDef(!1).reassemblySize();t(`Reassembly size is ${r}`);let i=$i(this.getMovesAsPerms(),t),o=r/i;t(`Ratio is ${o}`)}},xs=class{constructor(t,e){L(this,"orbitNames");this.pg=t,this.orbitNames=e.orbitnames}lookupMove(t){let e=this.pg.parseMove(t);if(this.pg.parsedMoveList){let n=!1;for(let s of this.pg.parsedMoveList)s[1]===e[1]&&s[2]===e[2]&&s[3]===e[3]&&s[4]===e[4]&&(n=!0);if(!n)return null}let r=[e[2],e[3]];if(!e[4]){let n=this.pg.movePlaneSets[e[1]].length;r=[n-e[3],n-e[2]]}let i=this.pg.getMoveFromBits(r,e[5],!e[4],this.pg.cmovesBySlice[e[1]],void 0,this.pg.movesetorders[e[1]]);return to.transformToKTransformationData(this.orbitNames,i)}remapKPuzzleDefinition(t){return Jn(t,this.pg.notationMapper)}},Ls=class{constructor(t={}){L(this,"verbosity",0);L(this,"allMoves",!1);L(this,"outerBlockMoves",!1);L(this,"vertexMoves",!1);L(this,"addRotations",!1);L(this,"moveList",null);L(this,"fixedOrientation",!1);L(this,"fixedPieceType",null);L(this,"orientCenters",!1);L(this,"includeCornerOrbits",!0);L(this,"includeCenterOrbits",!0);L(this,"includeEdgeOrbits",!0);L(this,"excludeOrbits",[]);L(this,"optimizeOrbits",!1);L(this,"grayCorners",!1);L(this,"grayCenters",!1);L(this,"grayEdges",!1);L(this,"puzzleOrientation",null);L(this,"puzzleOrientations",null);L(this,"scrambleAmount",0);Object.assign(this,t)}},S0=_t(()=>{var t;ot(),qi={U:"frl",L:"fld",R:"fdr",B:"dlr",u:"FRL",l:"FLD",r:"FDR",b:"DLR",Uv:"FRLv",Lv:"FLDv",Rv:"FDRv",Bv:"DLRv",D:"D",F:"F",BL:"L",BR:"R"},Hr={U:"FRL",L:"FLD",R:"FDR",B:"DLR",u:"frl",l:"fld",r:"fdr",b:"dlr",Uv:"FRLv",Lv:"FLDv",Rv:"FDRv",Bv:"DLRv",D:"D",F:"F",BL:"L",BR:"R",d:"d",f:"f",bl:"l",br:"r"},q0={U:"FRL",L:"FLD",R:"FDR",B:"DLR"},Y0=new Z("y"),Z0=new Z("Dv"),Zi=class extends Yi{constructor(r){super(r);L(this,"wcaHack",!0);this.map=Hr}},J0={U:"UBL",UL:"ULF",F:"UFR",UR:"URB",B:"DBL",D:"DFR",L:"DLF",R:"DRB",Uv:"UBLv",ULv:"ULFv",Fv:"UFRv",URv:"URBv",Bv:"DBLv",Dv:"DFRv",Lv:"DLFv",Rv:"DRBv"},Kt=new Z("x"),X0=new Z("Rv"),Ji=new Z("Lv"),jt=new Z("y"),er=new Z("Uv"),Xi=new Z("Dv"),Vt=new Z("z"),tr=new Z("Fv"),eo=new Z("Bv"),$t=[],Ht=[],Qe=(t=class{constructor(r,i,o){this.perm=r,this.ori=i,this.orimod=o}static e(r,i){return new t(Pe(r),He(r),i)}mul(r){let i=this.perm.length,o=new Array(i);if(this.orimod===1){for(let n=0;n<i;n++)o[n]=this.perm[r.perm[n]];return new t(o,this.ori,this.orimod)}else{let n=new Array(i);for(let s=0;s<i;s++)o[s]=this.perm[r.perm[s]],n[s]=(this.ori[r.perm[s]]+r.ori[s])%this.orimod;return new t(o,n,this.orimod)}}inv(){let r=this.perm.length,i=new Array(r),o=new Array(r);for(let n=0;n<r;n++)i[this.perm[n]]=n,o[this.perm[n]]=(this.orimod-this.ori[n])%this.orimod;return new t(i,o,this.orimod)}equal(r){let i=this.perm.length;for(let o=0;o<i;o++)if(this.perm[o]!==r.perm[o]||this.ori[o]!==r.ori[o])return!1;return!0}killOri(){let r=this.perm.length;for(let i=0;i<r;i++)this.ori[i]=0;return this.orimod=1,this}toPerm(){let r=this.orimod;if(r===1)return new Ct(this.perm);let i=this.perm.length,o=new Array(i*r);for(let n=0;n<i;n++)for(let s=0;s<r;s++)o[n*r+s]=r*this.perm[n]+(this.ori[n]+s)%r;return new Ct(o)}identicalPieces(){let r=[],i=this.perm.length,o=[];for(let n=0;n<i;n++){let s=this.perm[n];if(r[s]===void 0){let l=[n];r[s]=!0;for(let a=n+1;a<i;a++)this.perm[a]===s&&l.push(a);o.push(l)}}return o}order(){return this.toPerm().order()}isIdentity(){let r=this.perm.length;if(this.perm===Pe(r)&&this.ori===He(r))return!0;for(let i=0;i<r;i++)if(this.perm[i]!==i||this.ori[i]!==0)return!1;return!0}zeroOris(){let r=this.perm.length;if(this.ori===He(r))return!0;for(let i=0;i<r;i++)if(this.ori[i]!==0)return!1;return!0}remap(r,i,o){let n=new Array(o),s=new Array(o);for(let l=0;l<o;l++)n[l]=i[this.perm[r[l]]],s[l]=this.ori[r[l]];return new t(n,s,this.orimod)}remapVS(r,i){let o=new Array(i),n=new Array(i),s=0,l=[];for(let a=0;a<i;a++){let d=this.perm[r[a]];l[d]===void 0&&(l[d]=s++),o[a]=l[d],n[a]=this.ori[r[a]]}return new t(o,n,this.orimod)}appendDefinition(r,i,o,n=!0){if(!(n&&this.isIdentity())&&(r.push(i),r.push(this.perm.map(s=>s+1).join(" ")),!this.zeroOris()))if(o){let s=new Array(this.ori.length);for(let l=0;l<s.length;l++)s[this.perm[l]]=this.ori[l];r.push(s.join(" "))}else r.push(this.ori.join(" "))}toKTransformationOrbitData(){let r=this.perm.length;return this.isIdentity()?(t.ktransformationCache[r]||(t.ktransformationCache[r]={permutation:Pe(r),orientationDelta:He(r)}),t.ktransformationCache[r]):{permutation:this.perm,orientationDelta:this.ori}}toKPatternOrbitData(){let r=this.perm.length;return{pieces:this.perm,orientation:this.ori,orientationMod:He(r)}}},L(t,"ktransformationCache",[]),t),vr=class qt extends Qr{mul(r){return new qt(this.internalMul(r))}mulScalar(r){if(r===0)return this.e();let i=this;for(r<0&&(i=i.inv(),r=-r);(r&1)===0;)i=i.mul(i),r>>=1;if(r===1)return i;let o=i,n=this.e();for(;r>0;)r&1&&(n=n.mul(o)),r>1&&(o=o.mul(o)),r>>=1;return n}inv(){return new qt(this.internalInv())}e(){return new qt(this.orbits.map(r=>Qe.e(r.perm.length,r.orimod)))}},Dr=class lo extends Qr{mul(r){return new lo(this.internalMul(r))}},E0={"2x2x2":"c f 0","3x3x3":"c f 0.333333333333333","4x4x4":"c f 0.5 f 0","5x5x5":"c f 0.6 f 0.2","6x6x6":"c f 0.666666666666667 f 0.333333333333333 f 0","7x7x7":"c f 0.714285714285714 f 0.428571428571429 f 0.142857142857143","8x8x8":"c f 0.75 f 0.5 f 0.25 f 0","9x9x9":"c f 0.777777777777778 f 0.555555555555556 f 0.333333333333333 f 0.111111111111111","10x10x10":"c f 0.8 f 0.6 f 0.4 f 0.2 f 0","11x11x11":"c f 0.818181818181818 f 0.636363636363636 f 0.454545454545455 f 0.272727272727273 f 0.0909090909090909","12x12x12":"c f 0.833333333333333 f 0.666666666666667 f 0.5 f 0.333333333333333 f 0.166666666666667 f 0","13x13x13":"c f 0.846153846153846 f 0.692307692307692 f 0.538461538461538 f 0.384615384615385 f 0.230769230769231 f 0.0769230769230769","20x20x20":"c f 0 f .1 f .2 f .3 f .4 f .5 f .6 f .7 f .8 f .9","30x30x30":"c f 0 f .066667 f .133333 f .2 f .266667 f .333333 f .4 f .466667 f .533333 f .6 f .666667 f .733333 f .8 f .866667 f .933333","40x40x40":"c f 0 f .05 f .1 f .15 f .2 f .25 f .3 f .35 f .4 f .45 f .5 f .55 f .6 f .65 f .7 f .75 f .8 f .85 f .9 f .95",skewb:"c v 0","master skewb":"c v 0.275","professor skewb":"c v 0 v 0.38","compy cube":"c v 0.915641442663986",helicopter:"c e 0.707106781186547","curvy copter":"c e 0.83",dino:"c v 0.577350269189626","little chop":"c e 0",pyramorphix:"t e 0",mastermorphix:"t e 0.346184634065199",pyraminx:"t v 0.333333333333333 v 1.66666666666667",tetraminx:"t v 0.333333333333333","master pyraminx":"t v 0 v 1 v 2","master tetraminx":"t v 0 v 1","professor pyraminx":"t v -0.2 v 0.6 v 1.4 v 2.2","professor tetraminx":"t v -0.2 v 0.6 v 1.4","royal pyraminx":"t v -0.333333333333333 v 0.333333333333333 v 1 v 1.66666666666667 v 2.33333333333333","royal tetraminx":"t v -0.333333333333333 v 0.333333333333333 v 1 v 1.66666666666667","emperor pyraminx":"t v -0.428571428571429 v 0.142857142857143 v 0.714285714285714 v 1.28571428571429 v 1.85714285714286 v 2.42857142857143","emperor tetraminx":"t v -0.428571428571429 v 0.142857142857143 v 0.714285714285714 v 1.28571428571429 v 1.85714285714286","Jing pyraminx":"t f 0","master pyramorphix":"t e 0.866025403784437",megaminx:"d f 0.7",gigaminx:"d f 0.64 f 0.82",teraminx:"d f 0.64 f 0.76 f 0.88",petaminx:"d f 0.64 f 0.73 f 0.82 f 0.91",examinx:"d f 0.64 f 0.712 f 0.784 f 0.856 f 0.928",zetaminx:"d f 0.64 f 0.7 f 0.76 f 0.82 f 0.88 f 0.94",yottaminx:"d f 0.64 f 0.6914 f 0.7429 f 0.7943 f 0.8457 f 0.8971 f 0.9486",pentultimate:"d f 0","master pentultimate":"d f 0.1","elite pentultimate":"d f 0 f 0.145905",starminx:"d v 0.937962370425399","starminx 2":"d f 0.23606797749979","pyraminx crystal":"d f 0.447213595499989",chopasaurus:"d v 0","big chop":"d e 0","skewb diamond":"o f 0",FTO:"o f 0.333333333333333","master FTO":"o f 0.5 f 0","Christopher's jewel":"o v 0.577350269189626",octastar:"o e 0","Trajber's octahedron":"o v 0.433012701892219","radio chop":"i f 0",icosamate:"i v 0","Regular Astrominx":"i v 0.18759247376021","Regular Astrominx + Big Chop":"i v 0.18759247376021 e 0",Redicosahedron:"i v 0.794654472291766","Redicosahedron with centers":"i v 0.84",Icosaminx:"i v 0.73","Eitan's star":"i f 0.61803398874989","2x2x2 + dino":"c f 0 v 0.577350269189626","2x2x2 + little chop":"c f 0 e 0","dino + little chop":"c v 0.577350269189626 e 0","2x2x2 + dino + little chop":"c f 0 v 0.577350269189626 e 0","megaminx + chopasaurus":"d f 0.61803398875 v 0","starminx combo":"d f 0.23606797749979 v 0.937962370425399"},io={4:{v:["DFR","DLF","DRL","FLR"],e:["FR","LF","DF","DL","RD","RL"],c:["DF","FD","RL","LR"]},6:{v:["URF","UBR","ULB","UFL","DFR","DRB","DBL","DLF"],e:["UF","UR","UB","UL","DF","DR","DB","DL","FR","FL","BR","BL"],c:["UB","LU","FU","RU","BU","DF"]},8:{v:["UBBBRR","URFL","ULBLBB","DBRBBBL","DBLLF","DFRBR"],e:["UL","UBB","UR","BRD","BLD","FD","BRR","FR","FL","BLL","BLBB","BRBB"],c:["BBU","LU","RU","BRD","FD","BLD","DF","UBB"]},12:{v:["URF","UFL","ULBL","UBLBR","UBRR","DEBF","DBFI","DIA","DAC","DCE","LAI","ALF","FCA","CFR","REC","ERBR","BRBFE","BFBRBL","BLIBF","IBLL"],e:["UF","UR","UBR","UBL","UL","ER","EBR","EBF","ED","EC","IBF","IBL","IL","IA","ID","AC","CF","FA","BFBR","BRBL","BLBF","CD","AD","AL","FL","FR","CR","BFD","BRR","BLL"],c:["UF","FU","DBF","BFD","AD","CD","BRU","BLU","LA","RA","EBR","IBL"]},20:{v:["FLPQU","FUGER","FRCAL","HCREI","ISBDH","JSIEG","BSJMK","MQPOK","ONDBK","NOPLA","UQMJG","DNACH"],e:["FU","FL","FR","EG","ER","EI","SJ","SI","SB","KM","KB","KO","PQ","PO","PL","UG","JG","MQ","UQ","HC","HD","ND","NA","JM","CA","AL","CR","HI","DB","NO"],c:["FU","UF","GE","EG","JS","SJ","MK","KM","QP","PQ","LA","AL","RC","CR","IH","HI","BD","DB","ON","NO"]}},oo=["c","t","o","d","i"],no=["f","v","e"]}),ao={};it(ao,{puzzleOrientationBigCubeIdx:()=>Cr,puzzleOrientationBigCubeCache:()=>fo,normalizeBigCubeOrientation:()=>co,experimentalIsBigCubeSolved:()=>As});function Cr(t){let e=t.patternData.CORNERS.pieces[0],r=t.patternData.CORNERS.orientation[0];return[e,r]}function fo(t){if(!Os){let e=["","y","y2","y'","x2","x2 y","x2 y2","x2 y'"].map(i=>K.fromString(i)),r=new K("Rv Uv");for(let i of e){let o=t.algToTransformation(i);for(let n=0;n<4;n++){let[s,l]=Cr(o.toKPattern());if(sr[s][l]=new K([...i.childAlgNodes(),new Se(r,n)]).invert(),n===3)break;o=o.applyAlg(r)}}}return sr}function co(t){let[e,r]=Cr(t),i=fo(t.kpuzzle)[e][r];return t.applyAlg(i)}function As(t,e){return e.ignorePuzzleOrientation&&(t=co(t)),t.isIdentical(t.kpuzzle.defaultPattern())}var sr,Os=!1,_s=_t(()=>{ot(),sr=new Array(8).fill(0).map(()=>new Array(3))}),Re={};it(Re,{triQuadSVG:()=>Ps,triQuadJSON:()=>mo,sq1HyperOrbitSVG:()=>Us,sq1HyperOrbitJSON:()=>yo,pyraminxSVG:()=>Is,melindas2x2x2x2OrbitSVG:()=>Ts,melindas2x2x2x2OrbitJSON:()=>po,cube2x2x2SVG:()=>zs,cube2x2x2LLSVG:()=>Ms,cube2x2x2JSON:()=>uo,clockSVG:()=>Gs,clockJSON:()=>ho});var uo,zs=`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.0//EN"
       "http://www.w3.org/TR/2001/REC-SVG-20050904/DTD/svg11.dtd">
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 530 394" preserveAspectRatio="xMidYMid meet">
  <title>2x2x2</title>
  <defs>
    <g id="sticker">
        <rect x="0" y="0" width="1" height="1" stroke="black" stroke-width="0.04px" />
    </g>
  </defs>
  <g id="puzzle" transform="translate(5, 5) scale(60)">
    <use id="CORNERS-l0-o0" href="#sticker" transform="translate(3.2, 1)" style="fill: white"/>
    <use id="CORNERS-l0-o1" href="#sticker" transform="translate(4.4, 2.2)" style="fill: red"/>
    <use id="CORNERS-l0-o2" href="#sticker" transform="translate(3.2, 2.2)" style="fill: limegreen"/>

    <use id="CORNERS-l1-o0" href="#sticker" transform="translate(3.2, 0)" style="fill: white"/>
    <use id="CORNERS-l1-o1" href="#sticker" transform="translate(6.6, 2.2)" style="fill: #26f"/>
    <use id="CORNERS-l1-o2" href="#sticker" transform="translate(5.4, 2.2)" style="fill: red"/>

    <use id="CORNERS-l2-o0" href="#sticker" transform="translate(2.2, 0)" style="fill: white"/>
    <use id="CORNERS-l2-o1" href="#sticker" transform="translate(0, 2.2)" style="fill: orange"/>
    <use id="CORNERS-l2-o2" href="#sticker" transform="translate(7.6, 2.2)" style="fill: #26f"/>

    <use id="CORNERS-l3-o0" href="#sticker" transform="translate(2.2, 1)" style="fill: white"/>
    <use id="CORNERS-l3-o1" href="#sticker" transform="translate(2.2, 2.2)" style="fill: limegreen"/>
    <use id="CORNERS-l3-o2" href="#sticker" transform="translate(1, 2.2)" style="fill: orange"/>

    <use id="CORNERS-l4-o0" href="#sticker" transform="translate(3.2, 4.4)" style="fill: yellow"/>
    <use id="CORNERS-l4-o1" href="#sticker" transform="translate(3.2, 3.2)" style="fill: limegreen"/>
    <use id="CORNERS-l4-o2" href="#sticker" transform="translate(4.4, 3.2)" style="fill: red"/>

    <use id="CORNERS-l5-o0" href="#sticker" transform="translate(2.2, 4.4)" style="fill: yellow"/>
    <use id="CORNERS-l5-o1" href="#sticker" transform="translate(1, 3.2)" style="fill: orange"/>
    <use id="CORNERS-l5-o2" href="#sticker" transform="translate(2.2, 3.2)" style="fill: limegreen"/>

    <use id="CORNERS-l6-o0" href="#sticker" transform="translate(2.2, 5.4)" style="fill: yellow"/>
    <use id="CORNERS-l6-o1" href="#sticker" transform="translate(7.6, 3.2)" style="fill: #26f"/>
    <use id="CORNERS-l6-o2" href="#sticker" transform="translate(0, 3.2)"  style="fill: orange"/>

    <use id="CORNERS-l7-o0" href="#sticker" transform="translate(3.2, 5.4)" style="fill: yellow"/>
    <use id="CORNERS-l7-o1" href="#sticker" transform="translate(5.4, 3.2)" style="fill: red"/>
    <use id="CORNERS-l7-o2" href="#sticker" transform="translate(6.6, 3.2)" style="fill: #26f"/>
  </g>

</svg>`,Ms=`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.0//EN"
       "http://www.w3.org/TR/2001/REC-SVG-20050904/DTD/svg11.dtd">
    <svg width="288px" height="288px" viewBox="-16 -16 288 288" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
       <title>2x2x2 LL</title>
  <defs>
    <g id="sticker">
        <rect x="0" y="0" width="1" height="1" stroke="black" stroke-width="0.04px" />
    </g>
  </defs>
  <g id="2x2x2-LL" stroke="#000000" stroke-width="4" style="none" stroke-linejoin="round">
    <rect    id="CORNERS-l0-o0" style="fill: white" x="128" y="128" width="76" height="76"></rect>
    <polygon id="CORNERS-l0-o1" style="fill: red" points="204 128 252 128 252 252 204 204"></polygon>
    <polygon id="CORNERS-l0-o2" style="fill: limegreen" transform="translate(206, 238) scale(1, -1) rotate(-90) translate(-206, -238) " points="172 160 220 160 220 284 172 236"></polygon>
    <rect    id="CORNERS-l1-o0" style="fill: white" x="128" y="52" width="76" height="76"></rect>
    <polygon id="CORNERS-l1-o1" style="fill: #26f" transform="translate(206, 18) rotate(-90) translate(-206, -18) " points="172 -60 220 -60 220 64 172 16"></polygon>
    <polygon id="CORNERS-l1-o2" style="fill: red" transform="translate(238, 50) scale(1, -1) translate(-238, -50) " points="204 -28 252 -28 252 96 204 48"></polygon>
    <rect    id="CORNERS-l2-o0" style="fill: white" x="52" y="52" width="76" height="76"></rect>
    <polygon id="CORNERS-l2-o1" style="fill: orange" transform="translate(18, 50) scale(-1, -1) translate(-18, -50) " points="-16 -28 32 -28 32 96 -16 48"></polygon>
    <polygon id="CORNERS-l2-o2" style="fill: #26f" transform="translate(50, 18) scale(1, -1) rotate(90) translate(-50, -18) " points="16 -60 64 -60 64 64 16 16"></polygon>
    <rect    id="CORNERS-l3-o0" style="fill: white" x="52" y="128" width="76" height="76"></rect>
    <polygon id="CORNERS-l3-o1" style="fill: limegreen" transform="translate(50, 238) rotate(90) translate(-50, -238) " points="16 160 64 160 64 284 16 236"></polygon>
    <polygon id="CORNERS-l3-o2" style="fill: orange" transform="translate(18, 206) scale(-1, 1) translate(-18, -206) " points="-16 128 32 128 32 252 -16 204"></polygon>
  </g>
  <g style="opacity: 0">
    <use id="CORNERS-l4-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l4-o1" href="#sticker" style="fill: limegreen"/>
    <use id="CORNERS-l4-o2" href="#sticker" style="fill: red"/>

    <use id="CORNERS-l5-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l5-o1" href="#sticker" style="fill: orange"/>
    <use id="CORNERS-l5-o2" href="#sticker" style="fill: limegreen"/>

    <use id="CORNERS-l6-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l6-o1" href="#sticker" style="fill: #26f"/>
    <use id="CORNERS-l6-o2" href="#sticker"  style="fill: orange"/>

    <use id="CORNERS-l7-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l7-o1" href="#sticker" style="fill: red"/>
    <use id="CORNERS-l7-o2" href="#sticker" style="fill: #26f"/>
  </g>
</svg>`,Ie,_e,je,ho,Gs=`<?xml version="1.0" encoding="UTF-8"?>
<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 480 240" preserveAspectRatio="xMidYMid meet">
  <title>clock</title>
  <defs>
    <g id="hand" transform="translate(-20, -20)">
      <path d="M19.9995197,2.22079449 L23.8791657,19.0203611 C23.9580836,19.3338406 24,19.6620253 24,20 C24,22.209139 22.209139,24 20,24 C17.790861,24 16,22.209139 16,20 C16,19.6620253 16.0419164,19.3338406 16.1208343,19.0203611 L19.9995197,2.22079449 Z"></path>
    </g>
    <g id="cardinal_hour">
      <circle cx="0" cy="-24" r="3"></circle>
    </g>
    <g id="background_cardinal_hours" style="fill: #77889999">
      <circle cx="0" cy="24" r="1.5"></circle>
      <circle cx="-24" cy="0" r="1.5"></circle>
      <circle cx="24" cy="0" r="1.5"></circle>
      <circle cx="0" cy="-24" r="1.5"></circle>
    </g>
    <g id="background_face_hours">
      <g>
        <use href="#background_cardinal_hours"/>
      </g>
      <g transform="rotate(30)">
        <use href="#background_cardinal_hours"/>
      </g>
      <g  transform="rotate(60)">
        <use href="#background_cardinal_hours"/>
      </g>
    </g>
    <g id="peg">
      <circle id="PEG4" cx="0" cy="0" r="8"></circle>
    </g>
    <g id="frame" transform="translate(-24, -24)">
      <path stroke="#000000" d="M120,20 C137.495665,20 153.941932,24.4930026 168.247913,32.3881183 C171.855881,30.8514056 175.828512,30 180,30 C196.568542,30 210,43.4314575 210,60 C210,64.1714878 209.148594,68.1441192 207.610077,71.7536009 C215.506997,86.0580678 220,102.504335 220,120 C220,137.495665 215.506997,153.941932 207.611882,168.247913 C209.148594,171.855881 210,175.828512 210,180 C210,196.568542 196.568542,210 180,210 C175.828512,210 171.855881,209.148594 168.246399,207.610077 C153.941932,215.506997 137.495665,220 120,220 C102.504335,220 86.0580678,215.506997 71.7520869,207.611882 C68.1441192,209.148594 64.1714878,210 60,210 C43.4314575,210 30,196.568542 30,180 C30,175.828512 30.8514056,171.855881 32.3899234,168.246399 C24.4930026,153.941932 20,137.495665 20,120 C20,102.504335 24.4930026,86.0580678 32.3881183,71.7520869 C30.8514056,68.1441192 30,64.1714878 30,60 C30,43.4314575 43.4314575,30 60,30 C64.1714878,30 68.1441192,30.8514056 71.7536009,32.3899234 C86.0580678,24.4930026 102.504335,20 120,20 Z"></path>
    </g>
  </defs>
  <g>
    <g transform="translate(24, 24)">
      <use href="#frame" id="FRAME-l0-o0" style="fill: #113366"/>
      <use href="#peg" transform="translate(66, 66)" style="fill: #446699"/>
      <use href="#peg" transform="translate(126, 66)" style="fill: #446699"/>
      <use href="#peg" transform="translate(126, 126)" style="fill: #446699"/>
      <use href="#peg" transform="translate(66, 126)" style="fill: #446699"/>

      <g transform="translate(36, 36)">
        <circle id="FACES-l0-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l0-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l0-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l0-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l0-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l0-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l0-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l0-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l0-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l0-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l0-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l0-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l0-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l0-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l0-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l0-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l0-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(96, 36)">
        <circle id="FACES-l1-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l1-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l1-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l1-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l1-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l1-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l1-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l1-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l1-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l1-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l1-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l1-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l1-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l1-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l1-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l1-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l1-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(156, 36)">
        <circle id="FACES-l2-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l2-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l2-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l2-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l2-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l2-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l2-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l2-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l2-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l2-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l2-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l2-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l2-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l2-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l2-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l2-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l2-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(36, 96)">
        <circle id="FACES-l3-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l3-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l3-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l3-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l3-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l3-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l3-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l3-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l3-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l3-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l3-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l3-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l3-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l3-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l3-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l3-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l3-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(96, 96)">
        <circle id="FACES-l4-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l4-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l4-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l4-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l4-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l4-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l4-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l4-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l4-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l4-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l4-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l4-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l4-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l4-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l4-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l4-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l4-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(156, 96)">
        <circle id="FACES-l5-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l5-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l5-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l5-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l5-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l5-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l5-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l5-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l5-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l5-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l5-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l5-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l5-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l5-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l5-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l5-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l5-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(36, 156)">
        <circle id="FACES-l6-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l6-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l6-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l6-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l6-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l6-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l6-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l6-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l6-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l6-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l6-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l6-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l6-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l6-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l6-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l6-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l6-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(96, 156)">
        <circle id="FACES-l7-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l7-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l7-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l7-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l7-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l7-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l7-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l7-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l7-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l7-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l7-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l7-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l7-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l7-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l7-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l7-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l7-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(156, 156)">
        <circle id="FACES-l8-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l8-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l8-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l8-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l8-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l8-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l8-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l8-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l8-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l8-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l8-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l8-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l8-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l8-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l8-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l8-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l8-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
    </g>
    <g transform="translate(264, 24) scale(0.8)" transform-origin="96 96">
      <g transform="translate(32, 200)">
        <rect width="128" height="24" fill="#D9D9D9"/>
        <path d="M25.965 19.16C25.2317 19.16 24.4917 19.1333 23.745 19.08C22.9983 19.04 22.345 18.9467 21.785 18.8V5.34C22.0783 5.28667 22.3917 5.24 22.725 5.2C23.0583 5.14667 23.3983 5.10667 23.745 5.08C24.0917 5.05333 24.4317 5.03333 24.765 5.02C25.1117 5.00667 25.4383 5 25.745 5C26.585 5 27.365 5.06667 28.085 5.2C28.805 5.32 29.425 5.52667 29.945 5.82C30.4783 6.11333 30.8917 6.5 31.185 6.98C31.4783 7.46 31.625 8.05333 31.625 8.76C31.625 9.41333 31.465 9.97333 31.145 10.44C30.8383 10.9067 30.405 11.28 29.845 11.56C30.685 11.84 31.305 12.2533 31.705 12.8C32.105 13.3467 32.305 14.04 32.305 14.88C32.305 16.3067 31.785 17.38 30.745 18.1C29.705 18.8067 28.1117 19.16 25.965 19.16ZM24.265 12.76V16.98C24.545 17.0067 24.845 17.0267 25.165 17.04C25.485 17.0533 25.7783 17.06 26.045 17.06C26.565 17.06 27.045 17.0267 27.485 16.96C27.9383 16.8933 28.325 16.78 28.645 16.62C28.9783 16.4467 29.2383 16.22 29.425 15.94C29.625 15.66 29.725 15.3 29.725 14.86C29.725 14.0733 29.4383 13.5267 28.865 13.22C28.2917 12.9133 27.4983 12.76 26.485 12.76H24.265ZM24.265 10.78H26.045C27.005 10.78 27.7583 10.6467 28.305 10.38C28.8517 10.1 29.125 9.60667 29.125 8.9C29.125 8.23333 28.8383 7.76 28.265 7.48C27.705 7.2 26.9717 7.06 26.065 7.06C25.6783 7.06 25.3317 7.06667 25.025 7.08C24.7317 7.09333 24.4783 7.11333 24.265 7.14V10.78ZM41.9735 19C41.8562 18.616 41.7229 18.2213 41.5735 17.816C41.4349 17.4107 41.2962 17.0053 41.1575 16.6H36.8375C36.6989 17.0053 36.5549 17.4107 36.4055 17.816C36.2669 18.2213 36.1389 18.616 36.0215 19H33.4295C33.8455 17.8053 34.2402 16.7013 34.6135 15.688C34.9869 14.6747 35.3495 13.72 35.7015 12.824C36.0642 11.928 36.4162 11.08 36.7575 10.28C37.1095 9.46933 37.4722 8.68 37.8455 7.912H40.2295C40.5922 8.68 40.9495 9.46933 41.3015 10.28C41.6535 11.08 42.0055 11.928 42.3575 12.824C42.7202 13.72 43.0882 14.6747 43.4615 15.688C43.8349 16.7013 44.2295 17.8053 44.6455 19H41.9735ZM38.9815 10.424C38.9282 10.584 38.8482 10.8027 38.7415 11.08C38.6349 11.3573 38.5122 11.6773 38.3735 12.04C38.2349 12.4027 38.0802 12.8027 37.9095 13.24C37.7495 13.6773 37.5842 14.136 37.4135 14.616H40.5655C40.3949 14.136 40.2295 13.6773 40.0695 13.24C39.9095 12.8027 39.7549 12.4027 39.6055 12.04C39.4669 11.6773 39.3442 11.3573 39.2375 11.08C39.1309 10.8027 39.0455 10.584 38.9815 10.424ZM50.7305 19.224C48.9279 19.224 47.5519 18.7227 46.6025 17.72C45.6639 16.7173 45.1945 15.2933 45.1945 13.448C45.1945 12.5307 45.3385 11.7147 45.6265 11C45.9145 10.2747 46.3092 9.66667 46.8105 9.176C47.3119 8.67467 47.9092 8.296 48.6025 8.04C49.2959 7.784 50.0479 7.656 50.8585 7.656C51.3279 7.656 51.7545 7.69333 52.1385 7.768C52.5225 7.832 52.8585 7.912 53.1465 8.008C53.4345 8.09333 53.6745 8.184 53.8665 8.28C54.0585 8.376 54.1972 8.45067 54.2825 8.504L53.5625 10.52C53.2212 10.3387 52.8212 10.184 52.3625 10.056C51.9145 9.928 51.4025 9.864 50.8265 9.864C50.4425 9.864 50.0639 9.928 49.6905 10.056C49.3279 10.184 49.0025 10.392 48.7145 10.68C48.4372 10.9573 48.2132 11.32 48.0425 11.768C47.8719 12.216 47.7865 12.76 47.7865 13.4C47.7865 13.912 47.8399 14.392 47.9465 14.84C48.0639 15.2773 48.2452 15.656 48.4905 15.976C48.7465 16.296 49.0772 16.552 49.4825 16.744C49.8879 16.9253 50.3785 17.016 50.9545 17.016C51.3172 17.016 51.6425 16.9947 51.9305 16.952C52.2185 16.9093 52.4745 16.8613 52.6985 16.808C52.9225 16.744 53.1199 16.6747 53.2905 16.6C53.4612 16.5253 53.6159 16.456 53.7545 16.392L54.4425 18.392C54.0905 18.6053 53.5945 18.7973 52.9545 18.968C52.3145 19.1387 51.5732 19.224 50.7305 19.224ZM62.5935 19C62.3695 18.6373 62.1029 18.248 61.7935 17.832C61.4949 17.4053 61.1642 16.984 60.8015 16.568C60.4495 16.1413 60.0815 15.736 59.6975 15.352C59.3135 14.9573 58.9295 14.6107 58.5455 14.312V19H56.0495V7.912H58.5455V12.104C59.1962 11.4213 59.8469 10.712 60.4975 9.976C61.1589 9.22933 61.7722 8.54133 62.3375 7.912H65.2975C64.5402 8.808 63.7775 9.672 63.0095 10.504C62.2522 11.336 61.4522 12.1733 60.6095 13.016C61.4949 13.752 62.3482 14.6267 63.1695 15.64C64.0015 16.6533 64.7962 17.7733 65.5535 19H62.5935ZM75.5317 17.12C76.4384 17.12 77.0984 16.9667 77.5117 16.66C77.9251 16.3533 78.1317 15.92 78.1317 15.36C78.1317 15.0267 78.0584 14.74 77.9117 14.5C77.7784 14.26 77.5784 14.0467 77.3117 13.86C77.0584 13.66 76.7451 13.48 76.3717 13.32C75.9984 13.1467 75.5717 12.98 75.0917 12.82C74.6117 12.6467 74.1451 12.46 73.6917 12.26C73.2517 12.0467 72.8584 11.7867 72.5117 11.48C72.1784 11.1733 71.9051 10.8067 71.6917 10.38C71.4917 9.95333 71.3917 9.44 71.3917 8.84C71.3917 7.58667 71.8251 6.60667 72.6917 5.9C73.5584 5.18 74.7384 4.82 76.2317 4.82C77.0984 4.82 77.8651 4.92 78.5317 5.12C79.2117 5.30667 79.7451 5.51333 80.1317 5.74L79.3517 7.78C78.8984 7.52667 78.3984 7.33333 77.8517 7.2C77.3184 7.06667 76.7651 7 76.1917 7C75.5117 7 74.9784 7.14 74.5917 7.42C74.2184 7.7 74.0317 8.09333 74.0317 8.6C74.0317 8.90667 74.0917 9.17333 74.2117 9.4C74.3451 9.61333 74.5251 9.80667 74.7517 9.98C74.9917 10.1533 75.2651 10.3133 75.5717 10.46C75.8917 10.6067 76.2384 10.7467 76.6117 10.88C77.2651 11.12 77.8451 11.3667 78.3517 11.62C78.8717 11.86 79.3051 12.1533 79.6517 12.5C80.0117 12.8333 80.2851 13.2333 80.4717 13.7C80.6584 14.1533 80.7517 14.7067 80.7517 15.36C80.7517 16.6133 80.3051 17.5867 79.4117 18.28C78.5317 18.96 77.2384 19.3 75.5317 19.3C74.9584 19.3 74.4317 19.26 73.9517 19.18C73.4851 19.1133 73.0651 19.0267 72.6917 18.92C72.3317 18.8133 72.0184 18.7067 71.7517 18.6C71.4851 18.48 71.2717 18.3733 71.1117 18.28L71.8517 16.22C72.2117 16.42 72.6984 16.62 73.3117 16.82C73.9251 17.02 74.6651 17.12 75.5317 17.12ZM82.5925 7.912H85.0885V19H82.5925V7.912ZM90.151 16.968C90.2683 16.9787 90.4017 16.9893 90.551 17C90.711 17 90.8977 17 91.111 17C92.359 17 93.2817 16.6853 93.879 16.056C94.487 15.4267 94.791 14.5573 94.791 13.448C94.791 12.2853 94.503 11.4053 93.927 10.808C93.351 10.2107 92.439 9.912 91.191 9.912C91.0203 9.912 90.8443 9.91733 90.663 9.928C90.4817 9.928 90.311 9.93867 90.151 9.96V16.968ZM97.367 13.448C97.367 14.408 97.2177 15.2453 96.919 15.96C96.6203 16.6747 96.1937 17.2667 95.639 17.736C95.095 18.2053 94.4283 18.5573 93.639 18.792C92.8497 19.0267 91.9643 19.144 90.983 19.144C90.535 19.144 90.0123 19.1227 89.415 19.08C88.8177 19.048 88.231 18.9733 87.655 18.856V8.056C88.231 7.94933 88.8283 7.88 89.447 7.848C90.0763 7.80533 90.615 7.784 91.063 7.784C92.0123 7.784 92.871 7.89067 93.639 8.104C94.4177 8.31733 95.0843 8.65333 95.639 9.112C96.1937 9.57067 96.6203 10.1573 96.919 10.872C97.2177 11.5867 97.367 12.4453 97.367 13.448ZM99.4519 19V7.912H106.94V10.008H101.948V12.184H106.38V14.232H101.948V16.904H107.308V19H99.4519Z" fill="black"/>
      </g>
      <use href="#frame" id="FRAME-l0-o1" style="fill: #CCDDEE"/>

      <use href="#peg" transform="translate(66, 66)" style="fill: #88AACC"/>
      <use href="#peg" transform="translate(126, 66)" style="fill: #88AACC"/>
      <use href="#peg" transform="translate(126, 126)" style="fill: #88AACC"/>
      <use href="#peg" transform="translate(66, 126)" style="fill: #88AACC"/>

      <g transform="translate(36, 36)">
        <circle id="FACES-l9-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l9-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l9-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l9-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l9-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l9-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l9-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l9-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l9-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l9-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l9-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l9-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l9-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l9-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l9-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l9-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l9-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(96, 36)">
        <circle id="FACES-l10-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l10-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l10-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l10-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l10-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l10-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l10-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l10-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l10-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l10-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l10-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l10-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l10-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l10-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l10-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l10-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l10-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(156, 36)">
        <circle id="FACES-l11-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l11-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l11-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l11-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l11-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l11-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l11-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l11-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l11-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l11-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l11-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l11-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l11-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l11-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l11-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l11-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l11-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(36, 96)">
        <circle id="FACES-l12-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l12-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l12-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l12-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l12-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l12-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l12-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l12-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l12-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l12-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l12-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l12-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l12-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l12-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l12-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l12-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l12-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(96, 96)">
        <circle id="FACES-l13-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l13-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l13-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l13-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l13-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l13-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l13-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l13-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l13-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l13-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l13-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l13-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l13-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l13-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l13-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l13-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l13-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(156, 96)">
        <circle id="FACES-l14-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l14-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l14-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l14-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l14-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l14-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l14-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l14-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l14-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l14-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l14-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l14-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l14-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l14-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l14-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l14-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l14-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(36, 156)">
        <circle id="FACES-l15-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l15-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l15-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l15-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l15-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l15-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l15-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l15-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l15-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l15-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l15-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l15-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l15-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l15-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l15-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l15-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l15-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(96, 156)">
        <circle id="FACES-l16-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l16-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l16-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l16-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l16-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l16-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l16-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l16-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l16-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l16-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l16-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l16-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l16-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l16-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l16-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l16-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l16-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(156, 156)">
        <circle id="FACES-l17-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l17-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l17-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l17-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l17-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l17-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l17-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l17-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l17-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l17-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l17-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l17-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l17-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l17-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l17-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l17-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l17-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
    </g>
  </g>
</svg>`,fe,Yr,po,Ts=`<?xml version="1.0" encoding="UTF-8"?>
<svg viewBox="0 0 180 80" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<title>melindas2x2x2x2</title>
<defs>
  <g id="sticker-UL">
    <path d="m 0,0 10,0 -10,10 z" stroke-width="0.75px" stroke="black" stroke-linecap="butt" stroke-linejoin="round" />
  </g>
  <g id="sticker-UR">
    <path d="m 0,0 10,0 0,10 z" stroke-width="0.75px" stroke="black" stroke-linecap="butt" stroke-linejoin="round" />
  </g>
  <g id="sticker-DR">
    <path d="m 10,0 0,10 -10,0 z" stroke-width="0.75px" stroke="black" stroke-linecap="butt" stroke-linejoin="round" />
  </g>
  <g id="sticker-DL">
    <path d="m 00,0 10,10 -10,0 z" stroke-width="0.75px" stroke="black" stroke-linecap="butt" stroke-linejoin="round" />
  </g>
  <g id="squished-sticker-UL">
    <path d="m 0,0 5,0 -5,10 z" stroke-width="0.75px" stroke="black" stroke-linecap="butt" stroke-linejoin="round" />
  </g>
  <g id="squished-sticker-UR">
    <path d="m 0,0 5,0 0,10 z" stroke-width="0.75px" stroke="black" stroke-linecap="butt" stroke-linejoin="round" />
  </g>
  <g id="squished-sticker-DR">
    <path d="m 5,0 0,10 -5,0 z" stroke-width="0.75px" stroke="black" stroke-linecap="butt" stroke-linejoin="round" />
  </g>
  <g id="squished-sticker-DL">
    <path d="m 00,0 5,10 -5,0 z" stroke-width="0.75px" stroke="black" stroke-linecap="butt" stroke-linejoin="round" />
  </g>
</defs>
<g>
<g id="UL" transform="translate(45, 10)">
  <use id="CORNERS-l40-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: orange"/>
  <use id="CORNERS-l41-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: white"/>
  <use id="CORNERS-l45-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: white"/>
  <use id="CORNERS-l44-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: orange"/>
  <use id="CORNERS-l36-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: orange"/>
  <use id="CORNERS-l37-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: white"/>
  <use id="CORNERS-l33-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: white"/>
  <use id="CORNERS-l32-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: orange"/>
</g>
<g id="UR" transform="translate(65, 10)">
  <use id="CORNERS-l8-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: red"/>
  <use id="CORNERS-l9-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: white"/>
  <use id="CORNERS-l13-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: white"/>
  <use id="CORNERS-l12-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: red"/>
  <use id="CORNERS-l4-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: red"/>
  <use id="CORNERS-l5-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: white"/>
  <use id="CORNERS-l1-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: white"/>
  <use id="CORNERS-l0-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: red"/>
</g>

<g id="L" transform="translate(10, 35)">
  <use data-copy-id="CORNERS-l40-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: orange"/>
  <use id="CORNERS-l43-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: pink"/>
  <use id="CORNERS-l38-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: pink"/>
  <use data-copy-id="CORNERS-l36-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: orange"/>
  <use id="CORNERS-l56-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: orange"/>
  <use id="CORNERS-l58-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: pink"/>
  <use id="CORNERS-l55-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: pink"/>
  <use id="CORNERS-l52-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: orange"/>
</g>

<g id="FL" transform="translate(35, 35)">
  <use data-copy-id="CORNERS-l36-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: orange"/>
  <use id="CORNERS-l39-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: limegreen"/>
  <use id="CORNERS-l34-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: limegreen"/>
  <use data-copy-id="CORNERS-l32-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: orange"/>
  <use data-copy-id="CORNERS-l52-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: orange"/>
  <use id="CORNERS-l54-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: limegreen"/>
  <use id="CORNERS-l51-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: limegreen"/>
  <use id="CORNERS-l48-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: orange"/>
</g>
<g id="FR" transform="translate(75, 35)">
  <use data-copy-id="CORNERS-l4-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: red"/>
  <use id="CORNERS-l7-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: limegreen"/>
  <use id="CORNERS-l2-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: limegreen"/>
  <use data-copy-id="CORNERS-l0-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: red"/>
  <use id="CORNERS-l20-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: red"/>
  <use id="CORNERS-l22-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: limegreen"/>
  <use id="CORNERS-l19-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: limegreen"/>
  <use id="CORNERS-l16-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: red"/>
</g>

<g id="R" transform="translate(100, 35)">
  <use data-copy-id="CORNERS-l0-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: red"/>
  <use id="CORNERS-l3-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: pink"/>
  <use id="CORNERS-l14-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: pink"/>
  <use data-copy-id="CORNERS-l12-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: red"/>
  <use data-copy-id="CORNERS-l16-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: red"/>
  <use id="CORNERS-l18-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: pink"/>
  <use id="CORNERS-l31-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: pink"/>
  <use id="CORNERS-l28-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: red"/>
</g>

<g id="BR" transform="translate(125, 35)">
  <use data-copy-id="CORNERS-l12-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: red"/>
  <use id="CORNERS-l15-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: #26f"/>
  <use id="CORNERS-l10-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: #26f"/>
  <use data-copy-id="CORNERS-l8-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: red"/>
  <use data-copy-id="CORNERS-l28-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: red"/>
  <use id="CORNERS-l30-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: #26f"/>
  <use id="CORNERS-l27-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: #26f"/>
  <use id="CORNERS-l24-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: red"/>
</g>
<g id="BL" transform="translate(145, 35)">
  <use data-copy-id="CORNERS-l44-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: orange"/>
  <use id="CORNERS-l47-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: #26f"/>
  <use id="CORNERS-l42-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: #26f"/>
  <use data-copy-id="CORNERS-l40-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: orange"/>
  <use id="CORNERS-l60-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: orange"/>
  <use id="CORNERS-l62-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: #26f"/>
  <use id="CORNERS-l59-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: #26f"/>
  <use data-copy-id="CORNERS-l56-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: orange"/>
</g>

<g id="DL" transform="translate(45, 60)">
  <use data-copy-id="CORNERS-l52-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: orange"/>
  <use id="CORNERS-l53-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: yellow"/>
  <use id="CORNERS-l49-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: yellow"/>
  <use data-copy-id="CORNERS-l48-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: orange"/>
  <use data-copy-id="CORNERS-l56-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: orange"/>
  <use id="CORNERS-l57-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: yellow"/>
  <use id="CORNERS-l61-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: yellow"/>
  <use data-copy-id="CORNERS-l60-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: orange"/>
</g>
<g id="DR" transform="translate(65, 60)">
  <use data-copy-id="CORNERS-l20-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: red"/>
  <use id="CORNERS-l21-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: yellow"/>
  <use id="CORNERS-l17-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: yellow"/>
  <use data-copy-id="CORNERS-l16-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: red"/>
  <use data-copy-id="CORNERS-l24-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: red"/>
  <use id="CORNERS-l25-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: yellow"/>
  <use id="CORNERS-l29-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: yellow"/>
  <use data-copy-id="CORNERS-l28-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: red"/>
</g>

<g style="opacity: 0.3;">
<g id="IL" transform="translate(55, 35)">
  <use data-copy-id="CORNERS-l32-o0" href="#squished-sticker-UL" transform="translate( 0,  0)" style="fill: orange"/>
  <use id="CORNERS-l35-o0" href="#squished-sticker-DR" transform="translate( 0,  0)" style="fill: purple"/>
  <use id="CORNERS-l46-o0" href="#squished-sticker-DL" transform="translate(5,  0)" style="fill: purple"/>
  <use data-copy-id="CORNERS-l44-o0" href="#squished-sticker-UR" transform="translate(5,  0)" style="fill: orange"/>
  <use data-copy-id="CORNERS-l48-o0" href="#squished-sticker-DL" transform="translate( 0, 10)" style="fill: orange"/>
  <use id="CORNERS-l50-o0" href="#squished-sticker-UR" transform="translate( 0, 10)" style="fill: purple"/>
  <use id="CORNERS-l63-o0" href="#squished-sticker-UL" transform="translate(5, 10)" style="fill: purple"/>
  <use data-copy-id="CORNERS-l60-o0" href="#squished-sticker-DR" transform="translate(5, 10)" style="fill: orange"/>
</g>
<g id="IR" transform="translate(65, 35)">
  <use data-copy-id="CORNERS-l8-o0" href="#squished-sticker-UL" transform="translate( 0,  0)" style="fill: red"/>
  <use id="CORNERS-l11-o0" href="#squished-sticker-DR" transform="translate( 0,  0)" style="fill: purple"/>
  <use id="CORNERS-l6-o0" href="#squished-sticker-DL" transform="translate(5,  0)" style="fill: purple"/>
  <use data-copy-id="CORNERS-l4-o0" href="#squished-sticker-UR" transform="translate(5,  0)" style="fill: red"/>
  <use data-copy-id="CORNERS-l24-o0" href="#squished-sticker-DL" transform="translate( 0, 10)" style="fill: red"/>
  <use id="CORNERS-l26-o0" href="#squished-sticker-UR" transform="translate( 0, 10)" style="fill: purple"/>
  <use id="CORNERS-l23-o0" href="#squished-sticker-UL" transform="translate(5, 10)" style="fill: purple"/>
  <use data-copy-id="CORNERS-l20-o0" href="#squished-sticker-DR" transform="translate(5, 10)" style="fill: red"/>
</g>
</g>
</g>
</svg>`,Is=`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.0//EN"
       "http://www.w3.org/TR/2001/REC-SVG-20050904/DTD/svg11.dtd">
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-20 -20 546 480" preserveAspectRatio="xMidYMid meet">
  <defs>
  </defs>
  <title>pyraminx</title>
  <defs>
    <g id="stickerA" transform="scale(1, 0.577350269)">
      <path
         d="m 0,1.732050808 1,-1.732050808 1,1.732050808 z"
         stroke="black" stroke-width="0.04px" stroke-linecap="butt" stroke-linejoin="round"
      />
    </g>
    <g id="stickerV" transform="scale(1, 0.577350269)">
      <path
         d="m 0,0 1,1.732050808 1,-1.732050808 z"
         stroke="black" stroke-width="0.04px" stroke-linecap="butt" stroke-linejoin="round"
      />
    </g>
  </defs>

<!--        0 1 2 3 4 5 6 7 8 9 10   -->
<!--        | | | | | | | | | | |    -->
<!--    0 - L L L L L F R R R R R    -->
<!--    1 -   L L L F F F R R R      -->
<!--    2 -     L F F F F F R        -->
<!--    3 -       D D D D D          -->
<!--    4 -         D D D            -->
<!--    5 -           D              -->

  <g id="puzzle" transform="translate(5, 5) scale(40, 69.28203232)">
    <!-- CORNERS -->
    <use id="CORNERS-l0-o0" href="#stickerV" transform="translate(5.2, 1.066666667)" style="fill: limegreen"/>
    <use id="CORNERS-l0-o1" href="#stickerA" transform="translate(3, 0)" style="fill: red"/>
    <use id="CORNERS-l0-o2" href="#stickerA" transform="translate(7.4, 0)" style="fill: #26f"/>

    <use id="CORNERS-l3-o0" href="#stickerA" transform="translate(4.2, 3.2)" style="fill: yellow"/>
    <use id="CORNERS-l3-o1" href="#stickerA" transform="translate(2, 1)" style="fill: red"/>
    <use id="CORNERS-l3-o2" href="#stickerV" transform="translate(4.2, 2.066666667)" style="fill: limegreen"/>

    <use id="CORNERS-l2-o0" href="#stickerA" transform="translate(6.2, 3.2)" style="fill: yellow"/>
    <use id="CORNERS-l2-o1" href="#stickerV" transform="translate(6.2, 2.066666667)" style="fill: limegreen"/>
    <use id="CORNERS-l2-o2" href="#stickerA" transform="translate(8.4, 1)" style="fill: #26f"/>

    <use id="CORNERS-l1-o1" href="#stickerA" transform="translate(9.4, 0)" style="fill: #26f"/>
    <use id="CORNERS-l1-o2" href="#stickerA" transform="translate(1, 0)" style="fill: red"/>
    <use id="CORNERS-l1-o0" href="#stickerA" transform="translate(5.2, 4.2)" style="fill: yellow"/>

    <!-- "TIPS" -->
    <!-- CORNERS2 -->
    <use id="CORNERS2-l0-o0" href="#stickerA" transform="translate(5.2, 0.066666667)" style="fill: limegreen"/>
    <use id="CORNERS2-l0-o1" href="#stickerV" transform="translate(4, 0)" style="fill: red"/>
    <use id="CORNERS2-l0-o2" href="#stickerV" transform="translate(6.4, 0)" style="fill: #26f"/>

    <use id="CORNERS2-l3-o0" href="#stickerV" transform="translate(3.2, 3.2)" style="fill: yellow"/>
    <use id="CORNERS2-l3-o1" href="#stickerV" transform="translate(2, 2)" style="fill: red"/>
    <use id="CORNERS2-l3-o2" href="#stickerA" transform="translate(3.2, 2.066666667)" style="fill: limegreen"/>

    <use id="CORNERS2-l2-o0" href="#stickerV" transform="translate(7.2, 3.2)" style="fill: yellow"/>
    <use id="CORNERS2-l2-o1" href="#stickerA" transform="translate(7.2, 2.066666667)" style="fill: limegreen"/>
    <use id="CORNERS2-l2-o2" href="#stickerV" transform="translate(8.4, 2)" style="fill: #26f"/>

    <use id="CORNERS2-l1-o1" href="#stickerV" transform="translate(10.4,0)" style="fill: #26f"/>
    <use id="CORNERS2-l1-o2" href="#stickerV" transform="translate(0, 0)" style="fill: red"/>
    <use id="CORNERS2-l1-o0" href="#stickerV" transform="translate(5.2, 5.2)" style="fill: yellow"/>

    <!-- EDGES -->
    <use id="EDGES-l0-o0" href="#stickerV" transform="translate(3, 1)" style="fill: red"/>
    <use id="EDGES-l0-o1" href="#stickerA" transform="translate(4.2, 1.066666667)" style="fill: limegreen"/>

    <use id="EDGES-l5-o0" href="#stickerA" transform="translate(6.2, 1.066666667)" style="fill: limegreen"/>
    <use id="EDGES-l5-o1" href="#stickerV" transform="translate(7.4, 1)" style="fill: #26f"/>

    <use id="EDGES-l1-o0" href="#stickerV" transform="translate(8.4, 0)" style="fill: #26f"/>
    <use id="EDGES-l1-o1" href="#stickerV" transform="translate(2, 0)" style="fill: red"/>

    <use id="EDGES-l2-o0" href="#stickerV" transform="translate(5.2, 3.2)" style="fill: yellow"/>
    <use id="EDGES-l2-o1" href="#stickerA" transform="translate(5.2, 2.066666667)" style="fill: limegreen"/>

    <use id="EDGES-l3-o0" href="#stickerV" transform="translate(9.4, 1)" style="fill: #26f"/>
    <use id="EDGES-l3-o1" href="#stickerV" transform="translate(6.2, 4.2)" style="fill: yellow"/>

    <use id="EDGES-l4-o0" href="#stickerV" transform="translate(4.2, 4.2)" style="fill: yellow"/>
    <use id="EDGES-l4-o1" href="#stickerV" transform="translate(1, 1)" style="fill: red"/>
  </g>

</svg>`,yo,Us=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="360px" height="552px" viewBox="0 0 360 552" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <!-- Generator: Sketch 59.1 (86144) - https://sketch.com -->
    <title>sq1-fancy</title>
    <desc>Created with Sketch.</desc>
    <!-- stroke="none" -->
    <g id="sq1-fancy" stroke="#888" stroke-width="0.25" fill="none" fill-rule="evenodd">
        <g id="EQUATOR" transform="translate(24.000000, 264.000000)">
            <rect id="EQUATOR-l1-o3" style="fill: red" x="168" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l1-o4" style="fill: red" x="192" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l1-o5" style="fill: limegreen" x="216" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l1-o2" style="fill: limegreen" x="240" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l1-o1" style="fill: limegreen" x="264" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l1-o0" style="fill: orange" x="288" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l0-o3" style="fill: orange" x="0" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l0-o4" style="fill: orange" x="24" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l0-o5" style="fill: #26f" x="48" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l0-o2" style="fill: #26f" x="72" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l0-o1" style="fill: #26f" x="96" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l0-o0" style="fill: red" x="120" y="0" width="24" height="24"></rect>
        </g>
        <g id="BOTTOM" transform="translate(41.000000, 257.000000)" stroke-linejoin="round">
            <g id="WEDGES-23" transform="translate(130.000000, 88.588457) rotate(120.000000) translate(-130.000000, -88.588457) translate(82.000000, 22.588457)">
                <polygon id="WEDGES-l23-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l23-o7" style="fill: red" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l23-o6" style="fill: red" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l23-o5" style="fill: red" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l23-o4" style="fill: red" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l23-o3" style="fill: white" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l23-o2" style="fill: white" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l23-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l23-o0" style="fill: red" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-22" transform="translate(97.157677, 115.157677) rotate(90.000000) translate(-97.157677, -115.157677) translate(49.157677, 49.157677)">
                <polygon id="WEDGES-l22-o8" style="fill: #26f" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l22-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l22-o6" style="fill: #26f" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l22-o5" style="fill: #26f" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l22-o4" style="fill: white" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l22-o3" style="fill: #26f" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l22-o2" style="fill: white" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l22-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l22-o0" style="fill: #26f" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-21" transform="translate(82.000000, 154.588457) rotate(60.000000) translate(-82.000000, -154.588457) translate(34.000000, 88.588457)">
                <polygon id="WEDGES-l21-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l21-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l21-o6" style="fill: #D8D8D8" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l21-o5" style="fill: #26f" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l21-o4" style="fill: #26f" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l21-o3" style="fill: #26f" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l21-o2" style="fill: #26f" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l21-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l21-o0" style="fill: #26f" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-20" transform="translate(88.588457, 196.315353) rotate(30.000000) translate(-88.588457, -196.315353) translate(40.588457, 130.315353)">
                <polygon id="WEDGES-l20-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l20-o7" style="fill: #26f" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l20-o6" style="fill: #26f" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l20-o5" style="fill: #26f" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l20-o4" style="fill: #26f" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l20-o3" style="fill: white" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l20-o2" style="fill: white" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l20-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l20-o0" style="fill: #26f" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-19" transform="translate(67.157677, 163.157677)">
                <polygon id="WEDGES-l19-o8" style="fill: orange" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l19-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l19-o6" style="fill: orange" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l19-o5" style="fill: orange" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l19-o4" style="fill: white" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l19-o3" style="fill: orange" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l19-o2" style="fill: white" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l19-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l19-o0" style="fill: orange" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-18" transform="translate(154.588457, 244.315353) scale(-1, -1) rotate(150.000000) translate(-154.588457, -244.315353) translate(106.588457, 178.315353)">
                <polygon id="WEDGES-l18-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l18-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l18-o6" style="fill: #D8D8D8" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l18-o5" style="fill: orange" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l18-o4" style="fill: orange" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l18-o3" style="fill: orange" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l18-o2" style="fill: orange" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l18-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l18-o0" style="fill: orange" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-17" transform="translate(196.315353, 237.726896) scale(-1, -1) rotate(120.000000) translate(-196.315353, -237.726896) translate(148.315353, 171.726896)">
                <polygon id="WEDGES-l17-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l17-o7" style="fill: orange" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l17-o6" style="fill: orange" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l17-o5" style="fill: orange" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l17-o4" style="fill: orange" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l17-o3" style="fill: white" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l17-o2" style="fill: white" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l17-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l17-o0" style="fill: orange" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-16" transform="translate(229.157677, 211.157677) scale(-1, -1) rotate(90.000000) translate(-229.157677, -211.157677) translate(181.157677, 145.157677)">
                <polygon id="WEDGES-l16-o8" style="fill: limegreen" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l16-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l16-o6" style="fill: limegreen" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l16-o5" style="fill: limegreen" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l16-o4" style="fill: white" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l16-o3" style="fill: limegreen" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l16-o2" style="fill: white" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l16-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l16-o0" style="fill: limegreen" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-15" transform="translate(244.315353, 171.726896) scale(-1, -1) rotate(60.000000) translate(-244.315353, -171.726896) translate(196.315353, 105.726896)">
                <polygon id="WEDGES-l15-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l15-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l15-o6" style="fill: #D8D8D8" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l15-o5" style="fill: limegreen" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l15-o4" style="fill: limegreen" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l15-o3" style="fill: limegreen" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l15-o2" style="fill: limegreen" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l15-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l15-o0" style="fill: limegreen" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-14" transform="translate(237.726896, 130.000000) scale(-1, -1) rotate(30.000000) translate(-237.726896, -130.000000) translate(189.726896, 64.000000)">
                <polygon id="WEDGES-l14-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l14-o7" style="fill: limegreen" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l14-o6" style="fill: limegreen" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l14-o5" style="fill: limegreen" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l14-o4" style="fill: limegreen" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l14-o3" style="fill: white" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l14-o2" style="fill: white" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l14-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l14-o0" style="fill: limegreen" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-13" transform="translate(211.157677, 97.157677) scale(-1, -1) translate(-211.157677, -97.157677) translate(163.157677, 31.157677)">
                <polygon id="WEDGES-l13-o8" style="fill: red" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l13-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l13-o6" style="fill: red" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l13-o5" style="fill: red" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l13-o4" style="fill: white" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l13-o3" style="fill: red" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l13-o2" style="fill: white" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l13-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l13-o0" style="fill: red" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-12" transform="translate(171.726896, 82.000000) rotate(150.000000) translate(-171.726896, -82.000000) translate(123.726896, 16.000000)">
                <polygon id="WEDGES-l12-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l12-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l12-o6" style="fill: #D8D8D8" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l12-o5" style="fill: red" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l12-o4" style="fill: red" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l12-o3" style="fill: red" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l12-o2" style="fill: red" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l12-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l12-o0" style="fill: red" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
        </g>
        <g id="TOP" transform="translate(41.000000, -31.000000)" stroke-linejoin="round">
            <g id="WEDGES-11" transform="translate(154.588457, 244.315353) scale(-1, -1) rotate(150.000000) translate(-154.588457, -244.315353) translate(106.588457, 178.315353)">
                <polygon id="WEDGES-l11-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l11-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l11-o6" style="fill: #D8D8D8" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l11-o5" style="fill: red" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l11-o4" style="fill: red" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l11-o3" style="fill: red" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l11-o2" style="fill: red" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l11-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l11-o0" style="fill: red" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-10" transform="translate(196.315353, 237.726896) scale(-1, -1) rotate(120.000000) translate(-196.315353, -237.726896) translate(148.315353, 171.726896)">
                <polygon id="WEDGES-l10-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l10-o7" style="fill: red" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l10-o6" style="fill: red" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l10-o5" style="fill: red" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l10-o4" style="fill: red" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l10-o3" style="fill: yellow" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l10-o2" style="fill: yellow" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l10-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l10-o0" style="fill: red" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-9" transform="translate(229.157677, 211.157677) scale(-1, -1) rotate(90.000000) translate(-229.157677, -211.157677) translate(181.157677, 145.157677)">
                <polygon id="WEDGES-l9-o8" style="fill: limegreen" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l9-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l9-o6" style="fill: limegreen" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l9-o5" style="fill: limegreen" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l9-o4" style="fill: yellow" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l9-o3" style="fill: limegreen" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l9-o2" style="fill: yellow" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l9-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l9-o0" style="fill: limegreen" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-8" transform="translate(244.315353, 171.726896) scale(-1, -1) rotate(60.000000) translate(-244.315353, -171.726896) translate(196.315353, 105.726896)">
                <polygon id="WEDGES-l8-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l8-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l8-o6" style="fill: #D8D8D8" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l8-o5" style="fill: limegreen" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l8-o4" style="fill: limegreen" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l8-o3" style="fill: limegreen" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l8-o2" style="fill: limegreen" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l8-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l8-o0" style="fill: limegreen" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-7" transform="translate(237.726896, 130.000000) scale(-1, -1) rotate(30.000000) translate(-237.726896, -130.000000) translate(189.726896, 64.000000)">
                <polygon id="WEDGES-l7-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l7-o7" style="fill: limegreen" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l7-o6" style="fill: limegreen" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l7-o5" style="fill: limegreen" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l7-o4" style="fill: limegreen" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l7-o3" style="fill: yellow" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l7-o2" style="fill: yellow" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l7-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l7-o0" style="fill: limegreen" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-6" transform="translate(211.157677, 97.157677) scale(-1, -1) translate(-211.157677, -97.157677) translate(163.157677, 31.157677)">
                <polygon id="WEDGES-l6-o8" style="fill: orange" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l6-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l6-o6" style="fill: orange" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l6-o5" style="fill: orange" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l6-o4" style="fill: yellow" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l6-o3" style="fill: orange" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l6-o2" style="fill: yellow" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l6-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l6-o0" style="fill: orange" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-5" transform="translate(171.726896, 82.000000) rotate(150.000000) translate(-171.726896, -82.000000) translate(123.726896, 16.000000)">
                <polygon id="WEDGES-l5-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l5-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l5-o6" style="fill: #D8D8D8" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l5-o5" style="fill: orange" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l5-o4" style="fill: orange" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l5-o3" style="fill: orange" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l5-o2" style="fill: orange" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l5-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l5-o0" style="fill: orange" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-4" transform="translate(130.000000, 88.588457) rotate(120.000000) translate(-130.000000, -88.588457) translate(82.000000, 22.588457)">
                <polygon id="WEDGES-l4-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l4-o7" style="fill: orange" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l4-o6" style="fill: orange" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l4-o5" style="fill: orange" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l4-o4" style="fill: orange" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l4-o3" style="fill: yellow" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l4-o2" style="fill: yellow" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l4-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l4-o0" style="fill: orange" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-3" transform="translate(97.157677, 115.157677) rotate(90.000000) translate(-97.157677, -115.157677) translate(49.157677, 49.157677)">
                <polygon id="WEDGES-l3-o8" style="fill: #26f" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l3-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l3-o6" style="fill: #26f" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l3-o5" style="fill: #26f" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l3-o4" style="fill: yellow" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l3-o3" style="fill: #26f" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l3-o2" style="fill: yellow" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l3-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l3-o0" style="fill: #26f" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-2" transform="translate(82.000000, 154.588457) rotate(60.000000) translate(-82.000000, -154.588457) translate(34.000000, 88.588457)">
                <polygon id="WEDGES-l2-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l2-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l2-o6" style="fill: #D8D8D8" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l2-o5" style="fill: #26f" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l2-o4" style="fill: #26f" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l2-o3" style="fill: #26f" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l2-o2" style="fill: #26f" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l2-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l2-o0" style="fill: #26f" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-1" transform="translate(88.588457, 196.315353) rotate(30.000000) translate(-88.588457, -196.315353) translate(40.588457, 130.315353)">
                <polygon id="WEDGES-l1-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l1-o7" style="fill: #26f" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l1-o6" style="fill: #26f" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l1-o5" style="fill: #26f" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l1-o4" style="fill: #26f" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l1-o3" style="fill: yellow" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l1-o2" style="fill: yellow" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l1-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l1-o0" style="fill: #26f" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-0" transform="translate(67.157677, 163.157677)">
                <polygon id="WEDGES-l0-o8" style="fill: red" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l0-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l0-o6" style="fill: red" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l0-o5" style="fill: red" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l0-o4" style="fill: yellow" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l0-o3" style="fill: red" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l0-o2" style="fill: yellow" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l0-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l0-o0" style="fill: red" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
        </g>
        <g id="DIAGONALS" transform="translate(168.861561, 1.019238)" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
            <line x1="0" y1="287.842323" x2="70.2768775" y2="550.119201" id="BOTTOM"></line>
            <line x1="0.15767665" y1="262.276878" x2="70.4345542" y2="2.27488928e-16" id="TOP"></line>
        </g>
    </g>
</svg>`,mo,Ps=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   width="320"
   height="250"
   viewBox="0 0 84.666665 66.145831"
   version="1.1"
   id="svg5"
   inkscape:version="1.2.2 (b0a84865, 2022-12-01)"
   sodipodi:docname="TriQuad.svg"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:svg="http://www.w3.org/2000/svg">
  <sodipodi:namedview
     id="namedview7"
     pagecolor="#ffffff"
     bordercolor="#000000"
     borderopacity="0.25"
     inkscape:showpageshadow="2"
     inkscape:pageopacity="0.0"
     inkscape:pagecheckerboard="0"
     inkscape:deskcolor="#d1d1d1"
     inkscape:document-units="mm"
     showgrid="false"
     inkscape:zoom="2.8284271"
     inkscape:cx="202.93965"
     inkscape:cy="135.23417"
     inkscape:window-width="1728"
     inkscape:window-height="945"
     inkscape:window-x="0"
     inkscape:window-y="38"
     inkscape:window-maximized="0"
     inkscape:current-layer="layer1" />
  <defs
     id="defs2" />
  <g stroke="black" stroke-width="0.36px" >
    <rect
       style="fill:#000000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       id="rect15738"
       width="11.707812"
       height="4.0348959"
       x="24.27552"
       y="16.734896" />
    <rect
       style="fill:#000000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       id="rect15740"
       width="11.90625"
       height="3.6380208"
       x="24.606249"
       y="44.846874" />
    <rect
       style="fill:#000000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       id="rect15742"
       width="3.96875"
       height="11.641666"
       x="43.65625"
       y="27.516666" />
    <rect
       style="fill:#000000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       id="rect15744"
       width="10.318749"
       height="7.4744792"
       x="63.63229"
       y="42.664062" />
    <rect
       style="fill:#000000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       id="rect15746"
       width="10.583333"
       height="8.2020836"
       x="65.021355"
       y="16.536459" />
    <rect
       style="fill:#000000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       id="rect15736"
       width="5.8869791"
       height="10.847917"
       x="13.295312"
       y="27.252083" />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 26.625856,38.003684 8.676292,0.11123 -3.89321,-5.33926 z"
       id="CORNER_U-l0-o3" />
    <path
       id="BIG_CENTERS-l3-o0"
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 35.191134 37.892261 L 26.514661 38.22609 L 26.796297 45.144014 A 1.4187645 1.4461632 0 0 1 26.980782 45.131095 A 1.4187645 1.4461632 0 0 1 28.3993 46.577002 A 1.4187645 1.4461632 0 0 1 26.980782 48.023425 A 1.4187645 1.4461632 0 0 1 26.913603 48.020841 L 27.293424 57.358256 L 32.187699 57.469877 L 33.669263 47.813619 A 1.4187645 1.4461632 0 0 1 33.666679 47.812585 A 1.4187645 1.4461632 0 0 1 33.468758 47.726286 A 1.4187645 1.4461632 0 0 1 33.464624 47.723702 A 1.4187645 1.4461632 0 0 1 33.281689 47.606913 A 1.4187645 1.4461632 0 0 1 33.278589 47.604329 A 1.4187645 1.4461632 0 0 1 33.113741 47.458602 A 1.4187645 1.4461632 0 0 1 32.973698 47.28962 A 1.4187645 1.4461632 0 0 1 32.970597 47.284969 A 1.4187645 1.4461632 0 0 1 32.861043 47.100484 A 1.4187645 1.4461632 0 0 1 32.855876 47.091182 A 1.4187645 1.4461632 0 0 1 32.775777 46.892745 A 1.4187645 1.4461632 0 0 1 32.773193 46.88396 A 1.4187645 1.4461632 0 0 1 32.724618 46.678288 A 1.4187645 1.4461632 0 0 1 32.722034 46.663818 A 1.4187645 1.4461632 0 0 1 32.705497 46.44471 A 1.4187645 1.4461632 0 0 1 32.725651 46.205448 A 1.4187645 1.4461632 0 0 1 32.729785 46.184261 A 1.4187645 1.4461632 0 0 1 32.78818 45.962052 A 1.4187645 1.4461632 0 0 1 32.792314 45.950167 A 1.4187645 1.4461632 0 0 1 32.892049 45.728992 A 1.4187645 1.4461632 0 0 1 33.030025 45.52487 A 1.4187645 1.4461632 0 0 1 33.032609 45.522286 A 1.4187645 1.4461632 0 0 1 33.19849 45.350203 A 1.4187645 1.4461632 0 0 1 33.206759 45.342969 A 1.4187645 1.4461632 0 0 1 33.401579 45.201375 A 1.4187645 1.4461632 0 0 1 33.857365 45.025675 A 1.4187645 1.4461632 0 0 1 34.100761 44.999837 L 35.191134 37.892261 z " />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 32.410048,57.136014 5.89543,0.44494 2.8921,-12.5695 -7.00778,-1.44605 z"
       id="SMALL_CENTERS-l7-o0" />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 35.524618,38.337384 -1.00111,5.00555 6.67407,1.55729 z"
       id="EDGES-l0-o1" />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 38.305478,57.247244 3.00333,-11.79085 4.78308,5.78419 z"
       id="CORNERS-l0-o2" />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 22.51018,57.358484 -3.003333,-12.5695 7.119009,-1.44605 0.667406,14.23802 z"
       id="SMALL_CENTERS-l6-o0" />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 16.442944,47.349782 22.51018,57.358484 19.395614,44.900224 Z"
       id="CORNERS-l3-o1"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 19.506848,44.566524 6.896539,-6.67407 -0.111236,5.56172 z"
       id="EDGES-l3-o0" />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 29.295488,64.255014 -6.674074,-6.89653 h 9.677404 l 0.3337,4.11567 z"
       id="path999"
       sodipodi:nodetypes="ccccc" />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 32.521288,61.362924 -0.11124,-3.89321 5.45049,0.11124 z"
       id="EDGES-l4-o0"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 26.848325,27.509764 8.676293,-0.11123 -3.89321,5.33926 z"
       id="CORNER_U-l0-o1" />
    <path
       id="BIG_CENTERS-l1-o0"
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 32.409908 8.0439535 L 27.515633 8.1550578 L 27.124959 17.753955 A 1.4187645 1.4461632 0 0 1 28.3993 19.192627 A 1.4187645 1.4461632 0 0 1 27.007654 20.638017 L 26.736869 27.287223 L 35.413342 27.621053 L 34.305916 20.403923 A 1.4187645 1.4461632 0 0 1 33.99224 20.440613 A 1.4187645 1.4461632 0 0 1 32.573206 18.994189 A 1.4187645 1.4461632 0 0 1 33.868734 17.553967 L 32.409908 8.0439535 z " />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 32.632518,8.3774337 5.89543,-0.44494 2.8921,12.5695003 -7.00778,1.44605 z"
       id="SMALL_CENTERS-l2-o0" />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 35.747088,27.176064 -1.00111,-5.00555 6.67407,-1.55729 z"
       id="EDGES-l1-o0" />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 38.527948,8.2662037 3.00333,11.7908503 4.78308,-5.78419 z"
       id="CORNERS-l1-o1" />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 22.732649,8.1549637 -3.003333,12.5695003 7.119009,1.44605 0.667403,-14.2380203 z"
       id="SMALL_CENTERS-l3-o0" />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 16.665413,18.631388 22.732649,8.1549637 19.618083,21.548667 Z"
       id="CORNERS-l2-o2"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 19.729317,20.946924 6.896539,6.67407 -0.111236,-5.56172 z"
       id="EDGES-l2-o1" />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 29.517958,1.2584335 22.843883,8.154963 h 9.677405 l 0.3337,-4.1156695 z"
       id="path1220"
       sodipodi:nodetypes="ccccc" />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 32.743758,4.1505235 -0.11124,3.8932095 5.45049,-0.11124 z"
       id="EDGES-l7-o1"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 25.457888,37.131548 -0.11123,-8.676293 5.33926,3.89321 z"
       id="CORNER_U-l0-o2" />
    <path
       id="BIG_CENTERS-l2-o0"
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 25.568982 28.566732 L 17.670239 29.778544 A 1.4187645 1.4461632 0 0 1 17.683675 29.974398 A 1.4187645 1.4461632 0 0 1 16.265157 31.420821 A 1.4187645 1.4461632 0 0 1 14.865759 30.208492 L 5.9918823 31.569649 L 6.1029867 36.463924 L 15.111739 36.830827 A 1.4187645 1.4461632 0 0 1 16.52974 35.407658 A 1.4187645 1.4461632 0 0 1 17.948258 36.853564 A 1.4187645 1.4461632 0 0 1 17.944641 36.946065 L 25.235669 37.242688 L 25.568982 28.566732 z " />
    <path
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 6.3255586,31.347355 -0.44494,-5.89543 12.5694994,-2.8921 1.44605,7.00778 z"
       id="SMALL_CENTERS-l4-o0" />
    <path
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 25.124188,28.232785 -5.00555,1.00111 -1.55729,-6.67407 z"
       id="EDGES-l2-o0" />
    <path
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 6.2143286,25.451925 19.12771,21.980873 16.804661,19.255769 Z"
       id="CORNERS-l2-o1"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 6.1030886,41.247224 18.672588,44.250557 20.118638,37.131548 5.8806186,36.464145 Z"
       id="SMALL_CENTERS-l5-o0" />
    <path
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 16.766601,46.846738 6.1030886,41.247224 18.561348,44.36179 Z"
       id="CORNERS-l3-o2"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 18.895048,44.250556 6.67407,-6.896539 -5.56172,0.111236 z"
       id="EDGES-l3-o1" />
    <path
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 37.339636,37.020296 0.11123,-8.676293 -5.33926,3.89321 z"
       id="CORNER_U-l0-o0" />
    <path
       id="BIG_CENTERS-l0-o0"
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 37.228219 28.455111 L 37.562048 37.131584 L 44.151827 36.863383 A 1.4187645 1.4461632 0 0 1 44.148726 36.787419 A 1.4187645 1.4461632 0 0 1 45.567761 35.341512 A 1.4187645 1.4461632 0 0 1 46.985763 36.748145 L 56.694214 36.35282 L 56.805835 31.458545 L 46.577519 29.889132 A 1.4187645 1.4461632 0 0 1 45.170886 31.156238 A 1.4187645 1.4461632 0 0 1 43.751851 29.709814 A 1.4187645 1.4461632 0 0 1 43.774072 29.459184 L 37.228219 28.455111 z " />
    <path
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 56.471966,31.236103 0.44494,-5.89543 -12.5695,-2.8921 -1.44605,7.00778 z"
       id="SMALL_CENTERS-l1-o0" />
    <path
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 37.673336,28.121533 5.00555,1.00111 1.55729,-6.67407 z"
       id="EDGES-l1-o1" />
    <path
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 56.583196,25.340673 -11.79085,-3.00333 5.78419,-4.78308 z"
       id="CORNERS-l1-o2" />
    <path
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 56.694436,41.135972 -12.5695,3.003333 -1.44605,-7.119009 14.23802,-0.667403 z"
       id="SMALL_CENTERS-l0-o0" />
    <path
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 48.463076,48.699917 8.23136,-7.563945 -12.45826,3.114566 z"
       id="CORNERS-l0-o1" />
    <path
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 43.902476,44.139304 -6.67407,-6.896539 5.56172,0.111236 z"
       id="EDGES-l0-o0" />
    <path
       id="BIG_CENTERS-l4-o0"
       style="fill:#00ff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 66.084338 35.995219 L 61.806047 38.374919 L 65.131942 46.747534 A 1.4187645 1.4461632 0 0 1 65.411511 46.718595 A 1.4187645 1.4461632 0 0 1 66.830029 48.164502 A 1.4187645 1.4461632 0 0 1 66.177873 49.380448 L 69.118262 56.782064 L 76.433577 52.105347 L 72.678251 46.259709 A 1.4187645 1.4461632 0 0 1 71.893803 46.502071 A 1.4187645 1.4461632 0 0 1 70.474768 45.055648 A 1.4187645 1.4461632 0 0 1 71.124858 43.841252 L 66.084338 35.995219 z " />
    <path
       style="fill:#00ff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 61.782948,38.775304 -5.31064,2.5983 3.8633,12.30575 6.77659,-2.29738 z"
       id="SMALL_CENTERS-l8-o0" />
    <path
       style="fill:#00ff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 68.605258,56.567014 -1.6684,-4.82433 -6.54498,2.03262 z"
       id="EDGES-l4-o1" />
    <path
       style="fill:#00ff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 56.641118,41.661474 3.37348,11.69033 -7.05188,-2.57016 z"
       id="CORNERS-l0-o0" />
    <path
       style="fill:#00ff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 70.210328,33.575674 8.94888,9.32363 -5.4096,4.84846 -7.77783,-11.94454 z"
       id="SMALL_CENTERS-l9-o0" />
    <path
       style="fill:#00ff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 76.864042,34.005903 -6.653714,-0.430229 8.98856,9.1714 z"
       id="CORNERS-l4-o2"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#00ff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 79.271738,43.091204 -2.57317,9.24577 -2.71737,-4.85397 z"
       id="EDGES-l5-o0" />
    <path
       id="BIG_CENTERS-l5-o0"
       style="fill:#2266ff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 71.530001 11.491805 L 68.202039 17.076994 A 1.4187645 1.4461632 0 0 1 68.814404 18.266585 A 1.4187645 1.4461632 0 0 1 67.395886 19.713009 A 1.4187645 1.4461632 0 0 1 66.731844 19.54351 L 61.728015 27.941447 L 65.766528 30.70872 L 72.055033 23.685893 A 1.4187645 1.4461632 0 0 1 71.533101 22.566064 A 1.4187645 1.4461632 0 0 1 72.952136 21.120158 A 1.4187645 1.4461632 0 0 1 73.964478 21.553206 L 78.979159 15.953031 L 71.530001 11.491805 z " />
    <path
       style="fill:#2266ff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 66.135278,30.550754 4.69448,3.59388 9.29012,-8.94709 -5.0791,-5.04011 z"
       id="SMALL_CENTERS-l10-o0" />
    <path
       style="fill:#2266ff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 79.015288,16.508154 -3.57346,3.64529 4.73882,4.95094 z"
       id="EDGES-l6-o1" />
    <path
       style="fill:#2266ff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 71.012098,33.865134 8.95782,-8.23416 -3.12323,8.383912 z"
       id="CORNERS-l4-o1"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#2266ff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 57.722308,25.327844 4.35253,-12.16831 6.75248,2.67868 -7.2206,12.2894 z"
       id="SMALL_CENTERS-l11-o0" />
    <path
       style="fill:#2266ff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 55.884858,14.300954 1.83745,11.02689 4.19858,-12.13592 z"
       id="CORNERS-l1-o0" />
    <path
       style="fill:#2266ff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 62.196388,12.973214 9.42272,-1.82149 -3.13206,4.59732 z"
       id="EDGES-l7-o0" />
    <path
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 56.881638,40.784544 4.33814,-7.34148 -4.11567,-7.78641 z"
       id="CORNER_R-l0-o0" />
    <path
       style="fill:#00ff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 57.01393,41.025095 13.215848,-7.359561 -9.01,-0.3337 z"
       id="CORNER_R-l0-o1"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#2266ff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 57.549048,25.879124 3.44826,7.00777 8.89876,0.55617 z"
       id="CORNER_R-l0-o2" />
    <path
       style="fill:#ffffff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 76.795311,34.065104 3.241146,-8.73125 -0.79375,17.396354 z"
       id="CORNERS-l4-o0" />
    <path
       style="fill:#ffffff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 79.176561,42.531771 3.704167,1.653645 0.926041,-19.446874 -3.836458,0.727604 z"
       id="SMALL_CENTERS-l12-o0" />
    <path
       style="fill:#ffffff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 79.176561,42.664062 -2.315104,9.855729 6.151562,-8.334375 z"
       id="EDGES-l5-o1"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#ffffff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 80.168749,25.333854 -0.727604,-8.665104 4.43177,8.003646 z"
       id="EDGES-l6-o0"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#ffffff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 22.357291,57.546875 16.594008,46.956087 6.4258814,41.831092 Z"
       id="CORNERS-l3-o0"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#ffffff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 22.555729,7.8713541 5.9581597,25.268988 16.594008,18.891116 Z"
       id="CORNERS-l2-o0"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 5.8869791,25.598438 V 41.076562 L 1.0583333,33.866667 Z"
       id="path15317" />
    <path
       id="SMALL_CENTERS-l7-o2"
       style="fill:#000000"
       d="M 34.124532 44.998804 A 1.4187645 1.4461632 0 0 0 34.001025 45.004488 L 33.634123 47.8007 A 1.4187645 1.4461632 0 0 0 34.124532 47.891134 A 1.4187645 1.4461632 0 0 0 35.54305 46.44471 A 1.4187645 1.4461632 0 0 0 34.124532 44.998804 z " />
    <path
       id="SMALL_CENTERS-l7-o1"
       style="fill:#ffff00"
       d="M 32.906002 53.353333 L 32.530314 56.217757 A 1.4187645 1.4461632 0 0 0 32.669324 56.225509 A 1.4187645 1.4461632 0 0 0 34.087842 54.779085 A 1.4187645 1.4461632 0 0 0 32.906002 53.353333 z " />
    <path
       id="SMALL_CENTERS-l6-o1"
       style="fill:#000000"
       d="M 26.711031 45.158484 A 1.4187645 1.4461632 0 0 0 25.561747 46.577002 A 1.4187645 1.4461632 0 0 0 26.844873 48.015674 L 26.711031 45.158484 z " />
    <path
       id="SMALL_CENTERS-l6-o2"
       style="fill:#ffff00"
       d="M 27.072766 52.873775 A 1.4187645 1.4461632 0 0 0 25.760185 54.316064 A 1.4187645 1.4461632 0 0 0 27.17922 55.762488 A 1.4187645 1.4461632 0 0 0 27.208158 55.761454 L 27.072766 52.873775 z " />
    <path
       id="SMALL_CENTERS-l5-o1"
       style="fill:#ffa500"
       d="M 7.4383057 36.536788 A 1.4187645 1.4461632 0 0 0 8.8568237 37.969259 A 1.4187645 1.4461632 0 0 0 10.267074 36.669596 L 7.4383057 36.536788 z " />
    <path
       id="SMALL_CENTERS-l5-o2"
       style="fill:#000000"
       d="M 15.112256 36.896973 A 1.4187645 1.4461632 0 0 0 16.52974 38.299988 A 1.4187645 1.4461632 0 0 0 17.93689 37.029264 L 15.112256 36.896973 z " />
    <path
       id="SMALL_CENTERS-l4-o1"
       style="fill:#000000"
       d="M 16.265157 28.528491 A 1.4187645 1.4461632 0 0 0 14.846122 29.974398 A 1.4187645 1.4461632 0 0 0 14.86886 30.227096 L 17.679024 29.858643 A 1.4187645 1.4461632 0 0 0 16.265157 28.528491 z " />
    <path
       id="SMALL_CENTERS-l4-o2"
       style="fill:#ffa500"
       d="M 8.9229696 29.586825 A 1.4187645 1.4461632 0 0 0 7.5039347 31.032731 A 1.4187645 1.4461632 0 0 0 7.5137533 31.191895 L 10.325985 30.822925 A 1.4187645 1.4461632 0 0 0 8.9229696 29.586825 z " />
    <path
       id="SMALL_CENTERS-l3-o2"
       style="fill:#000000"
       d="M 26.980782 17.74672 A 1.4187645 1.4461632 0 0 0 25.561747 19.192627 A 1.4187645 1.4461632 0 0 0 26.920321 20.636466 L 27.055713 17.748271 A 1.4187645 1.4461632 0 0 0 26.980782 17.74672 z " />
    <path
       id="SMALL_CENTERS-l3-o1"
       style="fill:#8800dd"
       d="M 27.377657 9.7430745 A 1.4187645 1.4461632 0 0 0 25.958622 11.188981 A 1.4187645 1.4461632 0 0 0 27.295492 12.632304 L 27.430884 9.7435913 A 1.4187645 1.4461632 0 0 0 27.377657 9.7430745 z " />
    <path
       id="SMALL_CENTERS-l2-o2"
       style="fill:#8800dd"
       d="M 32.867761 9.8092204 A 1.4187645 1.4461632 0 0 0 32.820736 9.8107707 L 33.194356 12.661759 A 1.4187645 1.4461632 0 0 0 34.286279 11.255127 A 1.4187645 1.4461632 0 0 0 32.867761 9.8092204 z " />
    <path
       id="SMALL_CENTERS-l2-o1"
       style="fill:#000000"
       d="M 33.99224 17.548283 A 1.4187645 1.4461632 0 0 0 33.836694 17.557585 L 34.212382 20.422526 A 1.4187645 1.4461632 0 0 0 35.410758 18.994189 A 1.4187645 1.4461632 0 0 0 33.99224 17.548283 z " />
    <path
       id="SMALL_CENTERS-l1-o2"
       style="fill:#000000"
       d="M 45.170886 28.263908 A 1.4187645 1.4461632 0 0 0 43.759603 29.569255 L 46.571318 29.937708 A 1.4187645 1.4461632 0 0 0 46.589404 29.709814 A 1.4187645 1.4461632 0 0 0 45.170886 28.263908 z " />
    <path
       id="SMALL_CENTERS-l1-o1"
       style="fill:#ff0000"
       d="M 53.505261 29.322241 A 1.4187645 1.4461632 0 0 0 52.090361 30.661694 L 54.898975 31.030147 A 1.4187645 1.4461632 0 0 0 54.923779 30.768148 A 1.4187645 1.4461632 0 0 0 53.505261 29.322241 z " />
    <path
       id="SMALL_CENTERS-l0-o2"
       style="fill:#ff0000"
       d="M 55.642082 36.412764 L 52.842769 36.544023 A 1.4187645 1.4461632 0 0 0 54.232865 37.704675 A 1.4187645 1.4461632 0 0 0 55.642082 36.412764 z " />
    <path
       id="SMALL_CENTERS-l0-o1"
       style="fill:#000000"
       d="M 46.985246 36.818424 L 44.159062 36.951233 A 1.4187645 1.4461632 0 0 0 45.567761 38.233842 A 1.4187645 1.4461632 0 0 0 46.985246 36.818424 z " />
    <path
       id="SMALL_CENTERS-l8-o1"
       style="fill:#00ff00"
       d="M 62.328495 40.066288 A 1.4187645 1.4461632 0 0 0 61.412789 41.417627 A 1.4187645 1.4461632 0 0 0 62.831824 42.86405 A 1.4187645 1.4461632 0 0 0 63.449874 42.71884 L 62.328495 40.066288 z " />
    <path
       id="SMALL_CENTERS-l8-o2"
       style="fill:#000000"
       d="M 65.151579 46.743917 A 1.4187645 1.4461632 0 0 0 63.992476 48.164502 A 1.4187645 1.4461632 0 0 0 65.411511 49.610925 A 1.4187645 1.4461632 0 0 0 66.246086 49.332389 L 65.151579 46.743917 z " />
    <path
       id="SMALL_CENTERS-l9-o1"
       style="fill:#000000"
       d="M 71.893803 43.609741 A 1.4187645 1.4461632 0 0 0 71.182218 43.805078 L 72.747498 46.209066 A 1.4187645 1.4461632 0 0 0 73.312321 45.055648 A 1.4187645 1.4461632 0 0 0 71.893803 43.609741 z " />
    <path
       id="SMALL_CENTERS-l9-o2"
       style="fill:#00ff00"
       d="M 67.858907 37.259741 A 1.4187645 1.4461632 0 0 0 67.076526 37.500037 L 68.644906 39.908675 A 1.4187645 1.4461632 0 0 0 69.277425 38.705648 A 1.4187645 1.4461632 0 0 0 67.858907 37.259741 z " />
    <path
       id="SMALL_CENTERS-l10-o1"
       style="fill:#2266ff"
       d="M 68.77203 27.473258 L 66.907544 29.649353 A 1.4187645 1.4461632 0 0 0 67.792761 29.965613 A 1.4187645 1.4461632 0 0 0 69.211279 28.519189 A 1.4187645 1.4461632 0 0 0 68.77203 27.473258 z " />
    <path
       id="SMALL_CENTERS-l10-o2"
       style="fill:#000000"
       d="M 73.899365 21.489644 L 72.033329 23.667289 A 1.4187645 1.4461632 0 0 0 72.952136 24.012488 A 1.4187645 1.4461632 0 0 0 74.370654 22.566064 A 1.4187645 1.4461632 0 0 0 73.899365 21.489644 z " />
    <path
       id="SMALL_CENTERS-l11-o1"
       style="fill:#000000"
       d="M 67.395886 16.820679 A 1.4187645 1.4461632 0 0 0 65.976851 18.266585 A 1.4187645 1.4461632 0 0 0 66.670349 19.508887 L 68.128141 17.027901 A 1.4187645 1.4461632 0 0 0 67.395886 16.820679 z " />
    <path
       id="SMALL_CENTERS-l11-o2"
       style="fill:#2266ff"
       d="M 63.096407 24.361304 A 1.4187645 1.4461632 0 0 0 61.677372 25.80721 A 1.4187645 1.4461632 0 0 0 62.276819 26.986983 L 63.72996 24.513749 A 1.4187645 1.4461632 0 0 0 63.096407 24.361304 z " />
    <path
       id="SMALL_CENTERS-l12-o1"
       style="fill:#ffffff"
       d="M 83.706002 26.853658 A 1.2100496 1.2568218 0 0 0 82.512276 28.109912 A 1.2100496 1.2568218 0 0 0 83.586629 29.358415 L 83.706002 26.853658 z " />
    <path
       id="SMALL_CENTERS-l12-o2"
       style="fill:#ffffff"
       d="M 83.135494 38.833805 A 1.2100496 1.2568218 0 0 0 82.044604 40.083858 A 1.2100496 1.2568218 0 0 0 83.017155 41.315308 L 83.135494 38.833805 z " />
  </g>
</svg>
`,Ce=_t(()=>{uo={name:"2x2x2",orbits:[{orbitName:"CORNERS",numPieces:8,numOrientations:3}],defaultPattern:{CORNERS:{pieces:[0,1,2,3,4,5,6,7],orientation:[0,0,0,0,0,0,0,0]}},moves:{U:{CORNERS:{permutation:[1,2,3,0,4,5,6,7],orientationDelta:[0,0,0,0,0,0,0,0]}},x:{CORNERS:{permutation:[4,0,3,5,7,6,2,1],orientationDelta:[2,1,2,1,1,2,1,2]}},y:{CORNERS:{permutation:[1,2,3,0,7,4,5,6],orientationDelta:[0,0,0,0,0,0,0,0]}}},derivedMoves:{z:"[x: y]",L:"[z: U]",F:"[x: U]",R:"[z': U]",B:"[x': U]",D:"[x2: U]",Uv:"y",Lv:"x'",Fv:"z",Rv:"x",Bv:"z'",Dv:"y'"}},Ie=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],_e=new Array(18).fill(0),je={permutation:Ie,orientationDelta:_e},ho={name:"clock",orbits:[{orbitName:"DIALS",numPieces:18,numOrientations:12},{orbitName:"FACES",numPieces:18,numOrientations:1},{orbitName:"FRAME",numPieces:1,numOrientations:2},{orbitName:"HOUR_MARKS",numPieces:18,numOrientations:4}],defaultPattern:{DIALS:{pieces:Ie,orientation:_e},FACES:{pieces:Ie,orientation:_e},FRAME:{pieces:[0],orientation:[0]},HOUR_MARKS:{pieces:Ie,orientation:_e}},moves:{UL_PLUS_:{DIALS:{permutation:Ie,orientationDelta:[1,1,0,1,1,0,0,0,0,0,0,11,0,0,0,0,0,0]},FACES:je,FRAME:{permutation:[0],orientationDelta:[0]},HOUR_MARKS:je},U_PLUS_:{DIALS:{permutation:Ie,orientationDelta:[1,1,1,1,1,1,0,0,0,11,0,11,0,0,0,0,0,0]},FACES:je,FRAME:{permutation:[0],orientationDelta:[0]},HOUR_MARKS:je},ALL_PLUS_:{DIALS:{permutation:Ie,orientationDelta:[1,1,1,1,1,1,1,1,1,11,0,11,0,0,0,11,0,11]},FACES:je,FRAME:{permutation:[0],orientationDelta:[0]},HOUR_MARKS:je},y2:{DIALS:{permutation:[9,10,11,12,13,14,15,16,17,0,1,2,3,4,5,6,7,8],orientationDelta:_e},FACES:{permutation:[9,10,11,12,13,14,15,16,17,0,1,2,3,4,5,6,7,8],orientationDelta:_e},FRAME:{permutation:[0],orientationDelta:[1]},HOUR_MARKS:{permutation:[9,10,11,12,13,14,15,16,17,0,1,2,3,4,5,6,7,8],orientationDelta:_e}},z:{DIALS:{permutation:[6,3,0,7,4,1,8,5,2,11,14,17,10,13,16,9,12,15],orientationDelta:[3,3,3,3,3,3,3,3,3,9,9,9,9,9,9,9,9,9]},FACES:{permutation:[6,3,0,7,4,1,8,5,2,11,14,17,10,13,16,9,12,15],orientationDelta:_e},FRAME:{permutation:[0],orientationDelta:[0]},HOUR_MARKS:{permutation:[6,3,0,7,4,1,8,5,2,11,14,17,10,13,16,9,12,15],orientationDelta:[1,1,1,1,1,1,1,1,1,-1,-1,-1,-1,-1,-1,-1,-1,-1]}}},derivedMoves:{UR_PLUS_:"[z': UL_PLUS_]",DR_PLUS_:"[z2: UL_PLUS_]",DL_PLUS_:"[z: UL_PLUS_]",R_PLUS_:"[z': U_PLUS_]",D_PLUS_:"[z2: U_PLUS_]",L_PLUS_:"[z: U_PLUS_]",F_PLUS_:"ALL_PLUS_",x2:"y2 z2",ULw_PLUS_:"U_PLUS_ L_PLUS_ UL_PLUS_'",URw_PLUS_:"U_PLUS_ R_PLUS_ UR_PLUS_'",DLw_PLUS_:"D_PLUS_ L_PLUS_ DL_PLUS_'",DRw_PLUS_:"D_PLUS_ R_PLUS_ DR_PLUS_'",BULw_PLUS_:"[y2: URw_PLUS_']",BURw_PLUS_:"[y2: ULw_PLUS_']",BDLw_PLUS_:"[y2: DRw_PLUS_']",BDRw_PLUS_:"[y2: DLw_PLUS_']",B_PLUS_:"[y2: ALL_PLUS_']",BU_PLUS_:"[y2: U_PLUS_']",BR_PLUS_:"[y2: L_PLUS_']",BD_PLUS_:"[y2: D_PLUS_']",BL_PLUS_:"[y2: R_PLUS_']",BUR_PLUS_:"[y2: UL_PLUS_']",BUL_PLUS_:"[y2: UR_PLUS_']",BDL_PLUS_:"[y2: DR_PLUS_']",BDR_PLUS_:"[y2: DL_PLUS_']",MUL_PLUS_:"UR_PLUS_' DL_PLUS_' U_PLUS_ R_PLUS_ D_PLUS_ L_PLUS_ ALL_PLUS_'",MUR_PLUS_:"UL_PLUS_' DR_PLUS_' U_PLUS_ L_PLUS_ D_PLUS_ R_PLUS_ ALL_PLUS_'",MDR_PLUS_:"MUL_PLUS_",MDL_PLUS_:"MUR_PLUS_",BMUL_PLUS_:"[y2: MUR_PLUS_']",BMUR_PLUS_:"[y2: MUL_PLUS_']",BMDR_PLUS_:"[y2: MDL_PLUS_']",BMDL_PLUS_:"[y2: MDR_PLUS_']",UL:".",UR:".",DL:".",DR:"."}},fe=new Array(64).fill(0),Yr=fe.map((t,e)=>e),po={name:"Melinda's 2x2x2x2",orbits:[{orbitName:"CORNERS",numPieces:64,numOrientations:1}],defaultPattern:{CORNERS:{pieces:Yr,orientation:fe}},moves:{Rx:{CORNERS:{permutation:[16,19,17,18,20,22,23,21,4,7,5,6,0,2,3,1,28,30,31,29,24,27,25,26,8,10,11,9,12,15,13,14,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63],orientationDelta:fe}},Ry:{CORNERS:{permutation:[12,13,14,15,0,1,2,3,4,5,6,7,8,9,10,11,28,29,30,31,16,17,18,19,20,21,22,23,24,25,26,27,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63],orientationDelta:fe}},Rz:{CORNERS:{permutation:[4,6,7,5,20,23,21,22,24,26,27,25,8,11,9,10,0,3,1,2,16,18,19,17,28,31,29,30,12,14,15,13,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63],orientationDelta:fe}},Lx:{CORNERS:{permutation:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,48,51,49,50,52,54,55,53,36,39,37,38,32,34,35,33,60,62,63,61,56,59,57,58,40,42,43,41,44,47,45,46],orientationDelta:fe}},Ly:{CORNERS:{permutation:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,44,45,46,47,32,33,34,35,36,37,38,39,40,41,42,43,60,61,62,63,48,49,50,51,52,53,54,55,56,57,58,59],orientationDelta:fe}},Lz:{CORNERS:{permutation:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,36,38,39,37,52,55,53,54,56,58,59,57,40,43,41,42,32,35,33,34,48,50,51,49,60,63,61,62,44,46,47,45],orientationDelta:fe}},Mx:{CORNERS:{permutation:[0,1,2,3,20,22,23,21,4,7,5,6,12,13,14,15,16,17,18,19,24,27,25,26,8,10,11,9,28,29,30,31,48,51,49,50,36,37,38,39,40,41,42,43,32,34,35,33,60,62,63,61,52,53,54,55,56,57,58,59,44,47,45,46],orientationDelta:fe}},My:{CORNERS:{permutation:[0,1,2,3,9,8,11,10,45,44,47,46,12,13,14,15,16,17,18,19,25,24,27,26,61,60,63,62,28,29,30,31,5,4,7,6,36,37,38,39,40,41,42,43,33,32,35,34,21,20,23,22,52,53,54,55,56,57,58,59,49,48,51,50],orientationDelta:fe}},Mz:{CORNERS:{permutation:[0,1,2,3,34,33,35,32,47,45,44,46,12,13,14,15,16,17,18,19,7,5,4,6,10,9,11,8,28,29,30,31,51,49,48,50,36,37,38,39,40,41,42,43,62,61,63,60,22,21,23,20,52,53,54,55,56,57,58,59,27,25,24,26],orientationDelta:fe}},Ox:{CORNERS:{permutation:[16,19,17,18,4,5,6,7,8,9,10,11,0,2,3,1,28,30,31,29,20,21,22,23,24,25,26,27,12,15,13,14,32,33,34,35,52,54,55,53,36,39,37,38,44,45,46,47,48,49,50,51,56,59,57,58,40,42,43,41,60,61,62,63],orientationDelta:fe}},Oy:{CORNERS:{permutation:[37,36,39,38,4,5,6,7,8,9,10,11,1,0,3,2,53,52,55,54,20,21,22,23,24,25,26,27,17,16,19,18,32,33,34,35,41,40,43,42,13,12,15,14,44,45,46,47,48,49,50,51,57,56,59,58,29,28,31,30,60,61,62,63],orientationDelta:fe}},Oz:{CORNERS:{permutation:[19,17,16,18,4,5,6,7,8,9,10,11,30,29,31,28,54,53,55,52,20,21,22,23,24,25,26,27,59,57,56,58,32,33,34,35,2,1,3,0,15,13,12,14,44,45,46,47,48,49,50,51,39,37,36,38,42,41,43,40,60,61,62,63],orientationDelta:fe}},U2:{CORNERS:{permutation:[40,41,42,43,44,45,46,47,32,33,34,35,36,37,38,39,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,8,9,10,11,12,13,14,15,0,1,2,3,4,5,6,7,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63],orientationDelta:fe}},D2:{CORNERS:{permutation:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,56,57,58,59,60,61,62,63,48,49,50,51,52,53,54,55,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,24,25,26,27,28,29,30,31,16,17,18,19,20,21,22,23],orientationDelta:fe}},F2:{CORNERS:{permutation:[52,53,54,55,48,49,50,51,8,9,10,11,12,13,14,15,36,37,38,39,32,33,34,35,24,25,26,27,28,29,30,31,20,21,22,23,16,17,18,19,40,41,42,43,44,45,46,47,4,5,6,7,0,1,2,3,56,57,58,59,60,61,62,63],orientationDelta:fe}},B2:{CORNERS:{permutation:[0,1,2,3,4,5,6,7,60,61,62,63,56,57,58,59,16,17,18,19,20,21,22,23,44,45,46,47,40,41,42,43,32,33,34,35,36,37,38,39,28,29,30,31,24,25,26,27,48,49,50,51,52,53,54,55,12,13,14,15,8,9,10,11],orientationDelta:fe}}},derivedMoves:{x:"Lx Rx",y2:"U2 D2",z2:"F2 B2"}},yo={name:"Square-1",orbits:[{orbitName:"WEDGES",numPieces:24,numOrientations:9},{orbitName:"EQUATOR",numPieces:2,numOrientations:6}],defaultPattern:{WEDGES:{pieces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23],orientation:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},EQUATOR:{pieces:[0,1],orientation:[0,0]}},moves:{U_SQ_:{WEDGES:{permutation:[11,0,1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19,20,21,22,23],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},EQUATOR:{permutation:[0,1],orientationDelta:[0,0]}},D_SQ_:{WEDGES:{permutation:[0,1,2,3,4,5,6,7,8,9,10,11,23,12,13,14,15,16,17,18,19,20,21,22],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},EQUATOR:{permutation:[0,1],orientationDelta:[0,0]}},_SLASH_:{WEDGES:{permutation:[0,1,2,3,4,5,12,13,14,15,16,17,6,7,8,9,10,11,18,19,20,21,22,23],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},EQUATOR:{permutation:[0,1],orientationDelta:[0,3]}}}},mo={name:"tri_quad",orbits:[{orbitName:"CORNERS",numPieces:5,numOrientations:3},{orbitName:"CORNER_U",numPieces:1,numOrientations:4},{orbitName:"CORNER_R",numPieces:1,numOrientations:3},{orbitName:"EDGES",numPieces:8,numOrientations:2},{orbitName:"BIG_CENTERS",numPieces:6,numOrientations:1},{orbitName:"SMALL_CENTERS",numPieces:13,numOrientations:3}],defaultPattern:{CORNERS:{pieces:[0,1,2,3,4],orientation:[0,0,0,0,0]},CORNER_U:{pieces:[0],orientation:[0]},CORNER_R:{pieces:[0],orientation:[0]},EDGES:{pieces:[0,1,2,3,4,5,6,7],orientation:[0,0,0,0,0,0,0,0]},BIG_CENTERS:{pieces:[0,1,2,3,4,5],orientation:[0,0,0,0,0,0]},SMALL_CENTERS:{pieces:[0,1,2,3,4,5,6,7,8,9,10,11,12],orientation:[0,0,0,0,0,0,0,0,0,0,0,0,0]}},moves:{U:{CORNERS:{permutation:[1,2,3,0,4],orientationDelta:[0,0,0,0,0]},CORNER_U:{permutation:[0],orientationDelta:[3]},CORNER_R:{permutation:[0],orientationDelta:[0]},EDGES:{permutation:[1,2,3,0,4,5,6,7],orientationDelta:[0,0,0,0,0,0,0,0]},BIG_CENTERS:{permutation:[1,2,3,0,4,5],orientationDelta:[0,0,0,0,0,0]},SMALL_CENTERS:{permutation:[2,3,4,5,6,7,0,1,8,9,10,11,12],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0,0]}},R:{CORNERS:{permutation:[4,0,2,3,1],orientationDelta:[2,2,0,0,2]},CORNER_U:{permutation:[0],orientationDelta:[0]},CORNER_R:{permutation:[0],orientationDelta:[2]},EDGES:{permutation:[5,4,2,3,6,7,1,0],orientationDelta:[0,0,0,0,0,0,0,0]},BIG_CENTERS:{permutation:[4,1,2,3,5,0],orientationDelta:[0,0,0,0,0,0]},SMALL_CENTERS:{permutation:[9,8,7,3,4,5,6,12,10,11,1,0,2],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0,0]}}}}}),Yt={};it(Yt,{cube3x3x3SVG:()=>Fs,cube3x3x3LLSVG:()=>Bs,cube3x3x3LLFaceSVG:()=>Ws});var Fs=`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.0//EN"
       "http://www.w3.org/TR/2001/REC-SVG-20050904/DTD/svg11.dtd">
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 518 440" preserveAspectRatio="xMidYMid meet">
  <title>3x3x3</title>
  <defs>
    <g id="sticker">
        <rect x="0" y="0" width="1" height="1" stroke="black" stroke-width="0.04px" />
    </g>
    <g id="sticker-thin-v">
        <rect x="0" y="0" width="0.5" height="1" stroke="black" stroke-width="0.04px" style="opacity: 0.3;" />
    </g>
    <g id="sticker-thin-h">
        <rect x="0" y="0" width="1" height="0.5" stroke="black" stroke-width="0.04px" style="opacity: 0.3;" />
    </g>
  </defs>
  <g id="puzzle" transform="translate(5,40) scale(40)">
    <!-- Hints -->
    <use data-copy-id="CORNERS-l0-o1" href="#sticker-thin-v" transform="translate(6.5,2.1)" style="fill: red"/>
    <use data-copy-id="EDGES-l1-o1"   href="#sticker-thin-v" transform="translate(6.5,1.1)" style="fill: red"/>
    <use data-copy-id="CORNERS-l1-o2" href="#sticker-thin-v" transform="translate(6.5,0.1)" style="fill: red"/>

    <use data-copy-id="CORNERS-l2-o2" href="#sticker-thin-h" transform="translate(3.3,-0.6)" style="fill: #26f"/>
    <use data-copy-id="EDGES-l2-o1"   href="#sticker-thin-h" transform="translate(4.3,-0.6)" style="fill: #26f"/>
    <use data-copy-id="CORNERS-l1-o1" href="#sticker-thin-h" transform="translate(5.3,-0.6)" style="fill: #26f"/>

    <use data-copy-id="CORNERS-l3-o2" href="#sticker-thin-v" transform="translate(2.6,2.1)" style="fill: orange"/>
    <use data-copy-id="EDGES-l3-o1"   href="#sticker-thin-v" transform="translate(2.6,1.1)" style="fill: orange"/>
    <use data-copy-id="CORNERS-l2-o1" href="#sticker-thin-v" transform="translate(2.6,0.1)" style="fill: orange"/>

    <!-- CORNERS -->
    <use id="CORNERS-l0-o0" href="#sticker" transform="translate(5.3,2.1)" style="fill: white"/>
    <use id="CORNERS-l0-o1" href="#sticker" transform="translate(6.5,3.3)" style="fill: red"/>
    <use id="CORNERS-l0-o2" href="#sticker" transform="translate(5.3,3.3)" style="fill: limegreen"/>

    <use id="CORNERS-l1-o0" href="#sticker" transform="translate(5.3,0.1)" style="fill: white"/>
    <use id="CORNERS-l1-o1" href="#sticker" transform="translate(9.7,3.3)" style="fill: #26f"/>
    <use id="CORNERS-l1-o2" href="#sticker" transform="translate(8.5,3.3)" style="fill: red"/>

    <use id="CORNERS-l2-o0" href="#sticker" transform="translate(3.3,0.1)" style="fill: white"/>
    <use id="CORNERS-l2-o1" href="#sticker" transform="translate(0.1,3.3)" style="fill: orange"/>
    <use id="CORNERS-l2-o2" href="#sticker" transform="translate(11.7,3.3)" style="fill: #26f"/>

    <use id="CORNERS-l3-o0" href="#sticker" transform="translate(3.3,2.1)" style="fill: white"/>
    <use id="CORNERS-l3-o1" href="#sticker" transform="translate(3.3,3.3)" style="fill: limegreen"/>
    <use id="CORNERS-l3-o2" href="#sticker" transform="translate(2.1,3.3)" style="fill: orange"/>

    <use id="CORNERS-l4-o0" href="#sticker" transform="translate(5.3,6.5)" style="fill: yellow"/>
    <use id="CORNERS-l4-o1" href="#sticker" transform="translate(5.3,5.3)" style="fill: limegreen"/>
    <use id="CORNERS-l4-o2" href="#sticker" transform="translate(6.5,5.3)" style="fill: red"/>

    <use id="CORNERS-l5-o0" href="#sticker" transform="translate(3.3,6.5)" style="fill: yellow"/>
    <use id="CORNERS-l5-o1" href="#sticker" transform="translate(2.1,5.3)" style="fill: orange"/>
    <use id="CORNERS-l5-o2" href="#sticker" transform="translate(3.3,5.3)" style="fill: limegreen"/>

    <use id="CORNERS-l6-o0" href="#sticker" transform="translate(3.3,8.5)" style="fill: yellow"/>
    <use id="CORNERS-l6-o1" href="#sticker" transform="translate(11.7,5.3)" style="fill: #26f"/>
    <use id="CORNERS-l6-o2" href="#sticker" transform="translate(0.1,5.3)"  style="fill: orange"/>

    <use id="CORNERS-l7-o0" href="#sticker" transform="translate(5.3,8.5)" style="fill: yellow"/>
    <use id="CORNERS-l7-o1" href="#sticker" transform="translate(8.5,5.3)" style="fill: red"/>
    <use id="CORNERS-l7-o2" href="#sticker" transform="translate(9.7,5.3)" style="fill: #26f"/>

    <!-- EDGES -->
    <use id="EDGES-l0-o0"  href="#sticker" transform="translate(4.3,2.1)" style="fill: white"/>
    <use id="EDGES-l0-o1"  href="#sticker" transform="translate(4.3,3.3)" style="fill: limegreen"/>

    <use id="EDGES-l1-o0"  href="#sticker" transform="translate(5.3,1.1)" style="fill: white"/>
    <use id="EDGES-l1-o1"  href="#sticker" transform="translate(7.5,3.3)" style="fill: red"/>

    <use id="EDGES-l2-o0"  href="#sticker" transform="translate(4.3,0.1)" style="fill: white"/>
    <use id="EDGES-l2-o1"  href="#sticker" transform="translate(10.7,3.3)" style="fill: #26f"/>

    <use id="EDGES-l3-o0"  href="#sticker" transform="translate(3.3,1.1)" style="fill: white"/>
    <use id="EDGES-l3-o1"  href="#sticker" transform="translate(1.1,3.3)" style="fill: orange"/>

    <use id="EDGES-l4-o0"  href="#sticker" transform="translate(4.3,6.5)" style="fill: yellow"/>
    <use id="EDGES-l4-o1"  href="#sticker" transform="translate(4.3,5.3)" style="fill: limegreen"/>

    <use id="EDGES-l5-o0" href="#sticker" transform="translate(5.3,7.5)" style="fill: yellow"/>
    <use id="EDGES-l5-o1" href="#sticker" transform="translate(7.5,5.3)" style="fill: red"/>

    <use id="EDGES-l6-o0" href="#sticker" transform="translate(4.3,8.5)" style="fill: yellow"/>
    <use id="EDGES-l6-o1" href="#sticker" transform="translate(10.7,5.3)" style="fill: #26f"/>

    <use id="EDGES-l7-o0"  href="#sticker" transform="translate(3.3,7.5)" style="fill: yellow"/>
    <use id="EDGES-l7-o1"  href="#sticker" transform="translate(1.1,5.3)" style="fill: orange"/>

    <use id="EDGES-l8-o0"  href="#sticker" transform="translate(5.3,4.3)" style="fill: limegreen"/>
    <use id="EDGES-l8-o1"  href="#sticker" transform="translate(6.5,4.3)" style="fill: red"/>

    <use id="EDGES-l9-o0"  href="#sticker" transform="translate(3.3,4.3)" style="fill: limegreen"/>
    <use id="EDGES-l9-o1"  href="#sticker" transform="translate(2.1,4.3)" style="fill: orange"/>

    <use id="EDGES-l10-o0" href="#sticker" transform="translate(9.7,4.3)" style="fill: #26f"/>
    <use id="EDGES-l10-o1" href="#sticker" transform="translate(8.5,4.3)" style="fill: red"/>

    <use id="EDGES-l11-o0" href="#sticker" transform="translate(11.7,4.3)" style="fill: #26f"/>
    <use id="EDGES-l11-o1" href="#sticker" transform="translate(0.1,4.3)" style="fill: orange"/>

    <!-- CENTERS -->
    <!-- TODO: Allow the same sticker to be reused for multiple orientations -->
    <use id="CENTERS-l0-o0" href="#sticker" transform="translate(4.3,1.1)" style="fill: white"/>
    <use id="CENTERS-l0-o1" href="#sticker" transform="translate(4.3,1.1)" style="fill: white"/>
    <use id="CENTERS-l0-o2" href="#sticker" transform="translate(4.3,1.1)" style="fill: white"/>
    <use id="CENTERS-l0-o3" href="#sticker" transform="translate(4.3,1.1)" style="fill: white"/>

    <use id="CENTERS-l1-o0" href="#sticker" transform="translate(1.1,4.3)" style="fill: orange"/>
    <use id="CENTERS-l1-o1" href="#sticker" transform="translate(1.1,4.3)" style="fill: orange"/>
    <use id="CENTERS-l1-o2" href="#sticker" transform="translate(1.1,4.3)" style="fill: orange"/>
    <use id="CENTERS-l1-o3" href="#sticker" transform="translate(1.1,4.3)" style="fill: orange"/>

    <use id="CENTERS-l2-o0" href="#sticker" transform="translate(4.3,4.3)" style="fill: limegreen"/>
    <use id="CENTERS-l2-o1" href="#sticker" transform="translate(4.3,4.3)" style="fill: limegreen"/>
    <use id="CENTERS-l2-o2" href="#sticker" transform="translate(4.3,4.3)" style="fill: limegreen"/>
    <use id="CENTERS-l2-o3" href="#sticker" transform="translate(4.3,4.3)" style="fill: limegreen"/>

    <use id="CENTERS-l3-o0" href="#sticker" transform="translate(7.5,4.3)" style="fill: red"/>
    <use id="CENTERS-l3-o1" href="#sticker" transform="translate(7.5,4.3)" style="fill: red"/>
    <use id="CENTERS-l3-o2" href="#sticker" transform="translate(7.5,4.3)" style="fill: red"/>
    <use id="CENTERS-l3-o3" href="#sticker" transform="translate(7.5,4.3)" style="fill: red"/>

    <use id="CENTERS-l4-o0" href="#sticker" transform="translate(10.7,4.3)" style="fill: #26f"/>
    <use id="CENTERS-l4-o1" href="#sticker" transform="translate(10.7,4.3)" style="fill: #26f"/>
    <use id="CENTERS-l4-o2" href="#sticker" transform="translate(10.7,4.3)" style="fill: #26f"/>
    <use id="CENTERS-l4-o3" href="#sticker" transform="translate(10.7,4.3)" style="fill: #26f"/>

    <use id="CENTERS-l5-o0" href="#sticker" transform="translate(4.3,7.5)" style="fill: yellow"/>
    <use id="CENTERS-l5-o1" href="#sticker" transform="translate(4.3,7.5)" style="fill: yellow"/>
    <use id="CENTERS-l5-o2" href="#sticker" transform="translate(4.3,7.5)" style="fill: yellow"/>
    <use id="CENTERS-l5-o3" href="#sticker" transform="translate(4.3,7.5)" style="fill: yellow"/>
  </g>

</svg>
`,Bs=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="288px" height="288px" viewBox="-16 -16 288 288" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <title>3x3x3 LL</title>
  <defs>
    <g id="sticker">
        <rect x="-10" y="-10" width="1" height="1" stroke="black" stroke-width="0.04px" />
    </g>
  </defs>
  <g id="3x3x3-LL" stroke="none" stroke-width="4" style="none" stroke-linejoin="round">
    <rect id="CENTERS-l0-o0" stroke="#000000" style="fill: white" x="96" y="96" width="64" height="64"></rect>
    <rect id="CENTERS-l0-o1" stroke="#000000" style="fill: white" x="96" y="96" width="64" height="64"></rect>
    <rect id="CENTERS-l0-o2" stroke="#000000" style="fill: white" x="96" y="96" width="64" height="64"></rect>
    <rect id="CENTERS-l0-o3" stroke="#000000" style="fill: white" x="96" y="96" width="64" height="64"></rect>

    <rect    id="CORNERS-l0-o0" stroke="#000000" style="fill: white" x="160" y="160" width="64" height="64"></rect>
    <polygon id="CORNERS-l0-o1" stroke="#000000" style="fill: red" points="224 160 252 160 252 252 224 224"></polygon>
    <polygon id="CORNERS-l0-o2" stroke="#000000" style="fill: limegreen" transform="translate(206, 238) scale(1, -1) rotate(-90) translate(-206, -238) " points="192 192 220 192 220 284 192 256"></polygon>
    <rect    id="CORNERS-l1-o0" stroke="#000000" style="fill: white" x="160" y="32" width="64" height="64"></rect>
    <polygon id="CORNERS-l1-o1" stroke="#000000" style="fill: #26f" transform="translate(206, 18) rotate(-90) translate(-206, -18) " points="192 -28 220 -28 220 64 192 36"></polygon>
    <polygon id="CORNERS-l1-o2" stroke="#000000" style="fill: red" transform="translate(238, 50) scale(1, -1) translate(-238, -50) " points="224 4 252 4 252 96 224 68"></polygon>
    <rect    id="CORNERS-l2-o0" stroke="#000000" style="fill: white" x="32" y="32" width="64" height="64"></rect>
    <polygon id="CORNERS-l2-o1" stroke="#000000" style="fill: orange" transform="translate(18, 50) scale(-1, -1) translate(-18, -50) " points="4 4 32 4 32 96 4 68"></polygon>
    <polygon id="CORNERS-l2-o2" stroke="#000000" style="fill: #26f" transform="translate(50, 18) scale(1, -1) rotate(90) translate(-50, -18) " points="36 -28 64 -28 64 64 36 36"></polygon>
    <rect    id="CORNERS-l3-o0" stroke="#000000" style="fill: white" x="32" y="160" width="64" height="64"></rect>
    <polygon id="CORNERS-l3-o1" stroke="#000000" style="fill: limegreen" transform="translate(50, 238) rotate(90) translate(-50, -238) " points="36 192 64 192 64 284 36 256"></polygon>
    <polygon id="CORNERS-l3-o2" stroke="#000000" style="fill: orange" transform="translate(18, 206) scale(-1, 1) translate(-18, -206) " points="4 160 32 160 32 252 4 224"></polygon>

    <rect id="EDGES-l0-o0" stroke="#000000" style="fill: white" x="96" y="160" width="64" height="64"></rect>
    <rect id="EDGES-l0-o1" stroke="#000000" style="fill: limegreen" transform="translate(128, 238) scale(1, -1) rotate(90) translate(-128, -238) " x="114" y="206" width="28" height="64"></rect>
    <rect id="EDGES-l1-o0" stroke="#000000" style="fill: white" x="160" y="96" width="64" height="64"></rect>
    <rect id="EDGES-l1-o1" stroke="#000000" style="fill: red" x="224" y="96" width="28" height="64"></rect>
    <rect id="EDGES-l2-o0" stroke="#000000" style="fill: white" x="96" y="32" width="64" height="64"></rect>
    <rect id="EDGES-l2-o1" stroke="#000000" style="fill: #26f" transform="translate(128, 18) scale(1, -1) rotate(90) translate(-128, -18) " x="114" y="-14" width="28" height="64"></rect>
    <rect id="EDGES-l3-o0" stroke="#000000" style="fill: white" x="32" y="96" width="64" height="64"></rect>
    <rect id="EDGES-l3-o1" stroke="#000000" style="fill: orange" x="4" y="96" width="28" height="64"></rect>

  </g>
  <g style="opacity: 0">
    <!-- CORNERS -->
    <use id="CORNERS-l4-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l4-o1" href="#sticker" style="fill: limegreen"/>
    <use id="CORNERS-l4-o2" href="#sticker" style="fill: red"/>

    <use id="CORNERS-l5-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l5-o1" href="#sticker" style="fill: orange"/>
    <use id="CORNERS-l5-o2" href="#sticker" style="fill: limegreen"/>

    <use id="CORNERS-l6-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l6-o1" href="#sticker" style="fill: #26f"/>
    <use id="CORNERS-l6-o2" href="#sticker"  style="fill: orange"/>

    <use id="CORNERS-l7-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l7-o1" href="#sticker" style="fill: red"/>
    <use id="CORNERS-l7-o2" href="#sticker" style="fill: #26f"/>

    <!-- EDGES -->
    <use id="EDGES-l4-o0"  href="#sticker" style="fill: yellow"/>
    <use id="EDGES-l4-o1"  href="#sticker" style="fill: limegreen"/>

    <use id="EDGES-l5-o0" href="#sticker" style="fill: yellow"/>
    <use id="EDGES-l5-o1" href="#sticker" style="fill: red"/>

    <use id="EDGES-l6-o0" href="#sticker" style="fill: yellow"/>
    <use id="EDGES-l6-o1" href="#sticker" style="fill: #26f"/>

    <use id="EDGES-l7-o0"  href="#sticker" style="fill: yellow"/>
    <use id="EDGES-l7-o1"  href="#sticker" style="fill: orange"/>

    <use id="EDGES-l8-o0"  href="#sticker" style="fill: limegreen"/>
    <use id="EDGES-l8-o1"  href="#sticker" style="fill: red"/>

    <use id="EDGES-l9-o0"  href="#sticker" style="fill: limegreen"/>
    <use id="EDGES-l9-o1"  href="#sticker" style="fill: orange"/>

    <use id="EDGES-l10-o0" href="#sticker" style="fill: #26f"/>
    <use id="EDGES-l10-o1" href="#sticker" style="fill: red"/>

    <use id="EDGES-l11-o0" href="#sticker" style="fill: #26f"/>
    <use id="EDGES-l11-o1" href="#sticker" style="fill: orange"/>

    <!-- CENTERS -->
    <!-- TODO: Allow the same sticker to be reused for multiple orientations -->
    <use id="CENTERS-l1-o0" href="#sticker" style="fill: orange"/>
    <use id="CENTERS-l1-o1" href="#sticker" style="fill: orange"/>
    <use id="CENTERS-l1-o2" href="#sticker" style="fill: orange"/>
    <use id="CENTERS-l1-o3" href="#sticker" style="fill: orange"/>

    <use id="CENTERS-l2-o0" href="#sticker" style="fill: limegreen"/>
    <use id="CENTERS-l2-o1" href="#sticker" style="fill: limegreen"/>
    <use id="CENTERS-l2-o2" href="#sticker" style="fill: limegreen"/>
    <use id="CENTERS-l2-o3" href="#sticker" style="fill: limegreen"/>

    <use id="CENTERS-l3-o0" href="#sticker" style="fill: red"/>
    <use id="CENTERS-l3-o1" href="#sticker" style="fill: red"/>
    <use id="CENTERS-l3-o2" href="#sticker" style="fill: red"/>
    <use id="CENTERS-l3-o3" href="#sticker" style="fill: red"/>

    <use id="CENTERS-l4-o0" href="#sticker" style="fill: #26f"/>
    <use id="CENTERS-l4-o1" href="#sticker" style="fill: #26f"/>
    <use id="CENTERS-l4-o2" href="#sticker" style="fill: #26f"/>
    <use id="CENTERS-l4-o3" href="#sticker" style="fill: #26f"/>

    <use id="CENTERS-l5-o0" href="#sticker" style="fill: yellow"/>
    <use id="CENTERS-l5-o1" href="#sticker" style="fill: yellow"/>
    <use id="CENTERS-l5-o2" href="#sticker" style="fill: yellow"/>
    <use id="CENTERS-l5-o3" href="#sticker" style="fill: yellow"/>
  </g>
</svg>`,Ws=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="204px" height="204px" viewBox="30 30 196 196" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <title>3x3x3 LL</title>
  <defs>
    <g id="sticker">
        <rect x="-10" y="-10" width="1" height="1" stroke="black" stroke-width="0.04px" />
    </g>
  </defs>
  <g id="3x3x3-LL" stroke="none" stroke-width="4" style="none" stroke-linejoin="round">
    <rect x="32" y="32" width="192" height="192" stroke="black" stroke-width="16px" />
    <rect id="CENTERS-l0-o0" stroke="#000000" style="fill: white" x="96" y="96" width="64" height="64"></rect>
    <rect id="CENTERS-l0-o1" stroke="#000000" style="fill: white" x="96" y="96" width="64" height="64"></rect>
    <rect id="CENTERS-l0-o2" stroke="#000000" style="fill: white" x="96" y="96" width="64" height="64"></rect>
    <rect id="CENTERS-l0-o3" stroke="#000000" style="fill: white" x="96" y="96" width="64" height="64"></rect>

    <rect id="CORNERS-l0-o0" stroke="#000000" style="fill: white" x="160" y="160" width="64" height="64"></rect>
    <rect id="CORNERS-l1-o0" stroke="#000000" style="fill: white" x="160" y="32" width="64" height="64"></rect>
    <rect id="CORNERS-l2-o0" stroke="#000000" style="fill: white" x="32" y="32" width="64" height="64"></rect>
    <rect id="CORNERS-l3-o0" stroke="#000000" style="fill: white" x="32" y="160" width="64" height="64"></rect>

    <rect id="EDGES-l0-o0" stroke="#000000" style="fill: white" x="96" y="160" width="64" height="64"></rect>
    <rect id="EDGES-l1-o0" stroke="#000000" style="fill: white" x="160" y="96" width="64" height="64"></rect>
    <rect id="EDGES-l2-o0" stroke="#000000" style="fill: white" x="96" y="32" width="64" height="64"></rect>
    <rect id="EDGES-l3-o0" stroke="#000000" style="fill: white" x="32" y="96" width="64" height="64"></rect>
  </g>
  <g style="opacity: 0">
    <polygon id="CORNERS-l0-o1" stroke="#000000" style="fill: red" points="224 160 252 160 252 252 224 224"></polygon>
    <polygon id="CORNERS-l0-o2" stroke="#000000" style="fill: limegreen" transform="translate(206, 238) scale(1, -1) rotate(-90) translate(-206, -238) " points="192 192 220 192 220 284 192 256"></polygon>
    <polygon id="CORNERS-l1-o1" stroke="#000000" style="fill: #26f" transform="translate(206, 18) rotate(-90) translate(-206, -18) " points="192 -28 220 -28 220 64 192 36"></polygon>
    <polygon id="CORNERS-l1-o2" stroke="#000000" style="fill: red" transform="translate(238, 50) scale(1, -1) translate(-238, -50) " points="224 4 252 4 252 96 224 68"></polygon>
    <polygon id="CORNERS-l2-o1" stroke="#000000" style="fill: orange" transform="translate(18, 50) scale(-1, -1) translate(-18, -50) " points="4 4 32 4 32 96 4 68"></polygon>
    <polygon id="CORNERS-l2-o2" stroke="#000000" style="fill: #26f" transform="translate(50, 18) scale(1, -1) rotate(90) translate(-50, -18) " points="36 -28 64 -28 64 64 36 36"></polygon>
    <polygon id="CORNERS-l3-o1" stroke="#000000" style="fill: limegreen" transform="translate(50, 238) rotate(90) translate(-50, -238) " points="36 192 64 192 64 284 36 256"></polygon>
    <polygon id="CORNERS-l3-o2" stroke="#000000" style="fill: orange" transform="translate(18, 206) scale(-1, 1) translate(-18, -206) " points="4 160 32 160 32 252 4 224"></polygon>

    <rect id="EDGES-l0-o1" stroke="#000000" style="fill: limegreen" transform="translate(128, 238) scale(1, -1) rotate(90) translate(-128, -238) " x="114" y="206" width="28" height="64"></rect>
    <rect id="EDGES-l1-o1" stroke="#000000" style="fill: red" x="224" y="96" width="28" height="64"></rect>
    <rect id="EDGES-l2-o1" stroke="#000000" style="fill: #26f" transform="translate(128, 18) scale(1, -1) rotate(90) translate(-128, -18) " x="114" y="-14" width="28" height="64"></rect>
    <rect id="EDGES-l3-o1" stroke="#000000" style="fill: orange" x="4" y="96" width="28" height="64"></rect>

    <!-- CORNERS -->
    <use id="CORNERS-l4-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l4-o1" href="#sticker" style="fill: limegreen"/>
    <use id="CORNERS-l4-o2" href="#sticker" style="fill: red"/>

    <use id="CORNERS-l5-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l5-o1" href="#sticker" style="fill: orange"/>
    <use id="CORNERS-l5-o2" href="#sticker" style="fill: limegreen"/>

    <use id="CORNERS-l6-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l6-o1" href="#sticker" style="fill: #26f"/>
    <use id="CORNERS-l6-o2" href="#sticker"  style="fill: orange"/>

    <use id="CORNERS-l7-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l7-o1" href="#sticker" style="fill: red"/>
    <use id="CORNERS-l7-o2" href="#sticker" style="fill: #26f"/>

    <!-- EDGES -->
    <use id="EDGES-l4-o0"  href="#sticker" style="fill: yellow"/>
    <use id="EDGES-l4-o1"  href="#sticker" style="fill: limegreen"/>

    <use id="EDGES-l5-o0" href="#sticker" style="fill: yellow"/>
    <use id="EDGES-l5-o1" href="#sticker" style="fill: red"/>

    <use id="EDGES-l6-o0" href="#sticker" style="fill: yellow"/>
    <use id="EDGES-l6-o1" href="#sticker" style="fill: #26f"/>

    <use id="EDGES-l7-o0"  href="#sticker" style="fill: yellow"/>
    <use id="EDGES-l7-o1"  href="#sticker" style="fill: orange"/>

    <use id="EDGES-l8-o0"  href="#sticker" style="fill: limegreen"/>
    <use id="EDGES-l8-o1"  href="#sticker" style="fill: red"/>

    <use id="EDGES-l9-o0"  href="#sticker" style="fill: limegreen"/>
    <use id="EDGES-l9-o1"  href="#sticker" style="fill: orange"/>

    <use id="EDGES-l10-o0" href="#sticker" style="fill: #26f"/>
    <use id="EDGES-l10-o1" href="#sticker" style="fill: red"/>

    <use id="EDGES-l11-o0" href="#sticker" style="fill: #26f"/>
    <use id="EDGES-l11-o1" href="#sticker" style="fill: orange"/>

    <!-- CENTERS -->
    <!-- TODO: Allow the same sticker to be reused for multiple orientations -->
    <use id="CENTERS-l1-o0" href="#sticker" style="fill: orange"/>
    <use id="CENTERS-l1-o1" href="#sticker" style="fill: orange"/>
    <use id="CENTERS-l1-o2" href="#sticker" style="fill: orange"/>
    <use id="CENTERS-l1-o3" href="#sticker" style="fill: orange"/>

    <use id="CENTERS-l2-o0" href="#sticker" style="fill: limegreen"/>
    <use id="CENTERS-l2-o1" href="#sticker" style="fill: limegreen"/>
    <use id="CENTERS-l2-o2" href="#sticker" style="fill: limegreen"/>
    <use id="CENTERS-l2-o3" href="#sticker" style="fill: limegreen"/>

    <use id="CENTERS-l3-o0" href="#sticker" style="fill: red"/>
    <use id="CENTERS-l3-o1" href="#sticker" style="fill: red"/>
    <use id="CENTERS-l3-o2" href="#sticker" style="fill: red"/>
    <use id="CENTERS-l3-o3" href="#sticker" style="fill: red"/>

    <use id="CENTERS-l4-o0" href="#sticker" style="fill: #26f"/>
    <use id="CENTERS-l4-o1" href="#sticker" style="fill: #26f"/>
    <use id="CENTERS-l4-o2" href="#sticker" style="fill: #26f"/>
    <use id="CENTERS-l4-o3" href="#sticker" style="fill: #26f"/>

    <use id="CENTERS-l5-o0" href="#sticker" style="fill: yellow"/>
    <use id="CENTERS-l5-o1" href="#sticker" style="fill: yellow"/>
    <use id="CENTERS-l5-o2" href="#sticker" style="fill: yellow"/>
    <use id="CENTERS-l5-o3" href="#sticker" style="fill: yellow"/>
  </g>
</svg>`,M0=()=>{},go={};it(go,{cube4x4x4LLSVG:()=>Ks});var Ks=`<svg
  height="256"
  viewBox="0 0 256 256"
  width="256"
  xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink"
>
  <g fill="none" fill-rule="nonzero" stroke="#000">
    <g stroke-linejoin="round" stroke-width="3" transform="translate(17 17)">
      <!-- U -->
      <path id="CORNERS-l1-o0" d="m184.6 147.8v36.8h-36.8v-36.8z" style="fill: white" />
      <path id="EDGES-l10-o0" d="m147.8 184.6h-36.8v-36.8h36.8z" style="fill: white" />
      <path id="EDGES-l0-o0" d="m111 147.8v36.8h-36.8v-36.8z" style="fill: white" />
      <path id="CORNERS-l0-o0" d="m74.2 184.6h-36.8v-36.8h36.8z" style="fill: white" />
      <path id="EDGES-l6-o0" d="m37.4 147.8v-36.8h36.8v36.8z" style="fill: white" />
      <path id="CENTERS-l10-o0" d="m74.2 111h36.8v36.8h-36.8z" style="fill: white" />
      <path id="CENTERS-l21-o0" d="m111 147.8v-36.8h36.8v36.8z" style="fill: white" />
      <path id="EDGES-l2-o0" d="m147.8 111h36.8v36.8h-36.8z" style="fill: white" />
      <path id="EDGES-l21-o0" d="m184.6 74.2v36.8h-36.8v-36.8z" style="fill: white" />
      <path id="CENTERS-l15-o0" d="m147.8 111h-36.8v-36.8h36.8z" style="fill: white" />
      <path id="CENTERS-l6-o0" d="m111 74.2v36.8h-36.8v-36.8z" style="fill: white" />
      <path id="EDGES-l22-o0" d="m74.2 111h-36.8v-36.8h36.8z" style="fill: white" />
      <path id="CORNERS-l6-o0" d="m37.4 74.2v-36.8h36.8v36.8z" style="fill: white" />
      <path id="EDGES-l15-o0" d="m74.2 37.4h36.8v36.8h-36.8z" style="fill: white" />
      <path id="EDGES-l18-o0" d="m111 74.2v-36.8h36.8v36.8z" style="fill: white" />
      <path id="CORNERS-l3-o0" d="m147.8 37.4h36.8v36.8h-36.8z" style="fill: white" />

      <path id="CORNERS-l0-o1" d="m.6000061 221.399997 36.7999939-36.8h36.8v36.8z" style="fill: limegreen" />
      <path id="EDGES-l0-o1" d="m74.2 184.599997h36.8v36.8h-36.8z" style="fill: limegreen" />
      <path id="EDGES-l10-o1" d="m111 221.399997v-36.8h36.8v36.8z" style="fill: limegreen" />
      <path id="CORNERS-l1-o2" d="m147.8 184.599997h36.8l36.799994 36.8h-73.599994z" style="fill: limegreen" />

      <path id="CORNERS-l0-o2" d="m-17.7999969 166.2h36.8l36.7999938 36.8h-73.5999938z" style="fill: orange" transform="matrix(0 1 -1 0 203.600003 165.599997)" />
      <path id="EDGES-l6-o1" d="m.60000305 147.8v-36.8h36.80000005v36.8z" style="fill: orange" transform="matrix(0 1 -1 0 148.400003 110.399997)" />
      <path id="EDGES-l22-o1" d="m.60000305 74.2h36.80000005v36.8h-36.80000005z" style="fill: orange" transform="matrix(0 1 -1 0 111.600003 73.599997)" />
      <path id="CORNERS-l6-o1" d="m-17.7999966 55.8 36.7999997-36.8h36.8v36.8z" style="fill: orange" transform="matrix(0 1 -1 0 56.400003 18.399997)" />

      <path id="CORNERS-l3-o1" d="m147.800006 37.3999992 36.799994-36.79999996h36.8v36.79999996z" style="fill: #26f" transform="matrix(-1 0 0 -1 369.2 37.999998)" />
      <path id="EDGES-l18-o1" d="m111 .59999924h36.8v36.79999996h-36.8z" style="fill: #26f" transform="matrix(-1 0 0 -1 258.8 37.999998)" />
      <path id="EDGES-l15-o1" d="m74.2 37.3999992v-36.79999996h36.8v36.79999996z" style="fill: #26f" transform="matrix(-1 0 0 -1 185.2 37.999998)" />
      <path id="CORNERS-l6-o2" d="m.6.59999924h36.8l36.7999939 36.79999996h-73.5999939z" style="fill: #26f" transform="matrix(-1 0 0 -1 74.8 37.999998)" />

      <path id="CORNERS-l1-o1" d="m166.200018 203 36.799994-36.8h36.8v36.8z" style="fill: red" transform="matrix(0 -1 1 0 18.400012 387.600012)" />
      <path id="EDGES-l2-o1" d="m184.600012 111h36.8v36.8h-36.8z" style="fill: red" transform="matrix(0 -1 1 0 73.600012 332.400012)" />
      <path id="EDGES-l21-o1" d="m184.600012 111v-36.8h36.8v36.8z" style="fill: red" transform="matrix(0 -1 1 0 110.400012 295.600012)" />
      <path id="CORNERS-l3-o2" d="m166.200012 19h36.8l36.8 36.8h-73.6z" style="fill: red" transform="matrix(0 -1 1 0 165.600012 240.400012)" />
    </g>
    <g opacity="0" transform="translate(17 242)">
      <path id="EDGES-l1-o0" d="m12 0v1h-1v-1z" style="fill: limegreen" />
      <path id="CENTERS-l0-o0" d="m10 1h-1v-1h1z" style="fill: limegreen" />
      <path id="CENTERS-l23-o0" d="m9 0v1h-1v-1z" style="fill: limegreen" />
      <path id="EDGES-l20-o0" d="m7 1h-1v-1h1z" style="fill: limegreen" />
      <path id="EDGES-l23-o0" d="m6 2v-1h1v1z" style="fill: limegreen" />
      <path id="CENTERS-l14-o0" d="m8 1h1v1h-1z" style="fill: limegreen" />
      <path id="CENTERS-l1-o0" d="m9 2v-1h1v1z" style="fill: limegreen" />
      <path id="EDGES-l7-o0" d="m11 1h1v1h-1z" style="fill: limegreen" />
      <path id="CORNERS-l4-o1" d="m12 3v1h-1v-1z" style="fill: limegreen" />
      <path id="EDGES-l14-o1" d="m10 4h-1v-1h1z" style="fill: limegreen" />
      <path id="EDGES-l3-o1" d="m9 3v1h-1v-1z" style="fill: limegreen" />
      <path id="CORNERS-l2-o2" d="m7 4h-1v-1h1z" style="fill: limegreen" />

      <path id="CORNERS-l2-o0" d="m6 6v-1h1v1z" style="fill: yellow"/>
      <path id="EDGES-l3-o0" d="m8 5h1v1h-1z" style="fill: yellow"/>
      <path id="EDGES-l14-o0" d="m9 6v-1h1v1z" style="fill: yellow"/>
      <path id="CORNERS-l4-o0" d="m11 5h1v1h-1z" style="fill: yellow"/>
      <path id="EDGES-l5-o0" d="m12 7v1h-1v-1z" style="fill: yellow"/>
      <path id="CENTERS-l3-o0" d="m10 8h-1v-1h1z" style="fill: yellow"/>
      <path id="CENTERS-l16-o0" d="m9 7v1h-1v-1z" style="fill: yellow"/>
      <path id="EDGES-l9-o0" d="m7 8h-1v-1h1z" style="fill: yellow"/>
      <path id="EDGES-l16-o0" d="m6 9v-1h1v1z" style="fill: yellow"/>
      <path id="CENTERS-l8-o0" d="m8 8h1v1h-1z" style="fill: yellow"/>
      <path id="CENTERS-l5-o0" d="m9 9v-1h1v1z" style="fill: yellow"/>
      <path id="EDGES-l12-o0" d="m11 8h1v1h-1z" style="fill: yellow"/>
      <path id="CORNERS-l5-o0" d="m12 10v1h-1v-1z" style="fill: yellow"/>
      <path id="EDGES-l8-o0" d="m10 11h-1v-1h1z" style="fill: yellow"/>
      <path id="EDGES-l19-o0" d="m9 10v1h-1v-1z" style="fill: yellow"/>
      <path id="CORNERS-l7-o0" d="m7 11h-1v-1h1z" style="fill: yellow"/>

      <path id="EDGES-l9-o1" d="m5 0v1h-1v-1z" style="fill: orange" />
      <path id="CENTERS-l20-o0" d="m4 1h1v1h-1z" style="fill: orange" />
      <path id="CENTERS-l22-o0" d="m5 3v1h-1v-1z" style="fill: orange" />
      <path id="EDGES-l20-o1" d="m4 4h-1v-1h1z" style="fill: orange" />
      <path id="EDGES-l23-o1" d="m3 2v-1h1v1z" style="fill: orange" />
      <path id="CENTERS-l17-o0" d="m4 1h-1v-1h1z" style="fill: orange" />
      <path id="CENTERS-l9-o0" d="m2 0v1h-1v-1z" style="fill: orange" />
      <path id="EDGES-l16-o1" d="m1 1h1v1h-1z" style="fill: orange" />
      <path id="CORNERS-l7-o2" d="m2 3v1h-1v-1z" style="fill: orange" />
      <path id="EDGES-l17-o1" d="m1 4h-1v-1h1z" style="fill: orange" />
      <path id="EDGES-l13-o1" d="m0 2v-1h1v1z" style="fill: orange" />
      <path id="CORNERS-l2-o1" d="m1 1h-1v-1h1z" style="fill: orange" />

      <path id="EDGES-l11-o0" d="m25 3v1h-1v-1z" style="fill: #26f" />
      <path id="CENTERS-l19-o0" d="m23 4h-1v-1h1z" style="fill: #26f" />
      <path id="CENTERS-l13-o0" d="m22 3v1h-1v-1z" style="fill: #26f" />
      <path id="EDGES-l17-o0" d="m20 4h-1v-1h1z" style="fill: #26f" />
      <path id="EDGES-l13-o0" d="m19 2v-1h1v1z" style="fill: #26f" />
      <path id="CENTERS-l18-o0" d="m21 1h1v1h-1z" style="fill: #26f" />
      <path id="CENTERS-l11-o0" d="m22 2v-1h1v1z" style="fill: #26f" />
      <path id="EDGES-l4-o0" d="m24 1h1v1h-1z" style="fill: #26f" />
      <path id="CORNERS-l7-o1" d="m25 0v1h-1v-1z" style="fill: #26f" />
      <path id="EDGES-l19-o1" d="m23 1h-1v-1h1z" style="fill: #26f" />
      <path id="EDGES-l8-o1" d="m22 0v1h-1v-1z" style="fill: #26f" />
      <path id="CORNERS-l5-o2" d="m20 1h-1v-1h1z" style="fill: #26f" />

      <path id="EDGES-l7-o1" d="m14 4h-1v-1h1z" style="fill: red" />
      <path id="CENTERS-l7-o0" d="m13 2v-1h1v1z" style="fill: red" />
      <path id="CENTERS-l12-o0" d="m14 1h-1v-1h1z" style="fill: red" />
      <path id="EDGES-l5-o1" d="m15 0v1h-1v-1z" style="fill: red" />
      <path id="EDGES-l12-o1" d="m14 1h1v1h-1z" style="fill: red" />
      <path id="CENTERS-l4-o0" d="m15 3v1h-1v-1z" style="fill: red" />
      <path id="CENTERS-l2-o0" d="m17 4h-1v-1h1z" style="fill: red" />
      <path id="EDGES-l1-o1" d="m16 2v-1h1v1z" style="fill: red" />
      <path id="CORNERS-l4-o2" d="m17 1h-1v-1h1z" style="fill: red" />
      <path id="EDGES-l4-o1" d="m18 0v1h-1v-1z" style="fill: red" />
      <path id="EDGES-l11-o1" d="m17 1h1v1h-1z" style="fill: red" />
      <path id="CORNERS-l5-o1" d="m18 3v1h-1v-1z" style="fill: red" />
    </g>
  </g>
</svg>`,js=()=>{},Be={};it(Be,{rediCubeSVG:()=>qs,rediCubeJSON:()=>So,loopoverSVG:()=>Qs,loopoverJSON:()=>Eo,kilominxSVG:()=>Hs,ftoSVG:()=>$s,babyFTOSVG:()=>Vs});var Vs=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="1348px" height="556px" viewBox="210 210 1588 796" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>fto</title>
    <g id="fto" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linejoin="round">
      <g transform="translate(-360, 0)">
        <g id="BL" transform="translate(2020, 608) scale(-1, -1) rotate(90) translate(-2040, -608) translate(1560, 368)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l4-o3" style="fill: #ff8000;" points="480 0 640 160 320 160"></polygon>
            <polygon id="C4RNER-l5-o2" style="fill: #ff8000;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l2-o0" style="fill: #ff8000;" transform="translate(480, 240) scale(1, -1) translate(-480, -240) " points="480 160 640 320 320 320"></polygon>
            <polygon id="C4RNER-l3-o1" style="fill: #ff8000;" points="320 160 480 320 160 320"></polygon>
        </g>
        <g id="D" transform="translate(1280, 628)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l4-o0" style="fill: #f4f400;" points="480 0 640 160 320 160"></polygon>
            <polygon id="C4RNER-l3-o0" style="fill: #f4f400;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l4-o0" style="fill: #f4f400;" transform="translate(480, 240) scale(1, -1) translate(-480, -240) " points="480 160 640 320 320 320"></polygon>
            <polygon id="C4RNER-l1-o0" style="fill: #f4f400;" points="320 160 480 320 160 320"></polygon>
        </g>
        <g id="BR" transform="translate(1500, 608) scale(1, -1) rotate(90) translate(-1480, -608) translate(1000, 368)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l4-o1" style="fill: #aaaaaa;" points="480 0 640 160 320 160"></polygon>
            <polygon id="C4RNER-l2-o2" style="fill: #aaaaaa;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l1-o0" style="fill: #aaaaaa;" transform="translate(480, 240) scale(1, -1) translate(-480, -240) " points="480 160 640 320 320 320"></polygon>
            <polygon id="C4RNER-l1-o3" style="fill: #aaaaaa;" points="320 160 480 320 160 320"></polygon>
        </g>
        <g id="B" transform="translate(1760, 348) scale(1, -1) translate(-1760, -328) translate(1280, 88)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l4-o2" style="fill: #2266ff;" points="480 0 640 160 320 160"></polygon>
            <polygon id="C4RNER-l5-o3" style="fill: #2266ff;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l6-o0" style="fill: #2266ff;" transform="translate(480, 240) scale(1, -1) translate(-480, -240) " points="480 160 640 320 320 320"></polygon>
            <polygon id="C4RNER-l2-o1" style="fill: #2266ff;" points="320 160 480 320 160 320"></polygon>
        </g>
      </g>
      <g id="R" transform="translate(868, 608) scale(-1, -1) rotate(90) translate(-888, -608) translate(408, 368)" stroke="#000000" stroke-width="12">
          <polygon id="C4RNER-l0-o1" style="fill: red;" points="480 0 640 160 320 160"></polygon>
          <polygon id="C4RNER-l2-o3" style="fill: red;" points="640 160 800 320 480 320"></polygon>
          <polygon id="CENTERS-l3-o0" style="fill: red;" transform="translate(480, 240) scale(1, -1) translate(-480, -240) " points="480 160 640 320 320 320"></polygon>
          <polygon id="C4RNER-l1-o2" style="fill: red;" points="320 160 480 320 160 320"></polygon>
      </g>
      <g id="F" transform="translate(128, 628)" stroke="#000000" stroke-width="12">
          <polygon id="C4RNER-l0-o2" style="fill: #44ee00;" points="480 0 640 160 320 160"></polygon>
          <polygon id="C4RNER-l1-o1" style="fill: #44ee00;" points="640 160 800 320 480 320"></polygon>
          <polygon id="CENTERS-l0-o0" style="fill: #44ee00;" transform="translate(480, 240) scale(1, -1) translate(-480, -240) " points="480 160 640 320 320 320"></polygon>
          <polygon id="C4RNER-l3-o3" style="fill: #44ee00;" points="320 160 480 320 160 320"></polygon>
      </g>
      <g id="L" transform="translate(348, 608) scale(1, -1) rotate(90) translate(-328, -608) translate(-152, 368)" stroke="#000000" stroke-width="12">
          <polygon id="C4RNER-l0-o3" style="fill: #8800dd;" points="480 0 640 160 320 160"></polygon>
          <polygon id="C4RNER-l5-o1" style="fill: #8800dd;" points="640 160 800 320 480 320"></polygon>
          <polygon id="CENTERS-l5-o0" style="fill: #8800dd;" transform="translate(480, 240) scale(1, -1) translate(-480, -240) " points="480 160 640 320 320 320"></polygon>
          <polygon id="C4RNER-l3-o2" style="fill: #8800dd;" points="320 160 480 320 160 320"></polygon>
      </g>
      <g id="U" transform="translate(608, 348) scale(1, -1) translate(-608, -328) translate(128, 88)" stroke="#000000" stroke-width="12">
          <polygon id="C4RNER-l0-o0" style="fill: #ffffff;" points="480 0 640 160 320 160"></polygon>
          <polygon id="C4RNER-l2-o0" style="fill: #ffffff;" points="640 160 800 320 480 320"></polygon>
          <polygon id="CENTERS-l7-o0" style="fill: #ffffff;" transform="translate(480, 240) scale(1, -1) translate(-480, -240) " points="480 160 640 320 320 320"></polygon>
          <polygon id="C4RNER-l5-o0" style="fill: #ffffff;" points="320 160 480 320 160 320"></polygon>
      </g>
    </g>
</svg>
`,$s=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="2368px" height="1216px" viewBox="0 0 2368 1216" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>fto</title>
    <g id="fto" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linejoin="round">
        <g id="BL" transform="translate(2040.000000, 608.000000) scale(-1, -1) rotate(90.000000) translate(-2040.000000, -608.000000) translate(1560.000000, 368.000000)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l4-o3" style="fill: #ff8000;" points="480 0 640 160 320 160"></polygon>
            <polygon id="EDGES-l9-o0" style="fill: #ff8000;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l16-o0" style="fill: #ff8000;" transform="translate(480.000000, 240.000000) scale(1, -1) translate(-480.000000, -240.000000) " points="480 160 640 320 320 320"></polygon>
            <polygon id="EDGES-l3-o0" style="fill: #ff8000;" points="320 160 480 320 160 320"></polygon>
            <polygon id="C4RNER-l3-o2" style="fill: #ff8000;" points="800 320 960 480 640 480"></polygon>
            <polygon id="CENTERS-l19-o0" style="fill: #ff8000;" transform="translate(640.000000, 400.000000) scale(1, -1) translate(-640.000000, -400.000000) " points="640 320 800 480 480 480"></polygon>
            <polygon id="EDGES-l7-o0" style="fill: #ff8000;" points="480 320 640 480 320 480"></polygon>
            <polygon id="CENTERS-l3-o0" style="fill: #ff8000;" transform="translate(320.000000, 400.000000) scale(1, -1) translate(-320.000000, -400.000000) " points="320 320 480 480 160 480"></polygon>
            <polygon id="C4RNER-l0-o1" style="fill: #ff8000;" points="160 320 320 480 0 480"></polygon>
        </g>
        <g id="D" transform="translate(1280.000000, 648.000000)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l4-o0" style="fill: #f4f400;" points="480 0 640 160 320 160"></polygon>
            <polygon id="EDGES-l3-o1" style="fill: #f4f400;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l8-o0" style="fill: #f4f400;" transform="translate(480.000000, 240.000000) scale(1, -1) translate(-480.000000, -240.000000) " points="480 160 640 320 320 320"></polygon>
            <polygon id="EDGES-l5-o1" style="fill: #f4f400;" points="320 160 480 320 160 320"></polygon>
            <polygon id="C4RNER-l0-o0" style="fill: #f4f400;" points="800 320 960 480 640 480"></polygon>
            <polygon id="CENTERS-l17-o0" style="fill: #f4f400;" transform="translate(640.000000, 400.000000) scale(1, -1) translate(-640.000000, -400.000000) " points="640 320 800 480 480 480"></polygon>
            <polygon id="EDGES-l1-o1" style="fill: #f4f400;" points="480 320 640 480 320 480"></polygon>
            <polygon id="CENTERS-l6-o0" style="fill: #f4f400;" transform="translate(320.000000, 400.000000) scale(1, -1) translate(-320.000000, -400.000000) " points="320 320 480 480 160 480"></polygon>
            <polygon id="C4RNER-l2-o0" style="fill: #f4f400;" points="160 320 320 480 0 480"></polygon>
        </g>
        <g id="BR" transform="translate(1480.000000, 608.000000) scale(1, -1) rotate(90.000000) translate(-1480.000000, -608.000000) translate(1000.000000, 368.000000)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l4-o1" style="fill: #aaaaaa;" points="480 0 640 160 320 160"></polygon>
            <polygon id="EDGES-l2-o0" style="fill: #aaaaaa;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l15-o0" style="fill: #aaaaaa;" transform="translate(480.000000, 240.000000) scale(1, -1) translate(-480.000000, -240.000000) " points="480 160 640 320 320 320"></polygon>
            <polygon id="EDGES-l5-o0" style="fill: #aaaaaa;" points="320 160 480 320 160 320"></polygon>
            <polygon id="C4RNER-l5-o2" style="fill: #aaaaaa;" points="800 320 960 480 640 480"></polygon>
            <polygon id="CENTERS-l2-o0" style="fill: #aaaaaa;" transform="translate(640.000000, 400.000000) scale(1, -1) translate(-640.000000, -400.000000) " points="640 320 800 480 480 480"></polygon>
            <polygon id="EDGES-l4-o0" style="fill: #aaaaaa;" points="480 320 640 480 320 480"></polygon>
            <polygon id="CENTERS-l4-o0" style="fill: #aaaaaa;" transform="translate(320.000000, 400.000000) scale(1, -1) translate(-320.000000, -400.000000) " points="320 320 480 480 160 480"></polygon>
            <polygon id="C4RNER-l2-o3" style="fill: #aaaaaa;" points="160 320 320 480 0 480"></polygon>
        </g>
        <g id="B" transform="translate(1760.000000, 328.000000) scale(1, -1) translate(-1760.000000, -328.000000) translate(1280.000000, 88.000000)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l4-o2" style="fill: #2266ff;" points="480 0 640 160 320 160"></polygon>
            <polygon id="EDGES-l9-o1" style="fill: #2266ff;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l13-o0" style="fill: #2266ff;" transform="translate(480.000000, 240.000000) scale(1, -1) translate(-480.000000, -240.000000) " points="480 160 640 320 320 320"></polygon>
            <polygon id="EDGES-l2-o1" style="fill: #2266ff;" points="320 160 480 320 160 320"></polygon>
            <polygon id="C4RNER-l3-o3" style="fill: #2266ff;" points="800 320 960 480 640 480"></polygon>
            <polygon id="CENTERS-l12-o0" style="fill: #2266ff;" transform="translate(640.000000, 400.000000) scale(1, -1) translate(-640.000000, -400.000000) " points="640 320 800 480 480 480"></polygon>
            <polygon id="EDGES-l8-o1" style="fill: #2266ff;" points="480 320 640 480 320 480"></polygon>
            <polygon id="CENTERS-l10-o0" style="fill: #2266ff;" transform="translate(320.000000, 400.000000) scale(1, -1) translate(-320.000000, -400.000000) " points="320 320 480 480 160 480"></polygon>
            <polygon id="C4RNER-l5-o1" style="fill: #2266ff;" points="160 320 320 480 0 480"></polygon>
        </g>
        <g id="R" transform="translate(888.000000, 608.000000) scale(-1, -1) rotate(90.000000) translate(-888.000000, -608.000000) translate(408.000000, 368.000000)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l1-o1" style="fill: red;" points="480 0 640 160 320 160"></polygon>
            <polygon id="EDGES-l6-o1" style="fill: red;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l7-o0" style="fill: red;" transform="translate(480.000000, 240.000000) scale(1, -1) translate(-480.000000, -240.000000) " points="480 160 640 320 320 320"></polygon>
            <polygon id="EDGES-l0-o1" style="fill: red;" points="320 160 480 320 160 320"></polygon>
            <polygon id="C4RNER-l5-o3" style="fill: red;" points="800 320 960 480 640 480"></polygon>
            <polygon id="CENTERS-l5-o0" style="fill: red;" transform="translate(640.000000, 400.000000) scale(1, -1) translate(-640.000000, -400.000000) " points="640 320 800 480 480 480"></polygon>
            <polygon id="EDGES-l4-o1" style="fill: red;" points="480 320 640 480 320 480"></polygon>
            <polygon id="CENTERS-l11-o0" style="fill: red;" transform="translate(320.000000, 400.000000) scale(1, -1) translate(-320.000000, -400.000000) " points="320 320 480 480 160 480"></polygon>
            <polygon id="C4RNER-l2-o2" style="fill: red;" points="160 320 320 480 0 480"></polygon>
        </g>
        <g id="F" transform="translate(128.000000, 648.000000)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l1-o2" style="fill: #44ee00;" points="480 0 640 160 320 160"></polygon>
            <polygon id="EDGES-l0-o0" style="fill: #44ee00;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l0-o0" style="fill: #44ee00;" transform="translate(480.000000, 240.000000) scale(1, -1) translate(-480.000000, -240.000000) " points="480 160 640 320 320 320"></polygon>
            <polygon id="EDGES-l10-o0" style="fill: #44ee00;" points="320 160 480 320 160 320"></polygon>
            <polygon id="C4RNER-l2-o1" style="fill: #44ee00;" points="800 320 960 480 640 480"></polygon>
            <polygon id="CENTERS-l1-o0" style="fill: #44ee00;" transform="translate(640.000000, 400.000000) scale(1, -1) translate(-640.000000, -400.000000) " points="640 320 800 480 480 480"></polygon>
            <polygon id="EDGES-l1-o0" style="fill: #44ee00;" points="480 320 640 480 320 480"></polygon>
            <polygon id="CENTERS-l14-o0" style="fill: #44ee00;" transform="translate(320.000000, 400.000000) scale(1, -1) translate(-320.000000, -400.000000) " points="320 320 480 480 160 480"></polygon>
            <polygon id="C4RNER-l0-o3" style="fill: #44ee00;" points="160 320 320 480 0 480"></polygon>
        </g>
        <g id="L" transform="translate(328.000000, 608.000000) scale(1, -1) rotate(90.000000) translate(-328.000000, -608.000000) translate(-152.000000, 368.000000)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l1-o3" style="fill: #8800dd;" points="480 0 640 160 320 160"></polygon>
            <polygon id="EDGES-l11-o1" style="fill: #8800dd;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l21-o0" style="fill: #8800dd;" transform="translate(480.000000, 240.000000) scale(1, -1) translate(-480.000000, -240.000000) " points="480 160 640 320 320 320"></polygon>
            <polygon id="EDGES-l10-o1" style="fill: #8800dd;" points="320 160 480 320 160 320"></polygon>
            <polygon id="C4RNER-l3-o1" style="fill: #8800dd;" points="800 320 960 480 640 480"></polygon>
            <polygon id="CENTERS-l18-o0" style="fill: #8800dd;" transform="translate(640.000000, 400.000000) scale(1, -1) translate(-640.000000, -400.000000) " points="640 320 800 480 480 480"></polygon>
            <polygon id="EDGES-l7-o1" style="fill: #8800dd;" points="480 320 640 480 320 480"></polygon>
            <polygon id="CENTERS-l9-o0" style="fill: #8800dd;" transform="translate(320.000000, 400.000000) scale(1, -1) translate(-320.000000, -400.000000) " points="320 320 480 480 160 480"></polygon>
            <polygon id="C4RNER-l0-o2" style="fill: #8800dd;" points="160 320 320 480 0 480"></polygon>
        </g>
        <g id="U" transform="translate(608.000000, 328.000000) scale(1, -1) translate(-608.000000, -328.000000) translate(128.000000, 88.000000)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l1-o0" style="fill: #ffffff;" points="480 0 640 160 320 160"></polygon>
            <polygon id="EDGES-l6-o0" style="fill: #ffffff;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l20-o0" style="fill: #ffffff;" transform="translate(480.000000, 240.000000) scale(1, -1) translate(-480.000000, -240.000000) " points="480 160 640 320 320 320"></polygon>
            <polygon id="EDGES-l11-o0" style="fill: #ffffff;" points="320 160 480 320 160 320"></polygon>
            <polygon id="C4RNER-l5-o0" style="fill: #ffffff;" points="800 320 960 480 640 480"></polygon>
            <polygon id="CENTERS-l23-o0" style="fill: #ffffff;" transform="translate(640.000000, 400.000000) scale(1, -1) translate(-640.000000, -400.000000) " points="640 320 800 480 480 480"></polygon>
            <polygon id="EDGES-l8-o0" style="fill: #ffffff;" points="480 320 640 480 320 480"></polygon>
            <polygon id="CENTERS-l22-o0" style="fill: #ffffff;" transform="translate(320.000000, 400.000000) scale(1, -1) translate(-320.000000, -400.000000) " points="320 320 480 480 160 480"></polygon>
            <polygon id="C4RNER-l3-o0" style="fill: #ffffff;" points="160 320 320 480 0 480"></polygon>
        </g>
    </g>
</svg>
`,Hs=`<svg id="svg" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 800 500">
<style type="text/css"><![CDATA[.sticker { stroke: #000000; stroke-width: 1px; }]]></style>
<g><title>U</title>
<polygon id="CORNERS-l7-o0" class="sticker" style="fill: #ffffff" points="247.941 89.861 283.500 115.696 269.918 157.499 212.382 138.805"/>
<polygon id="CORNERS-l1-o0" class="sticker" style="fill: #ffffff" points="154.845 157.499 141.263 115.696 176.822 89.861 212.382 138.805"/>
<polygon id="CORNERS-l6-o0" class="sticker" style="fill: #ffffff" points="176.822 89.861 212.381 64.025 247.941 89.861 212.382 138.805"/>
<polygon id="CORNERS-l0-o0" class="sticker" style="fill: #ffffff" points="212.381 199.301 168.427 199.301 154.845 157.499 212.382 138.805"/>
<polygon id="CORNERS-l2-o0" class="sticker" style="fill: #ffffff" points="269.918 157.499 256.335 199.301 212.381 199.301 212.382 138.805"/>
</g><g><title>F</title>
<polygon id="CORNERS-l8-o0" class="sticker" style="fill: #008800" points="247.941 319.263 212.381 345.098 176.822 319.263 212.382 270.32"/>
<polygon id="CORNERS-l2-o2" class="sticker" style="fill: #008800" points="212.381 209.823 256.335 209.823 269.918 251.625 212.382 270.32"/>
<polygon id="CORNERS-l19-o1" class="sticker" style="fill: #008800" points="269.918 251.625 283.500 293.428 247.941 319.263 212.382 270.32"/>
<polygon id="CORNERS-l0-o1" class="sticker" style="fill: #008800" points="154.845 251.625 168.427 209.823 212.381 209.823 212.382 270.32"/>
<polygon id="CORNERS-l3-o2" class="sticker" style="fill: #008800" points="176.822 319.263 141.263 293.428 154.845 251.625 212.382 270.32"/>
</g><g><title>L</title>
<polygon id="CORNERS-l4-o0" class="sticker" style="fill: #8800dd" points="87.302 290.176 43.349 290.176 29.766 248.374 87.303 229.68"/>
<polygon id="CORNERS-l0-o2" class="sticker" style="fill: #8800dd" points="122.862 180.736 158.421 206.571 144.839 248.374 87.303 229.68"/>
<polygon id="CORNERS-l3-o1" class="sticker" style="fill: #8800dd" points="144.839 248.374 131.256 290.176 87.302 290.176 87.303 229.68"/>
<polygon id="CORNERS-l1-o1" class="sticker" style="fill: #8800dd" points="51.743 180.736 87.302 154.901 122.862 180.736 87.303 229.68"/>
<polygon id="CORNERS-l5-o2" class="sticker" style="fill: #8800dd" points="29.766 248.374 16.184 206.571 51.743 180.736 87.303 229.68"/>
</g><g><title>BL</title>
<polygon id="CORNERS-l10-o0" class="sticker" style="fill: #ffff00" points="700.480 172.224 664.921 198.059 629.361 172.224 664.921 123.281"/>
<polygon id="CORNERS-l1-o2" class="sticker" style="fill: #ffff00" points="664.921 62.784 708.874 62.784 722.457 104.586 664.921 123.281"/>
<polygon id="CORNERS-l5-o1" class="sticker" style="fill: #ffff00" points="722.457 104.586 736.039 146.389 700.480 172.224 664.921 123.281"/>
<polygon id="CORNERS-l6-o1" class="sticker" style="fill: #ffff00" points="607.384 104.586 620.967 62.784 664.921 62.784 664.921 123.281"/>
<polygon id="CORNERS-l11-o2" class="sticker" style="fill: #ffff00" points="629.361 172.224 593.802 146.389 607.384 104.586 664.921 123.281"/>
</g><g><title>BR</title>
<polygon id="CORNERS-l13-o0" class="sticker" style="fill: #0000ff" points="545.874 172.224 510.315 198.059 474.755 172.224 510.315 123.281"/>
<polygon id="CORNERS-l6-o2" class="sticker" style="fill: #0000ff" points="510.315 62.784 554.269 62.784 567.851 104.586 510.315 123.281"/>
<polygon id="CORNERS-l11-o1" class="sticker" style="fill: #0000ff" points="567.851 104.586 581.433 146.389 545.874 172.224 510.315 123.281"/>
<polygon id="CORNERS-l7-o1" class="sticker" style="fill: #0000ff" points="452.779 104.586 466.361 62.784 510.315 62.784 510.315 123.281"/>
<polygon id="CORNERS-l12-o2" class="sticker" style="fill: #0000ff" points="474.755 172.224 439.196 146.389 452.779 104.586 510.315 123.281"/>
</g><g><title>R</title>
<polygon id="CORNERS-l12-o1" class="sticker" style="fill: #ff0000" points="373.019 180.736 408.579 206.571 394.996 248.374 337.461 229.68"/>
<polygon id="CORNERS-l2-o1" class="sticker" style="fill: #ff0000" points="279.924 248.374 266.341 206.571 301.901 180.736 337.461 229.68"/>
<polygon id="CORNERS-l7-o2" class="sticker" style="fill: #ff0000" points="301.901 180.736 337.460 154.901 373.019 180.736 337.461 229.68"/>
<polygon id="CORNERS-l19-o2" class="sticker" style="fill: #ff0000" points="337.460 290.176 293.506 290.176 279.924 248.374 337.461 229.68"/>
<polygon id="CORNERS-l14-o0" class="sticker" style="fill: #ff0000" points="394.996 248.374 381.414 290.176 337.460 290.176 337.461 229.68"/>
</g><g><title>FR</title>
<polygon id="CORNERS-l16-o1" class="sticker" style="fill: #ffffd0" points="347.220 395.413 333.638 437.215 289.684 437.215 289.685 376.719"/>
<polygon id="CORNERS-l19-o0" class="sticker" style="fill: #ffffd0" points="254.125 327.775 289.684 301.940 325.244 327.775 289.685 376.719"/>
<polygon id="CORNERS-l14-o2" class="sticker" style="fill: #ffffd0" points="325.244 327.775 360.803 353.610 347.220 395.413 289.685 376.719"/>
<polygon id="CORNERS-l8-o1" class="sticker" style="fill: #ffffd0" points="232.148 395.413 218.566 353.610 254.125 327.775 289.685 376.719"/>
<polygon id="CORNERS-l17-o2" class="sticker" style="fill: #ffffd0" points="289.684 437.215 245.730 437.215 232.148 395.413 289.685 376.719"/>
</g><g><title>FL</title>
<polygon id="CORNERS-l17-o1" class="sticker" style="fill: #3399ff" points="192.615 395.413 179.032 437.215 135.078 437.215 135.079 376.719"/>
<polygon id="CORNERS-l3-o0" class="sticker" style="fill: #3399ff" points="99.519 327.775 135.078 301.940 170.638 327.775 135.079 376.719"/>
<polygon id="CORNERS-l8-o2" class="sticker" style="fill: #3399ff" points="170.638 327.775 206.197 353.610 192.615 395.413 135.079 376.719"/>
<polygon id="CORNERS-l4-o1" class="sticker" style="fill: #3399ff" points="77.542 395.413 63.960 353.610 99.519 327.775 135.079 376.719"/>
<polygon id="CORNERS-l9-o2" class="sticker" style="fill: #3399ff" points="135.078 437.215 91.125 437.215 77.542 395.413 135.079 376.719"/>
</g><g><title>DL</title>
<polygon id="CORNERS-l18-o2" class="sticker" style="fill: #ff6633" points="677.137 319.263 641.578 293.428 655.160 251.625 712.697 270.32"/>
<polygon id="CORNERS-l4-o2" class="sticker" style="fill: #ff6633" points="770.233 251.625 783.815 293.428 748.256 319.263 712.697 270.32"/>
<polygon id="CORNERS-l9-o1" class="sticker" style="fill: #ff6633" points="748.256 319.263 712.697 345.098 677.137 319.263 712.697 270.32"/>
<polygon id="CORNERS-l5-o0" class="sticker" style="fill: #ff6633" points="712.697 209.823 756.650 209.823 770.233 251.625 712.697 270.32"/>
<polygon id="CORNERS-l10-o1" class="sticker" style="fill: #ff6633" points="655.160 251.625 668.743 209.823 712.697 209.823 712.697 270.32"/>
</g><g><title>B</title>
<polygon id="CORNERS-l15-o2" class="sticker" style="fill: #99ff00" points="587.618 290.176 543.664 290.176 530.081 248.374 587.618 229.68"/>
<polygon id="CORNERS-l10-o2" class="sticker" style="fill: #99ff00" points="623.177 180.736 658.736 206.571 645.154 248.374 587.618 229.68"/>
<polygon id="CORNERS-l18-o1" class="sticker" style="fill: #99ff00" points="645.154 248.374 631.572 290.176 587.618 290.176 587.618 229.68"/>
<polygon id="CORNERS-l11-o0" class="sticker" style="fill: #99ff00" points="552.058 180.736 587.618 154.901 623.177 180.736 587.618 229.68"/>
<polygon id="CORNERS-l13-o1" class="sticker" style="fill: #99ff00" points="530.081 248.374 516.499 206.571 552.058 180.736 587.618 229.68"/>
</g><g><title>DR</title>
<polygon id="CORNERS-l16-o2" class="sticker" style="fill: #ff66cc" points="498.098 319.263 462.539 345.098 426.980 319.263 462.539 270.32"/>
<polygon id="CORNERS-l13-o2" class="sticker" style="fill: #ff66cc" points="462.539 209.823 506.493 209.823 520.075 251.625 462.539 270.32"/>
<polygon id="CORNERS-l15-o1" class="sticker" style="fill: #ff66cc" points="520.075 251.625 533.658 293.428 498.098 319.263 462.539 270.32"/>
<polygon id="CORNERS-l12-o0" class="sticker" style="fill: #ff66cc" points="405.003 251.625 418.585 209.823 462.539 209.823 462.539 270.32"/>
<polygon id="CORNERS-l14-o1" class="sticker" style="fill: #ff66cc" points="426.980 319.263 391.420 293.428 405.003 251.625 462.539 270.32"/>
</g><g><title>D</title>
<polygon id="CORNERS-l18-o0" class="sticker" style="fill: #999999" points="587.618 300.698 631.572 300.698 645.154 342.500 587.618 361.195"/>
<polygon id="CORNERS-l16-o0" class="sticker" style="fill: #999999" points="552.058 410.138 516.499 384.303 530.081 342.500 587.618 361.195"/>
<polygon id="CORNERS-l15-o0" class="sticker" style="fill: #999999" points="530.081 342.500 543.664 300.698 587.618 300.698 587.618 361.195"/>
<polygon id="CORNERS-l17-o0" class="sticker" style="fill: #999999" points="623.177 410.138 587.618 435.974 552.058 410.138 587.618 361.195"/>
<polygon id="CORNERS-l9-o0" class="sticker" style="fill: #999999" points="645.154 342.500 658.736 384.303 623.177 410.138 587.618 361.195"/>
</g></svg>
`,De,Eo,Qs=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="600px" height="600px" viewBox="-50 -50 600 600" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <title>3x3x3 LL</title>
  <defs>
    <g id="sticker">
        <rect x="0" y="0" width="100" height="100" stroke="black" stroke-width="0.5px" />
    </g>
  </defs>
  <g id="3x3x3-LL" stroke="none" stroke-width="4" style="none" stroke-linejoin="round">
    <use id="SQUARES-l0-o0" href="#sticker" transform="translate( 00, 00)" style="fill: #E23424"/>
    <use id="SQUARES-l1-o0" href="#sticker" transform="translate(100, 00)" style="fill: #AC2A3C"/>
    <use id="SQUARES-l2-o0" href="#sticker" transform="translate(200, 00)" style="fill: #762668"/>
    <use id="SQUARES-l3-o0" href="#sticker" transform="translate(300, 00)" style="fill: #412798"/>
    <use id="SQUARES-l4-o0" href="#sticker" transform="translate(400, 00)" style="fill: #152DC9"/>

    <use id="SQUARES-l5-o0" href="#sticker" transform="translate( 00,100)" style="fill: #E34F27"/>
    <use id="SQUARES-l6-o0" href="#sticker" transform="translate(100,100)" style="fill: #AD4D3E"/>
    <use id="SQUARES-l7-o0" href="#sticker" transform="translate(200,100)" style="fill: #794E6A"/>
    <use id="SQUARES-l8-o0" href="#sticker" transform="translate(300,100)" style="fill: #485399"/>
    <use id="SQUARES-l9-o0" href="#sticker" transform="translate(400,100)" style="fill: #2758CA"/>

    <use id="SQUARES-l10-o0" href="#sticker" transform="translate( 00,200)" style="fill: #E67A30"/>
    <use id="SQUARES-l11-o0" href="#sticker" transform="translate(100,200)" style="fill: #B17A44"/>
    <use id="SQUARES-l12-o0" href="#sticker" transform="translate(200,200)" style="fill: #7F7B6D"/>
    <use id="SQUARES-l13-o0" href="#sticker" transform="translate(300,200)" style="fill: #547F9B"/>
    <use id="SQUARES-l14-o0" href="#sticker" transform="translate(400,200)" style="fill: #3B83CB"/>

    <use id="SQUARES-l15-o0" href="#sticker" transform="translate( 00,300)" style="fill: #EAA93C"/>
    <use id="SQUARES-l16-o0" href="#sticker" transform="translate(100,300)" style="fill: #B8A94C"/>
    <use id="SQUARES-l17-o0" href="#sticker" transform="translate(200,300)" style="fill: #89AA72"/>
    <use id="SQUARES-l18-o0" href="#sticker" transform="translate(300,300)" style="fill: #63AB9E"/>
    <use id="SQUARES-l19-o0" href="#sticker" transform="translate(400,300)" style="fill: #50ADCD"/>

    <use id="SQUARES-l20-o0" href="#sticker" transform="translate( 00,400)" style="fill: #F1DA49"/>
    <use id="SQUARES-l21-o0" href="#sticker" transform="translate(100,400)" style="fill: #C1D957"/>
    <use id="SQUARES-l22-o0" href="#sticker" transform="translate(200,400)" style="fill: #95D878"/>
    <use id="SQUARES-l23-o0" href="#sticker" transform="translate(300,400)" style="fill: #74D7A2"/>
    <use id="SQUARES-l24-o0" href="#sticker" transform="translate(400,400)" style="fill: #64D8D0"/>
  </g>
</svg>`,So,qs=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="546px" height="418px" viewBox="-20 -20 546 418" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<title>redi-cube</title>
<g istroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
  <g transform="translate(1.000000, 1.000000)" fill-rule="nonzero" stroke="#000000" stroke-width="1.6">
    <g id="CORNERS-l0-o0" transform="translate(208.000000, 80.000000)" style="fill: #FFFFFF;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l0-o1" transform="translate(256.000000, 128.000000)" style="fill: #FF0000;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l0-o2" transform="translate(208.000000, 128.000000)" style="fill: #32CD32;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l1-o0" transform="translate(208.000000, 0.000000)" style="fill: #FFFFFF;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l1-o1" transform="translate(384.000000, 128.000000)" style="fill: #2266FF;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l1-o2" transform="translate(336.000000, 128.000000)" style="fill: #FF0000;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l2-o0" transform="translate(128.000000, 0.000000)" style="fill: #FFFFFF;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l2-o1" transform="translate(0.000000, 128.000000)" style="fill: #FFA500;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l2-o2" transform="translate(464.000000, 128.000000)" style="fill: #2266FF;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l3-o0" transform="translate(128.000000, 80.000000)" style="fill: #FFFFFF;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l3-o1" transform="translate(128.000000, 128.000000)" style="fill: #32CD32;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l3-o2" transform="translate(80.000000, 128.000000)" style="fill: #FFA500;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l4-o0" transform="translate(208.000000, 256.000000)" style="fill: #FFFF00;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l4-o1" transform="translate(208.000000, 208.000000)" style="fill: #32CD32;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l4-o2" transform="translate(256.000000, 208.000000)" style="fill: #FF0000;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l5-o0" transform="translate(128.000000, 256.000000)" style="fill: #FFFF00;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l5-o1" transform="translate(80.000000, 208.000000)" style="fill: #FFA500;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l5-o2" transform="translate(128.000000, 208.000000)" style="fill: #32CD32;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l6-o0" transform="translate(128.000000, 336.000000)" style="fill: #FFFF00;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l6-o1" transform="translate(464.000000, 208.000000)" style="fill: #2266FF;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l6-o2" transform="translate(0.000000, 208.000000)" style="fill: #FFA500;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l7-o0" transform="translate(208.000000, 336.000000)" style="fill: #FFFF00;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l7-o1" transform="translate(336.000000, 208.000000)" style="fill: #FF0000;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l7-o2" transform="translate(384.000000, 208.000000)" style="fill: #2266FF;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="EDGES-l0-o0" transform="translate(168.000000, 60.000000)" style="fill: #FFFFFF;">
      <polygon id="Rectangle" points="0 20 20 -8.8817842e-16 40 20 40 60 0 60"></polygon>
    </g>
    <g id="EDGES-l0-o1" transform="translate(168.000000, 128.000000)" style="fill: #32CD32;">
      <polygon id="Rectangle" points="0 0 40 0 40 40 20 60 0 40"></polygon>
    </g>
    <g id="EDGES-l1-o0" transform="translate(188.000000, 40.000000)" style="fill: #FFFFFF;">
      <polygon id="Rectangle" points="20 0 60 0 60 40 20 40 0 20"></polygon>
    </g>
    <g id="EDGES-l1-o1" transform="translate(296.000000, 128.000000)" style="fill: #FF0000;">
      <polygon id="Rectangle" points="0 0 40 0 40 40 20 60 0 40"></polygon>
    </g>
    <g id="EDGES-l2-o0" transform="translate(168.000000, 0.000000)" style="fill: #FFFFFF;">
      <polygon id="Rectangle" points="0 0 40 0 40 40 20 60 0 40"></polygon>
    </g>
    <g id="EDGES-l2-o1" transform="translate(424.000000, 128.000000)" style="fill: #2266FF;">
      <polygon id="Rectangle" points="0 0 40 0 40 40 20 60 0 40"></polygon>
    </g>
    <g id="EDGES-l3-o0" transform="translate(128.000000, 40.000000)" style="fill: #FFFFFF;">
      <polygon id="Rectangle" points="0 0 40 0 60 20 40 40 0 40"></polygon>
    </g>
    <g id="EDGES-l3-o1" transform="translate(40.000000, 128.000000)" style="fill: #FFA500;">
      <polygon id="Rectangle" points="0 0 40 0 40 40 20 60 0 40"></polygon>
    </g>
    <g id="EDGES-l4-o0" transform="translate(168.000000, 256.000000)" style="fill: #FFFF00;">
      <polygon id="Rectangle" points="0 0 40 0 40 40 20 60 0 40"></polygon>
    </g>
    <g id="EDGES-l4-o1" transform="translate(168.000000, 188.000000)" style="fill: #32CD32;">
      <polygon id="Rectangle" points="0 20 20 0 40 20 40 60 0 60"></polygon>
    </g>
    <g id="EDGES-l5-o0" transform="translate(188.000000, 296.000000)" style="fill: #FFFF00;">
      <polygon id="Rectangle" points="20 0 60 0 60 40 20 40 0 20"></polygon>
    </g>
    <g id="EDGES-l5-o1" transform="translate(296.000000, 188.000000)" style="fill: #FF0000;">
      <polygon id="Rectangle" points="0 20 20 0 40 20 40 60 0 60"></polygon>
    </g>
    <g id="EDGES-l6-o0" transform="translate(168.000000, 316.000000)" style="fill: #FFFF00;">
      <polygon id="Rectangle" points="0 20 20 -5.32907052e-14 40 20 40 60 0 60"></polygon>
    </g>
    <g id="EDGES-l6-o1" transform="translate(424.000000, 188.000000)" style="fill: #2266FF;">
      <polygon id="Rectangle" points="0 20 20 -1.77635684e-15 40 20 40 60 0 60"></polygon>
    </g>
    <g id="EDGES-l7-o0" transform="translate(128.000000, 296.000000)" style="fill: #FFFF00;">
      <polygon id="Rectangle" points="0 0 40 0 60 20 40 40 0 40"></polygon>
    </g>
    <g id="EDGES-l7-o1" transform="translate(40.000000, 188.000000)" style="fill: #FFA500;">
      <polygon id="Rectangle" points="0 20 20 0 40 20 40 60 0 60"></polygon>
    </g>
    <g id="EDGES-l8-o0" transform="translate(188.000000, 168.000000)" style="fill: #32CD32;">
      <polygon id="Rectangle" points="20 0 60 0 60 40 20 40 2.66453526e-14 20"></polygon>
    </g>
    <g id="EDGES-l8-o1" transform="translate(256.000000, 168.000000)" style="fill: #FF0000;">
      <polygon id="Rectangle" points="0 0 40 0 60 20 40 40 0 40"></polygon>
    </g>
    <g id="EDGES-l9-o0" transform="translate(128.000000, 168.000000)" style="fill: #32CD32;">
      <polygon id="Rectangle" points="0 0 40 0 60 20 40 40 0 40"></polygon>
    </g>
    <g id="EDGES-l9-o1" transform="translate(60.000000, 168.000000)" style="fill: #FFA500;">
      <polygon id="Rectangle" points="20 0 60 0 60 40 20 40 0 20"></polygon>
    </g>
    <g id="EDGES-l10-o0" transform="translate(384.000000, 168.000000)" style="fill: #2266FF;">
      <polygon id="Rectangle" points="0 0 40 0 60 20 40 40 0 40"></polygon>
    </g>
    <g id="EDGES-l10-o1" transform="translate(316.000000, 168.000000)" style="fill: #FF0000;">
      <polygon id="Rectangle" points="20 0 60 0 60 40 20 40 5.32907052e-14 20"></polygon>
    </g>
    <g id="EDGES-l11-o0" transform="translate(444.000000, 168.000000)" style="fill: #2266FF;">
      <polygon id="Rectangle" points="20 0 60 0 60 40 20 40 -3.55271368e-15 20"></polygon>
    </g>
    <g id="EDGES-l11-o1" transform="translate(0.000000, 168.000000)" style="fill: #FFA500;">
      <polygon id="Rectangle" points="0 0 40 0 60 20 40 40 0 40"></polygon>
    </g>
  </g>
</g>
</svg>
`,Xe=_t(()=>{De=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],Eo={name:"2x2x2",orbits:[{orbitName:"SQUARES",numPieces:25,numOrientations:3}],defaultPattern:{SQUARES:{pieces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24],orientation:De}},moves:{U:{SQUARES:{permutation:[1,2,3,4,0,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24],orientationDelta:De}},"2U":{SQUARES:{permutation:[0,1,2,3,4,6,7,8,9,5,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24],orientationDelta:De}},"3U":{SQUARES:{permutation:[0,1,2,3,4,5,6,7,8,9,11,12,13,14,10,15,16,17,18,19,20,21,22,23,24],orientationDelta:De}},"4U":{SQUARES:{permutation:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,17,18,19,15,20,21,22,23,24],orientationDelta:De}},"5U":{SQUARES:{permutation:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,21,22,23,24,20],orientationDelta:De}},R:{SQUARES:{permutation:[0,1,2,3,9,5,6,7,8,14,10,11,12,13,19,15,16,17,18,24,20,21,22,23,4],orientationDelta:De}},"2R":{SQUARES:{permutation:[0,1,2,8,4,5,6,7,13,9,10,11,12,18,14,15,16,17,23,19,20,21,22,3,24],orientationDelta:De}},"3R":{SQUARES:{permutation:[0,1,7,3,4,5,6,12,8,9,10,11,17,13,14,15,16,22,18,19,20,21,2,23,24],orientationDelta:De}},"4R":{SQUARES:{permutation:[0,6,2,3,4,5,11,7,8,9,10,16,12,13,14,15,21,17,18,19,20,1,22,23,24],orientationDelta:De}},"5R":{SQUARES:{permutation:[5,1,2,3,4,10,6,7,8,9,15,11,12,13,14,20,16,17,18,19,0,21,22,23,24],orientationDelta:De}}},derivedMoves:{L:"5R'","2L":"4R'","3L":"3R'","4L":"2R'","5L":"R'",D:"5U'","2D":"4U'","3D":"3U'","4D":"2U'","5D":"U'",E:"3D",M:"3L"}},So={name:"redi_cube",orbits:[{orbitName:"EDGES",numPieces:12,numOrientations:2},{orbitName:"CORNERS",numPieces:8,numOrientations:3}],defaultPattern:{EDGES:{pieces:[0,1,2,3,4,5,6,7,8,9,10,11],orientation:[0,0,0,0,0,0,0,0,0,0,0,0]},CORNERS:{pieces:[0,1,2,3,4,5,6,7],orientation:[0,0,0,0,0,0,0,0]}},moves:{F:{EDGES:{permutation:[8,0,2,3,4,5,6,7,1,9,10,11],orientationDelta:[0,1,0,0,0,0,0,0,1,0,0,0]},CORNERS:{permutation:[0,1,2,3,4,5,6,7],orientationDelta:[1,0,0,0,0,0,0,0]}},x:{EDGES:{permutation:[4,8,0,9,6,10,2,11,5,7,1,3],orientationDelta:[1,0,1,0,1,0,1,0,0,0,0,0]},CORNERS:{permutation:[4,0,3,5,7,6,2,1],orientationDelta:[2,1,2,1,1,2,1,2]}},y:{EDGES:{permutation:[1,2,3,0,5,6,7,4,10,8,11,9],orientationDelta:[0,0,0,0,0,0,0,0,1,1,1,1]},CORNERS:{permutation:[1,2,3,0,7,4,5,6],orientationDelta:[0,0,0,0,0,0,0,0]}}},derivedMoves:{z:"[x: y]",UR:"[y: F]",U:"[y2: F]",UL:"[y': F]",D:"[x: F]",L:"[z2: F]",R:"[x2: F]",B:"[y2 x: F]"}}}),Ro={};it(Ro,{megaminxLLSVG:()=>Ys});var Ys=`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="360px" height="343px" viewBox="0 0 360 343" version="1.1">
  <title>Megaminx LL</title>
  <defs>
    <g id="bogus">
        <rect x="-10" y="-10" width="1" height="1" stroke="black" stroke-width="0.04px" />
    </g>
  </defs>
  <g fill="none" fill-rule="nonzero" stroke="#000">
    <g style="stroke: black; stroke-width: 6; stroke-linecap: butt; stroke-linejoin: round;">
      <path id="CENTERS-l0-o0" style="fill: white;" d="M 179.5 143.480469 L 137.082031 174.296875 L 153.285156 224.164062 L 205.714844 224.164062 L 221.917969 174.296875 Z M 179.5 143.480469 "/>  />

      <path id="CORNERS-l6-o0" style="fill: white;" d="M 140.175781 92.605469 L 179.5 143.480469 L 218.824219 92.605469 L 179.5 64.035156 Z M 140.175781 92.605469 "/>  />
      <path id="CORNERS-l6-o1" style="fill: yellow;" d="M 125.15625 46.378906 L 140.175781 92.605469 L 179.5 64.035156 L 179.5 6.894531 Z M 125.15625 46.378906 "/> />
      <path id="CORNERS-l6-o2" style="fill: rgb(34, 102, 255);" d="M 179.5 64.035156 L 218.824219 92.605469 L 233.84375 46.378906 L 179.5 6.894531 Z M 179.5 64.035156 "/>  />

      <path id="EDGES-l26-o0" style="fill: white;" d="M 100.851562 121.175781 L 137.082031 174.296875 L 179.5 143.480469 L 140.175781 92.605469 Z M 100.851562 121.175781 "/> />
      <path id="EDGES-l26-o1" style="fill: yellow;" d="M 61.527344 92.605469 L 100.851562 121.175781 L 140.175781 92.605469 L 125.15625 46.378906 Z M 61.527344 92.605469 "/> />

      <path id="CORNERS-l1-o0" style="fill: white;" d="M 76.546875 195.976562 L 137.082031 174.296875 L 100.851562 121.175781 L 61.527344 149.75 Z M 76.546875 195.976562 "/> />
      <path id="CORNERS-l1-o1" style="fill: purple;" d="M 27.9375 195.976562 L 76.546875 195.976562 L 61.527344 149.75 L 7.179688 132.089844 Z M 27.9375 195.976562 "/>  />
      <path id="CORNERS-l1-o2" style="fill: yellow;" d="M 61.527344 149.75 L 100.851562 121.175781 L 61.527344 92.605469 L 7.179688 132.089844 Z M 61.527344 149.75 "/> />

      <path id="EDGES-l1-o0" style="fill: white;" d="M 91.566406 242.207031 L 153.285156 224.164062 L 137.082031 174.296875 L 76.546875 195.976562 Z M 91.566406 242.207031 "/> />
      <path id="EDGES-l1-o1" style="fill: purple;" d="M 52.242188 270.777344 L 91.566406 242.207031 L 76.546875 195.976562 L 27.9375 195.976562 Z M 52.242188 270.777344 "/> />

      <path id="CORNERS-l0-o0" style="fill: white;" d="M 155.195312 288.4375 L 153.285156 224.164062 L 91.566406 242.207031 L 106.585938 288.4375 Z M 155.195312 288.4375 "/> />
      <path id="CORNERS-l0-o1" style="fill: limegreen;" d="M 140.175781 334.664062 L 155.195312 288.4375 L 106.585938 288.4375 L 73 334.664062 Z M 140.175781 334.664062 "/>  />
      <path id="CORNERS-l0-o2" style="fill: purple;" d="M 106.585938 288.4375 L 91.566406 242.207031 L 52.242188 270.777344 L 73 334.664062 Z M 106.585938 288.4375 "/>  />

      <path id="EDGES-l0-o0" style="fill: white;" d="M 203.804688 288.4375 L 205.714844 224.164062 L 153.285156 224.164062 L 155.195312 288.4375 Z M 203.804688 288.4375 "/>  />
      <path id="EDGES-l0-o1" style="fill: limegreen;" d="M 218.824219 334.664062 L 203.804688 288.4375 L 155.195312 288.4375 L 140.175781 334.664062 Z M 218.824219 334.664062 "/>  />

      <path id="CORNERS-l2-o0" style="fill: white;" d="M 267.433594 242.207031 L 205.714844 224.164062 L 203.804688 288.4375 L 252.414062 288.4375 Z M 267.433594 242.207031 "/>  />
      <path id="CORNERS-l2-o1" style="fill: red;" d="M 306.757812 270.777344 L 267.433594 242.207031 L 252.414062 288.4375 L 286 334.664062 Z M 306.757812 270.777344 "/> />
      <path id="CORNERS-l2-o2" style="fill: limegreen;" d="M 252.414062 288.4375 L 203.804688 288.4375 L 218.824219 334.664062 L 286 334.664062 Z M 252.414062 288.4375 "/> />

      <path id="EDGES-l7-o0" style="fill: white;" d="M 282.453125 195.976562 L 221.917969 174.296875 L 205.714844 224.164062 L 267.433594 242.207031 Z M 282.453125 195.976562 "/>  />
      <path id="EDGES-l7-o1" style="fill: red;" d="M 331.0625 195.976562 L 282.453125 195.976562 L 267.433594 242.207031 L 306.757812 270.777344 Z M 331.0625 195.976562 "/>  />

      <path id="CORNERS-l7-o0" style="fill: white;" d="M 258.148438 121.175781 L 221.917969 174.296875 L 282.453125 195.976562 L 297.472656 149.75 Z M 258.148438 121.175781 "/>  />
      <path id="CORNERS-l7-o1" style="fill: rgb(34, 102, 255);" d="M 297.472656 92.605469 L 258.148438 121.175781 L 297.472656 149.75 L 351.820312 132.089844 Z M 297.472656 92.605469 "/>  />
      <path id="CORNERS-l7-o2" style="fill: red;" d="M 297.472656 149.75 L 282.453125 195.976562 L 331.0625 195.976562 L 351.820312 132.089844 Z M 297.472656 149.75 "/>  />

      <path id="EDGES-l6-o0" style="fill: white;" d="M 218.824219 92.605469 L 179.5 143.480469 L 221.917969 174.296875 L 258.148438 121.175781 Z M 218.824219 92.605469 "/> />
      <path id="EDGES-l6-o1" style="fill: rgb(34, 102, 255);" d="M 233.84375 46.378906 L 218.824219 92.605469 L 258.148438 121.175781 L 297.472656 92.605469 Z M 233.84375 46.378906 "/>  />
    </g>
    <g opacity="0">
      <g><title>U</title>
      <polygon id="CENTERS-l0-o1" href="#bogus" style="fill: white"/>
      <polygon id="CENTERS-l0-o2" href="#bogus" style="fill: white"/>
      <polygon id="CENTERS-l0-o3" href="#bogus" style="fill: white"/>
      <polygon id="CENTERS-l0-o4" href="#bogus" style="fill: white"/>
      </g><g><title>F</title>
      <polygon id="EDGES-l8-o0" href="#bogus" style="fill: limegreen"/>
      <polygon id="EDGES-l2-o0" href="#bogus" style="fill: limegreen"/>
      <polygon id="CENTERS-l2-o0" href="#bogus" style="fill: limegreen"/>
      <polygon id="CENTERS-l2-o1" href="#bogus" style="fill: limegreen"/>
      <polygon id="CENTERS-l2-o2" href="#bogus" style="fill: limegreen"/>
      <polygon id="CENTERS-l2-o3" href="#bogus" style="fill: limegreen"/>
      <polygon id="CENTERS-l2-o4" href="#bogus" style="fill: limegreen"/>
      <polygon id="EDGES-l27-o1" href="#bogus" style="fill: limegreen"/>
      <polygon id="CORNERS-l19-o1" href="#bogus" style="fill: limegreen"/>
      <polygon id="CORNERS-l8-o0" href="#bogus" style="fill: limegreen"/>
      <polygon id="EDGES-l3-o0" href="#bogus" style="fill: limegreen"/>
      <polygon id="CORNERS-l3-o2" href="#bogus" style="fill: limegreen"/>
      </g><g><title>L</title>
      <polygon id="EDGES-l5-o1" href="#bogus" style="fill: #660099"/>
      <polygon id="EDGES-l8-o1" href="#bogus" style="fill: #660099"/>
      <polygon id="CENTERS-l3-o0" href="#bogus" style="fill: #660099"/>
      <polygon id="CENTERS-l3-o1" href="#bogus" style="fill: #660099"/>
      <polygon id="CENTERS-l3-o2" href="#bogus" style="fill: #660099"/>
      <polygon id="CENTERS-l3-o3" href="#bogus" style="fill: #660099"/>
      <polygon id="CENTERS-l3-o4" href="#bogus" style="fill: #660099"/>
      <polygon id="EDGES-l4-o1" href="#bogus" style="fill: #660099"/>
      <polygon id="CORNERS-l3-o1" href="#bogus" style="fill: #660099"/>
      <polygon id="CORNERS-l4-o0" href="#bogus" style="fill: #660099"/>
      <polygon id="EDGES-l10-o1" href="#bogus" style="fill: #660099"/>
      <polygon id="CORNERS-l5-o2" href="#bogus" style="fill: #660099"/>
      </g><g><title>BL</title>
      <polygon id="EDGES-l14-o1" href="#bogus" style="fill: yellow"/>
      <polygon id="EDGES-l5-o0" href="#bogus" style="fill: yellow"/>
      <polygon id="CENTERS-l4-o0" href="#bogus" style="fill: yellow"/>
      <polygon id="CENTERS-l4-o1" href="#bogus" style="fill: yellow"/>
      <polygon id="CENTERS-l4-o2" href="#bogus" style="fill: yellow"/>
      <polygon id="CENTERS-l4-o3" href="#bogus" style="fill: yellow"/>
      <polygon id="CENTERS-l4-o4" href="#bogus" style="fill: yellow"/>
      <polygon id="EDGES-l12-o1" href="#bogus" style="fill: yellow"/>
      <polygon id="CORNERS-l5-o1" href="#bogus" style="fill: yellow"/>
      <polygon id="CORNERS-l10-o0" href="#bogus" style="fill: yellow"/>
      <polygon id="EDGES-l16-o0" href="#bogus" style="fill: yellow"/>
      <polygon id="CORNERS-l11-o2" href="#bogus" style="fill: yellow"/>
      </g><g><title>BR</title>
      <polygon id="EDGES-l21-o0" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="EDGES-l14-o0" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="CENTERS-l5-o0" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="CENTERS-l5-o1" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="CENTERS-l5-o2" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="CENTERS-l5-o3" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="CENTERS-l5-o4" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="EDGES-l18-o1" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="CORNERS-l11-o1" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="CORNERS-l13-o0" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="EDGES-l28-o1" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="CORNERS-l12-o2" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      </g><g><title>R</title>
      <polygon id="CORNERS-l19-o2" href="#bogus" style="fill: red"/>
      <polygon id="EDGES-l19-o1" href="#bogus" style="fill: red"/>
      <polygon id="CENTERS-l1-o0" href="#bogus" style="fill: red"/>
      <polygon id="CENTERS-l1-o1" href="#bogus" style="fill: red"/>
      <polygon id="CENTERS-l1-o2" href="#bogus" style="fill: red"/>
      <polygon id="CENTERS-l1-o3" href="#bogus" style="fill: red"/>
      <polygon id="CENTERS-l1-o4" href="#bogus" style="fill: red"/>
      <polygon id="EDGES-l2-o1" href="#bogus" style="fill: red"/>
      <polygon id="EDGES-l21-o1" href="#bogus" style="fill: red"/>
      <polygon id="CORNERS-l12-o1" href="#bogus" style="fill: red"/>
      <polygon id="EDGES-l15-o1" href="#bogus" style="fill: red"/>
      <polygon id="CORNERS-l14-o0" href="#bogus" style="fill: red"/>
      </g><g><title>C</title>
      <polygon id="CORNERS-l8-o1" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="EDGES-l9-o1" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CORNERS-l19-o0" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="EDGES-l19-o0" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CENTERS-l6-o0" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CENTERS-l6-o1" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CENTERS-l6-o2" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CENTERS-l6-o3" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CENTERS-l6-o4" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="EDGES-l27-o0" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="EDGES-l29-o1" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CORNERS-l14-o2" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CORNERS-l16-o1" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="EDGES-l22-o0" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CORNERS-l17-o2" href="#bogus" style="fill: #ffffd0"/>
      </g><g><title>A</title>
      <polygon id="CORNERS-l4-o1" href="#bogus" style="fill: #3399ff"/>
      <polygon id="EDGES-l13-o1" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CORNERS-l3-o0" href="#bogus" style="fill: #3399ff"/>
      <polygon id="EDGES-l3-o1" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CENTERS-l7-o0" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CENTERS-l7-o1" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CENTERS-l7-o2" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CENTERS-l7-o3" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CENTERS-l7-o4" href="#bogus" style="fill: #3399ff"/>
      <polygon id="EDGES-l4-o0" href="#bogus" style="fill: #3399ff"/>
      <polygon id="EDGES-l9-o0" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CORNERS-l8-o2" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CORNERS-l17-o1" href="#bogus" style="fill: #3399ff"/>
      <polygon id="EDGES-l11-o0" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CORNERS-l9-o2" href="#bogus" style="fill: #3399ff"/>
      </g><g><title>I</title>
      <polygon id="CORNERS-l5-o0" href="#bogus" style="fill: #ff6633"/>
      <polygon id="EDGES-l12-o0" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CORNERS-l4-o2" href="#bogus" style="fill: #ff6633"/>
      <polygon id="EDGES-l13-o0" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CENTERS-l8-o0" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CENTERS-l8-o1" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CENTERS-l8-o2" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CENTERS-l8-o3" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CENTERS-l8-o4" href="#bogus" style="fill: #ff6633"/>
      <polygon id="EDGES-l10-o0" href="#bogus" style="fill: #ff6633"/>
      <polygon id="EDGES-l23-o0" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CORNERS-l9-o1" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CORNERS-l18-o2" href="#bogus" style="fill: #ff6633"/>
      <polygon id="EDGES-l17-o0" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CORNERS-l10-o1" href="#bogus" style="fill: #ff6633"/>
      </g><g><title>BF</title>
      <polygon id="CORNERS-l11-o0" href="#bogus" style="fill: #99ff00"/>
      <polygon id="EDGES-l18-o0" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CORNERS-l10-o2" href="#bogus" style="fill: #99ff00"/>
      <polygon id="EDGES-l17-o1" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CENTERS-l10-o0" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CENTERS-l10-o1" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CENTERS-l10-o2" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CENTERS-l10-o3" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CENTERS-l10-o4" href="#bogus" style="fill: #99ff00"/>
      <polygon id="EDGES-l16-o1" href="#bogus" style="fill: #99ff00"/>
      <polygon id="EDGES-l20-o0" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CORNERS-l18-o1" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CORNERS-l15-o2" href="#bogus" style="fill: #99ff00"/>
      <polygon id="EDGES-l24-o1" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CORNERS-l13-o1" href="#bogus" style="fill: #99ff00"/>
      </g><g><title>E</title>
      <polygon id="CORNERS-l12-o0" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="EDGES-l15-o0" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CORNERS-l13-o2" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="EDGES-l24-o0" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CENTERS-l9-o0" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CENTERS-l9-o1" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CENTERS-l9-o2" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CENTERS-l9-o3" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CENTERS-l9-o4" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="EDGES-l28-o0" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="EDGES-l25-o0" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CORNERS-l15-o1" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CORNERS-l16-o2" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="EDGES-l29-o0" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CORNERS-l14-o1" href="#bogus" style="fill: #ff66cc"/>
      </g><g><title>D</title>
      <polygon id="CORNERS-l17-o0" href="#bogus" style="fill: #999999"/>
      <polygon id="EDGES-l11-o1" href="#bogus" style="fill: #999999"/>
      <polygon id="CORNERS-l16-o0" href="#bogus" style="fill: #999999"/>
      <polygon id="EDGES-l25-o1" href="#bogus" style="fill: #999999"/>
      <polygon id="CENTERS-l11-o0" href="#bogus" style="fill: #999999"/>
      <polygon id="CENTERS-l11-o1" href="#bogus" style="fill: #999999"/>
      <polygon id="CENTERS-l11-o2" href="#bogus" style="fill: #999999"/>
      <polygon id="CENTERS-l11-o3" href="#bogus" style="fill: #999999"/>
      <polygon id="CENTERS-l11-o4" href="#bogus" style="fill: #999999"/>
      <polygon id="EDGES-l22-o1" href="#bogus" style="fill: #999999"/>
      <polygon id="EDGES-l20-o1" href="#bogus" style="fill: #999999"/>
      <polygon id="CORNERS-l15-o0" href="#bogus" style="fill: #999999"/>
      <polygon id="CORNERS-l18-o0" href="#bogus" style="fill: #999999"/>
      <polygon id="EDGES-l23-o1" href="#bogus" style="fill: #999999"/>
      <polygon id="CORNERS-l9-o0" href="#bogus" style="fill: #999999"/>
      </g>
    </g>
  </g>
</svg>
`,Zs=()=>{},wo=xn((t,e)=>{(function(r){function i(R){return parseInt(R)===R}function o(R){if(!i(R.length))return!1;for(var N=0;N<R.length;N++)if(!i(R[N])||R[N]<0||R[N]>255)return!1;return!0}function n(R,N){if(R.buffer&&R.name==="Uint8Array")return N&&(R.slice?R=R.slice():R=Array.prototype.slice.call(R)),R;if(Array.isArray(R)){if(!o(R))throw new Error("Array contains invalid value: "+R);return new Uint8Array(R)}if(i(R.length)&&o(R))return new Uint8Array(R);throw new Error("unsupported array-like object")}function s(R){return new Uint8Array(R)}function l(R,N,M,O,x){(O!=null||x!=null)&&(R.slice?R=R.slice(O,x):R=Array.prototype.slice.call(R,O,x)),N.set(R,M)}var a=(function(){function R(M){var O=[],x=0;for(M=encodeURI(M);x<M.length;){var H=M.charCodeAt(x++);H===37?(O.push(parseInt(M.substr(x,2),16)),x+=2):O.push(H)}return n(O)}function N(M){for(var O=[],x=0;x<M.length;){var H=M[x];H<128?(O.push(String.fromCharCode(H)),x++):H>191&&H<224?(O.push(String.fromCharCode((H&31)<<6|M[x+1]&63)),x+=2):(O.push(String.fromCharCode((H&15)<<12|(M[x+1]&63)<<6|M[x+2]&63)),x+=3)}return O.join("")}return{toBytes:R,fromBytes:N}})(),d=(function(){function R(O){for(var x=[],H=0;H<O.length;H+=2)x.push(parseInt(O.substr(H,2),16));return x}var N="0123456789abcdef";function M(O){for(var x=[],H=0;H<O.length;H++){var ne=O[H];x.push(N[(ne&240)>>4]+N[ne&15])}return x.join("")}return{toBytes:R,fromBytes:M}})(),u={16:10,24:12,32:14},y=[1,2,4,8,16,32,64,128,27,54,108,216,171,77,154,47,94,188,99,198,151,53,106,212,179,125,250,239,197,145],m=[99,124,119,123,242,107,111,197,48,1,103,43,254,215,171,118,202,130,201,125,250,89,71,240,173,212,162,175,156,164,114,192,183,253,147,38,54,63,247,204,52,165,229,241,113,216,49,21,4,199,35,195,24,150,5,154,7,18,128,226,235,39,178,117,9,131,44,26,27,110,90,160,82,59,214,179,41,227,47,132,83,209,0,237,32,252,177,91,106,203,190,57,74,76,88,207,208,239,170,251,67,77,51,133,69,249,2,127,80,60,159,168,81,163,64,143,146,157,56,245,188,182,218,33,16,255,243,210,205,12,19,236,95,151,68,23,196,167,126,61,100,93,25,115,96,129,79,220,34,42,144,136,70,238,184,20,222,94,11,219,224,50,58,10,73,6,36,92,194,211,172,98,145,149,228,121,231,200,55,109,141,213,78,169,108,86,244,234,101,122,174,8,186,120,37,46,28,166,180,198,232,221,116,31,75,189,139,138,112,62,181,102,72,3,246,14,97,53,87,185,134,193,29,158,225,248,152,17,105,217,142,148,155,30,135,233,206,85,40,223,140,161,137,13,191,230,66,104,65,153,45,15,176,84,187,22],h=[82,9,106,213,48,54,165,56,191,64,163,158,129,243,215,251,124,227,57,130,155,47,255,135,52,142,67,68,196,222,233,203,84,123,148,50,166,194,35,61,238,76,149,11,66,250,195,78,8,46,161,102,40,217,36,178,118,91,162,73,109,139,209,37,114,248,246,100,134,104,152,22,212,164,92,204,93,101,182,146,108,112,72,80,253,237,185,218,94,21,70,87,167,141,157,132,144,216,171,0,140,188,211,10,247,228,88,5,184,179,69,6,208,44,30,143,202,63,15,2,193,175,189,3,1,19,138,107,58,145,17,65,79,103,220,234,151,242,207,206,240,180,230,115,150,172,116,34,231,173,53,133,226,249,55,232,28,117,223,110,71,241,26,113,29,41,197,137,111,183,98,14,170,24,190,27,252,86,62,75,198,210,121,32,154,219,192,254,120,205,90,244,31,221,168,51,136,7,199,49,177,18,16,89,39,128,236,95,96,81,127,169,25,181,74,13,45,229,122,159,147,201,156,239,160,224,59,77,174,42,245,176,200,235,187,60,131,83,153,97,23,43,4,126,186,119,214,38,225,105,20,99,85,33,12,125],f=[3328402341,4168907908,4000806809,4135287693,4294111757,3597364157,3731845041,2445657428,1613770832,33620227,3462883241,1445669757,3892248089,3050821474,1303096294,3967186586,2412431941,528646813,2311702848,4202528135,4026202645,2992200171,2387036105,4226871307,1101901292,3017069671,1604494077,1169141738,597466303,1403299063,3832705686,2613100635,1974974402,3791519004,1033081774,1277568618,1815492186,2118074177,4126668546,2211236943,1748251740,1369810420,3521504564,4193382664,3799085459,2883115123,1647391059,706024767,134480908,2512897874,1176707941,2646852446,806885416,932615841,168101135,798661301,235341577,605164086,461406363,3756188221,3454790438,1311188841,2142417613,3933566367,302582043,495158174,1479289972,874125870,907746093,3698224818,3025820398,1537253627,2756858614,1983593293,3084310113,2108928974,1378429307,3722699582,1580150641,327451799,2790478837,3117535592,0,3253595436,1075847264,3825007647,2041688520,3059440621,3563743934,2378943302,1740553945,1916352843,2487896798,2555137236,2958579944,2244988746,3151024235,3320835882,1336584933,3992714006,2252555205,2588757463,1714631509,293963156,2319795663,3925473552,67240454,4269768577,2689618160,2017213508,631218106,1269344483,2723238387,1571005438,2151694528,93294474,1066570413,563977660,1882732616,4059428100,1673313503,2008463041,2950355573,1109467491,537923632,3858759450,4260623118,3218264685,2177748300,403442708,638784309,3287084079,3193921505,899127202,2286175436,773265209,2479146071,1437050866,4236148354,2050833735,3362022572,3126681063,840505643,3866325909,3227541664,427917720,2655997905,2749160575,1143087718,1412049534,999329963,193497219,2353415882,3354324521,1807268051,672404540,2816401017,3160301282,369822493,2916866934,3688947771,1681011286,1949973070,336202270,2454276571,201721354,1210328172,3093060836,2680341085,3184776046,1135389935,3294782118,965841320,831886756,3554993207,4068047243,3588745010,2345191491,1849112409,3664604599,26054028,2983581028,2622377682,1235855840,3630984372,2891339514,4092916743,3488279077,3395642799,4101667470,1202630377,268961816,1874508501,4034427016,1243948399,1546530418,941366308,1470539505,1941222599,2546386513,3421038627,2715671932,3899946140,1042226977,2521517021,1639824860,227249030,260737669,3765465232,2084453954,1907733956,3429263018,2420656344,100860677,4160157185,470683154,3261161891,1781871967,2924959737,1773779408,394692241,2579611992,974986535,664706745,3655459128,3958962195,731420851,571543859,3530123707,2849626480,126783113,865375399,765172662,1008606754,361203602,3387549984,2278477385,2857719295,1344809080,2782912378,59542671,1503764984,160008576,437062935,1707065306,3622233649,2218934982,3496503480,2185314755,697932208,1512910199,504303377,2075177163,2824099068,1841019862,739644986],c=[2781242211,2230877308,2582542199,2381740923,234877682,3184946027,2984144751,1418839493,1348481072,50462977,2848876391,2102799147,434634494,1656084439,3863849899,2599188086,1167051466,2636087938,1082771913,2281340285,368048890,3954334041,3381544775,201060592,3963727277,1739838676,4250903202,3930435503,3206782108,4149453988,2531553906,1536934080,3262494647,484572669,2923271059,1783375398,1517041206,1098792767,49674231,1334037708,1550332980,4098991525,886171109,150598129,2481090929,1940642008,1398944049,1059722517,201851908,1385547719,1699095331,1587397571,674240536,2704774806,252314885,3039795866,151914247,908333586,2602270848,1038082786,651029483,1766729511,3447698098,2682942837,454166793,2652734339,1951935532,775166490,758520603,3000790638,4004797018,4217086112,4137964114,1299594043,1639438038,3464344499,2068982057,1054729187,1901997871,2534638724,4121318227,1757008337,0,750906861,1614815264,535035132,3363418545,3988151131,3201591914,1183697867,3647454910,1265776953,3734260298,3566750796,3903871064,1250283471,1807470800,717615087,3847203498,384695291,3313910595,3617213773,1432761139,2484176261,3481945413,283769337,100925954,2180939647,4037038160,1148730428,3123027871,3813386408,4087501137,4267549603,3229630528,2315620239,2906624658,3156319645,1215313976,82966005,3747855548,3245848246,1974459098,1665278241,807407632,451280895,251524083,1841287890,1283575245,337120268,891687699,801369324,3787349855,2721421207,3431482436,959321879,1469301956,4065699751,2197585534,1199193405,2898814052,3887750493,724703513,2514908019,2696962144,2551808385,3516813135,2141445340,1715741218,2119445034,2872807568,2198571144,3398190662,700968686,3547052216,1009259540,2041044702,3803995742,487983883,1991105499,1004265696,1449407026,1316239930,504629770,3683797321,168560134,1816667172,3837287516,1570751170,1857934291,4014189740,2797888098,2822345105,2754712981,936633572,2347923833,852879335,1133234376,1500395319,3084545389,2348912013,1689376213,3533459022,3762923945,3034082412,4205598294,133428468,634383082,2949277029,2398386810,3913789102,403703816,3580869306,2297460856,1867130149,1918643758,607656988,4049053350,3346248884,1368901318,600565992,2090982877,2632479860,557719327,3717614411,3697393085,2249034635,2232388234,2430627952,1115438654,3295786421,2865522278,3633334344,84280067,33027830,303828494,2747425121,1600795957,4188952407,3496589753,2434238086,1486471617,658119965,3106381470,953803233,334231800,3005978776,857870609,3151128937,1890179545,2298973838,2805175444,3056442267,574365214,2450884487,550103529,1233637070,4289353045,2018519080,2057691103,2399374476,4166623649,2148108681,387583245,3664101311,836232934,3330556482,3100665960,3280093505,2955516313,2002398509,287182607,3413881008,4238890068,3597515707,975967766],E=[1671808611,2089089148,2006576759,2072901243,4061003762,1807603307,1873927791,3310653893,810573872,16974337,1739181671,729634347,4263110654,3613570519,2883997099,1989864566,3393556426,2191335298,3376449993,2106063485,4195741690,1508618841,1204391495,4027317232,2917941677,3563566036,2734514082,2951366063,2629772188,2767672228,1922491506,3227229120,3082974647,4246528509,2477669779,644500518,911895606,1061256767,4144166391,3427763148,878471220,2784252325,3845444069,4043897329,1905517169,3631459288,827548209,356461077,67897348,3344078279,593839651,3277757891,405286936,2527147926,84871685,2595565466,118033927,305538066,2157648768,3795705826,3945188843,661212711,2999812018,1973414517,152769033,2208177539,745822252,439235610,455947803,1857215598,1525593178,2700827552,1391895634,994932283,3596728278,3016654259,695947817,3812548067,795958831,2224493444,1408607827,3513301457,0,3979133421,543178784,4229948412,2982705585,1542305371,1790891114,3410398667,3201918910,961245753,1256100938,1289001036,1491644504,3477767631,3496721360,4012557807,2867154858,4212583931,1137018435,1305975373,861234739,2241073541,1171229253,4178635257,33948674,2139225727,1357946960,1011120188,2679776671,2833468328,1374921297,2751356323,1086357568,2408187279,2460827538,2646352285,944271416,4110742005,3168756668,3066132406,3665145818,560153121,271589392,4279952895,4077846003,3530407890,3444343245,202643468,322250259,3962553324,1608629855,2543990167,1154254916,389623319,3294073796,2817676711,2122513534,1028094525,1689045092,1575467613,422261273,1939203699,1621147744,2174228865,1339137615,3699352540,577127458,712922154,2427141008,2290289544,1187679302,3995715566,3100863416,339486740,3732514782,1591917662,186455563,3681988059,3762019296,844522546,978220090,169743370,1239126601,101321734,611076132,1558493276,3260915650,3547250131,2901361580,1655096418,2443721105,2510565781,3828863972,2039214713,3878868455,3359869896,928607799,1840765549,2374762893,3580146133,1322425422,2850048425,1823791212,1459268694,4094161908,3928346602,1706019429,2056189050,2934523822,135794696,3134549946,2022240376,628050469,779246638,472135708,2800834470,3032970164,3327236038,3894660072,3715932637,1956440180,522272287,1272813131,3185336765,2340818315,2323976074,1888542832,1044544574,3049550261,1722469478,1222152264,50660867,4127324150,236067854,1638122081,895445557,1475980887,3117443513,2257655686,3243809217,489110045,2662934430,3778599393,4162055160,2561878936,288563729,1773916777,3648039385,2391345038,2493985684,2612407707,505560094,2274497927,3911240169,3460925390,1442818645,678973480,3749357023,2358182796,2717407649,2306869641,219617805,3218761151,3862026214,1120306242,1756942440,1103331905,2578459033,762796589,252780047,2966125488,1425844308,3151392187,372911126],D=[1667474886,2088535288,2004326894,2071694838,4075949567,1802223062,1869591006,3318043793,808472672,16843522,1734846926,724270422,4278065639,3621216949,2880169549,1987484396,3402253711,2189597983,3385409673,2105378810,4210693615,1499065266,1195886990,4042263547,2913856577,3570689971,2728590687,2947541573,2627518243,2762274643,1920112356,3233831835,3082273397,4261223649,2475929149,640051788,909531756,1061110142,4160160501,3435941763,875846760,2779116625,3857003729,4059105529,1903268834,3638064043,825316194,353713962,67374088,3351728789,589522246,3284360861,404236336,2526454071,84217610,2593830191,117901582,303183396,2155911963,3806477791,3958056653,656894286,2998062463,1970642922,151591698,2206440989,741110872,437923380,454765878,1852748508,1515908788,2694904667,1381168804,993742198,3604373943,3014905469,690584402,3823320797,791638366,2223281939,1398011302,3520161977,0,3991743681,538992704,4244381667,2981218425,1532751286,1785380564,3419096717,3200178535,960056178,1246420628,1280103576,1482221744,3486468741,3503319995,4025428677,2863326543,4227536621,1128514950,1296947098,859002214,2240123921,1162203018,4193849577,33687044,2139062782,1347481760,1010582648,2678045221,2829640523,1364325282,2745433693,1077985408,2408548869,2459086143,2644360225,943212656,4126475505,3166494563,3065430391,3671750063,555836226,269496352,4294908645,4092792573,3537006015,3452783745,202118168,320025894,3974901699,1600119230,2543297077,1145359496,387397934,3301201811,2812801621,2122220284,1027426170,1684319432,1566435258,421079858,1936954854,1616945344,2172753945,1330631070,3705438115,572679748,707427924,2425400123,2290647819,1179044492,4008585671,3099120491,336870440,3739122087,1583276732,185277718,3688593069,3772791771,842159716,976899700,168435220,1229577106,101059084,606366792,1549591736,3267517855,3553849021,2897014595,1650632388,2442242105,2509612081,3840161747,2038008818,3890688725,3368567691,926374254,1835907034,2374863873,3587531953,1313788572,2846482505,1819063512,1448540844,4109633523,3941213647,1701162954,2054852340,2930698567,134748176,3132806511,2021165296,623210314,774795868,471606328,2795958615,3031746419,3334885783,3907527627,3722280097,1953799400,522133822,1263263126,3183336545,2341176845,2324333839,1886425312,1044267644,3048588401,1718004428,1212733584,50529542,4143317495,235803164,1633788866,892690282,1465383342,3115962473,2256965911,3250673817,488449850,2661202215,3789633753,4177007595,2560144171,286339874,1768537042,3654906025,2391705863,2492770099,2610673197,505291324,2273808917,3924369609,3469625735,1431699370,673740880,3755965093,2358021891,2711746649,2307489801,218961690,3217021541,3873845719,1111672452,1751693520,1094828930,2576986153,757954394,252645662,2964376443,1414855848,3149649517,370555436],k=[1374988112,2118214995,437757123,975658646,1001089995,530400753,2902087851,1273168787,540080725,2910219766,2295101073,4110568485,1340463100,3307916247,641025152,3043140495,3736164937,632953703,1172967064,1576976609,3274667266,2169303058,2370213795,1809054150,59727847,361929877,3211623147,2505202138,3569255213,1484005843,1239443753,2395588676,1975683434,4102977912,2572697195,666464733,3202437046,4035489047,3374361702,2110667444,1675577880,3843699074,2538681184,1649639237,2976151520,3144396420,4269907996,4178062228,1883793496,2403728665,2497604743,1383856311,2876494627,1917518562,3810496343,1716890410,3001755655,800440835,2261089178,3543599269,807962610,599762354,33778362,3977675356,2328828971,2809771154,4077384432,1315562145,1708848333,101039829,3509871135,3299278474,875451293,2733856160,92987698,2767645557,193195065,1080094634,1584504582,3178106961,1042385657,2531067453,3711829422,1306967366,2438237621,1908694277,67556463,1615861247,429456164,3602770327,2302690252,1742315127,2968011453,126454664,3877198648,2043211483,2709260871,2084704233,4169408201,0,159417987,841739592,504459436,1817866830,4245618683,260388950,1034867998,908933415,168810852,1750902305,2606453969,607530554,202008497,2472011535,3035535058,463180190,2160117071,1641816226,1517767529,470948374,3801332234,3231722213,1008918595,303765277,235474187,4069246893,766945465,337553864,1475418501,2943682380,4003061179,2743034109,4144047775,1551037884,1147550661,1543208500,2336434550,3408119516,3069049960,3102011747,3610369226,1113818384,328671808,2227573024,2236228733,3535486456,2935566865,3341394285,496906059,3702665459,226906860,2009195472,733156972,2842737049,294930682,1206477858,2835123396,2700099354,1451044056,573804783,2269728455,3644379585,2362090238,2564033334,2801107407,2776292904,3669462566,1068351396,742039012,1350078989,1784663195,1417561698,4136440770,2430122216,775550814,2193862645,2673705150,1775276924,1876241833,3475313331,3366754619,270040487,3902563182,3678124923,3441850377,1851332852,3969562369,2203032232,3868552805,2868897406,566021896,4011190502,3135740889,1248802510,3936291284,699432150,832877231,708780849,3332740144,899835584,1951317047,4236429990,3767586992,866637845,4043610186,1106041591,2144161806,395441711,1984812685,1139781709,3433712980,3835036895,2664543715,1282050075,3240894392,1181045119,2640243204,25965917,4203181171,4211818798,3009879386,2463879762,3910161971,1842759443,2597806476,933301370,1509430414,3943906441,3467192302,3076639029,3776767469,2051518780,2631065433,1441952575,404016761,1942435775,1408749034,1610459739,3745345300,2017778566,3400528769,3110650942,941896748,3265478751,371049330,3168937228,675039627,4279080257,967311729,135050206,3635733660,1683407248,2076935265,3576870512,1215061108,3501741890],S=[1347548327,1400783205,3273267108,2520393566,3409685355,4045380933,2880240216,2471224067,1428173050,4138563181,2441661558,636813900,4233094615,3620022987,2149987652,2411029155,1239331162,1730525723,2554718734,3781033664,46346101,310463728,2743944855,3328955385,3875770207,2501218972,3955191162,3667219033,768917123,3545789473,692707433,1150208456,1786102409,2029293177,1805211710,3710368113,3065962831,401639597,1724457132,3028143674,409198410,2196052529,1620529459,1164071807,3769721975,2226875310,486441376,2499348523,1483753576,428819965,2274680428,3075636216,598438867,3799141122,1474502543,711349675,129166120,53458370,2592523643,2782082824,4063242375,2988687269,3120694122,1559041666,730517276,2460449204,4042459122,2706270690,3446004468,3573941694,533804130,2328143614,2637442643,2695033685,839224033,1973745387,957055980,2856345839,106852767,1371368976,4181598602,1033297158,2933734917,1179510461,3046200461,91341917,1862534868,4284502037,605657339,2547432937,3431546947,2003294622,3182487618,2282195339,954669403,3682191598,1201765386,3917234703,3388507166,0,2198438022,1211247597,2887651696,1315723890,4227665663,1443857720,507358933,657861945,1678381017,560487590,3516619604,975451694,2970356327,261314535,3535072918,2652609425,1333838021,2724322336,1767536459,370938394,182621114,3854606378,1128014560,487725847,185469197,2918353863,3106780840,3356761769,2237133081,1286567175,3152976349,4255350624,2683765030,3160175349,3309594171,878443390,1988838185,3704300486,1756818940,1673061617,3403100636,272786309,1075025698,545572369,2105887268,4174560061,296679730,1841768865,1260232239,4091327024,3960309330,3497509347,1814803222,2578018489,4195456072,575138148,3299409036,446754879,3629546796,4011996048,3347532110,3252238545,4270639778,915985419,3483825537,681933534,651868046,2755636671,3828103837,223377554,2607439820,1649704518,3270937875,3901806776,1580087799,4118987695,3198115200,2087309459,2842678573,3016697106,1003007129,2802849917,1860738147,2077965243,164439672,4100872472,32283319,2827177882,1709610350,2125135846,136428751,3874428392,3652904859,3460984630,3572145929,3593056380,2939266226,824852259,818324884,3224740454,930369212,2801566410,2967507152,355706840,1257309336,4148292826,243256656,790073846,2373340630,1296297904,1422699085,3756299780,3818836405,457992840,3099667487,2135319889,77422314,1560382517,1945798516,788204353,1521706781,1385356242,870912086,325965383,2358957921,2050466060,2388260884,2313884476,4006521127,901210569,3990953189,1014646705,1503449823,1062597235,2031621326,3212035895,3931371469,1533017514,350174575,2256028891,2177544179,1052338372,741876788,1606591296,1914052035,213705253,2334669897,1107234197,1899603969,3725069491,2631447780,2422494913,1635502980,1893020342,1950903388,1120974935],b=[2807058932,1699970625,2764249623,1586903591,1808481195,1173430173,1487645946,59984867,4199882800,1844882806,1989249228,1277555970,3623636965,3419915562,1149249077,2744104290,1514790577,459744698,244860394,3235995134,1963115311,4027744588,2544078150,4190530515,1608975247,2627016082,2062270317,1507497298,2200818878,567498868,1764313568,3359936201,2305455554,2037970062,1047239e3,1910319033,1337376481,2904027272,2892417312,984907214,1243112415,830661914,861968209,2135253587,2011214180,2927934315,2686254721,731183368,1750626376,4246310725,1820824798,4172763771,3542330227,48394827,2404901663,2871682645,671593195,3254988725,2073724613,145085239,2280796200,2779915199,1790575107,2187128086,472615631,3029510009,4075877127,3802222185,4107101658,3201631749,1646252340,4270507174,1402811438,1436590835,3778151818,3950355702,3963161475,4020912224,2667994737,273792366,2331590177,104699613,95345982,3175501286,2377486676,1560637892,3564045318,369057872,4213447064,3919042237,1137477952,2658625497,1119727848,2340947849,1530455833,4007360968,172466556,266959938,516552836,0,2256734592,3980931627,1890328081,1917742170,4294704398,945164165,3575528878,958871085,3647212047,2787207260,1423022939,775562294,1739656202,3876557655,2530391278,2443058075,3310321856,547512796,1265195639,437656594,3121275539,719700128,3762502690,387781147,218828297,3350065803,2830708150,2848461854,428169201,122466165,3720081049,1627235199,648017665,4122762354,1002783846,2117360635,695634755,3336358691,4234721005,4049844452,3704280881,2232435299,574624663,287343814,612205898,1039717051,840019705,2708326185,793451934,821288114,1391201670,3822090177,376187827,3113855344,1224348052,1679968233,2361698556,1058709744,752375421,2431590963,1321699145,3519142200,2734591178,188127444,2177869557,3727205754,2384911031,3215212461,2648976442,2450346104,3432737375,1180849278,331544205,3102249176,4150144569,2952102595,2159976285,2474404304,766078933,313773861,2570832044,2108100632,1668212892,3145456443,2013908262,418672217,3070356634,2594734927,1852171925,3867060991,3473416636,3907448597,2614737639,919489135,164948639,2094410160,2997825956,590424639,2486224549,1723872674,3157750862,3399941250,3501252752,3625268135,2555048196,3673637356,1343127501,4130281361,3599595085,2957853679,1297403050,81781910,3051593425,2283490410,532201772,1367295589,3926170974,895287692,1953757831,1093597963,492483431,3528626907,1446242576,1192455638,1636604631,209336225,344873464,1015671571,669961897,3375740769,3857572124,2973530695,3747192018,1933530610,3464042516,935293895,3454686199,2858115069,1863638845,3683022916,4085369519,3292445032,875313188,1080017571,3279033885,621591778,1233856572,2504130317,24197544,3017672716,3835484340,3247465558,2220981195,3060847922,1551124588,1463996600],U=[4104605777,1097159550,396673818,660510266,2875968315,2638606623,4200115116,3808662347,821712160,1986918061,3430322568,38544885,3856137295,718002117,893681702,1654886325,2975484382,3122358053,3926825029,4274053469,796197571,1290801793,1184342925,3556361835,2405426947,2459735317,1836772287,1381620373,3196267988,1948373848,3764988233,3385345166,3263785589,2390325492,1480485785,3111247143,3780097726,2293045232,548169417,3459953789,3746175075,439452389,1362321559,1400849762,1685577905,1806599355,2174754046,137073913,1214797936,1174215055,3731654548,2079897426,1943217067,1258480242,529487843,1437280870,3945269170,3049390895,3313212038,923313619,679998e3,3215307299,57326082,377642221,3474729866,2041877159,133361907,1776460110,3673476453,96392454,878845905,2801699524,777231668,4082475170,2330014213,4142626212,2213296395,1626319424,1906247262,1846563261,562755902,3708173718,1040559837,3871163981,1418573201,3294430577,114585348,1343618912,2566595609,3186202582,1078185097,3651041127,3896688048,2307622919,425408743,3371096953,2081048481,1108339068,2216610296,0,2156299017,736970802,292596766,1517440620,251657213,2235061775,2933202493,758720310,265905162,1554391400,1532285339,908999204,174567692,1474760595,4002861748,2610011675,3234156416,3693126241,2001430874,303699484,2478443234,2687165888,585122620,454499602,151849742,2345119218,3064510765,514443284,4044981591,1963412655,2581445614,2137062819,19308535,1928707164,1715193156,4219352155,1126790795,600235211,3992742070,3841024952,836553431,1669664834,2535604243,3323011204,1243905413,3141400786,4180808110,698445255,2653899549,2989552604,2253581325,3252932727,3004591147,1891211689,2487810577,3915653703,4237083816,4030667424,2100090966,865136418,1229899655,953270745,3399679628,3557504664,4118925222,2061379749,3079546586,2915017791,983426092,2022837584,1607244650,2118541908,2366882550,3635996816,972512814,3283088770,1568718495,3499326569,3576539503,621982671,2895723464,410887952,2623762152,1002142683,645401037,1494807662,2595684844,1335535747,2507040230,4293295786,3167684641,367585007,3885750714,1865862730,2668221674,2960971305,2763173681,1059270954,2777952454,2724642869,1320957812,2194319100,2429595872,2815956275,77089521,3973773121,3444575871,2448830231,1305906550,4021308739,2857194700,2516901860,3518358430,1787304780,740276417,1699839814,1592394909,2352307457,2272556026,188821243,1729977011,3687994002,274084841,3594982253,3613494426,2701949495,4162096729,322734571,2837966542,1640576439,484830689,1202797690,3537852828,4067639125,349075736,3342319475,4157467219,4255800159,1030690015,1155237496,2951971274,1757691577,607398968,2738905026,499347990,3794078908,1011452712,227885567,2818666809,213114376,3034881240,1455525988,3414450555,850817237,1817998408,3092726480],j=[0,235474187,470948374,303765277,941896748,908933415,607530554,708780849,1883793496,2118214995,1817866830,1649639237,1215061108,1181045119,1417561698,1517767529,3767586992,4003061179,4236429990,4069246893,3635733660,3602770327,3299278474,3400528769,2430122216,2664543715,2362090238,2193862645,2835123396,2801107407,3035535058,3135740889,3678124923,3576870512,3341394285,3374361702,3810496343,3977675356,4279080257,4043610186,2876494627,2776292904,3076639029,3110650942,2472011535,2640243204,2403728665,2169303058,1001089995,899835584,666464733,699432150,59727847,226906860,530400753,294930682,1273168787,1172967064,1475418501,1509430414,1942435775,2110667444,1876241833,1641816226,2910219766,2743034109,2976151520,3211623147,2505202138,2606453969,2302690252,2269728455,3711829422,3543599269,3240894392,3475313331,3843699074,3943906441,4178062228,4144047775,1306967366,1139781709,1374988112,1610459739,1975683434,2076935265,1775276924,1742315127,1034867998,866637845,566021896,800440835,92987698,193195065,429456164,395441711,1984812685,2017778566,1784663195,1683407248,1315562145,1080094634,1383856311,1551037884,101039829,135050206,437757123,337553864,1042385657,807962610,573804783,742039012,2531067453,2564033334,2328828971,2227573024,2935566865,2700099354,3001755655,3168937228,3868552805,3902563182,4203181171,4102977912,3736164937,3501741890,3265478751,3433712980,1106041591,1340463100,1576976609,1408749034,2043211483,2009195472,1708848333,1809054150,832877231,1068351396,766945465,599762354,159417987,126454664,361929877,463180190,2709260871,2943682380,3178106961,3009879386,2572697195,2538681184,2236228733,2336434550,3509871135,3745345300,3441850377,3274667266,3910161971,3877198648,4110568485,4211818798,2597806476,2497604743,2261089178,2295101073,2733856160,2902087851,3202437046,2968011453,3936291284,3835036895,4136440770,4169408201,3535486456,3702665459,3467192302,3231722213,2051518780,1951317047,1716890410,1750902305,1113818384,1282050075,1584504582,1350078989,168810852,67556463,371049330,404016761,841739592,1008918595,775550814,540080725,3969562369,3801332234,4035489047,4269907996,3569255213,3669462566,3366754619,3332740144,2631065433,2463879762,2160117071,2395588676,2767645557,2868897406,3102011747,3069049960,202008497,33778362,270040487,504459436,875451293,975658646,675039627,641025152,2084704233,1917518562,1615861247,1851332852,1147550661,1248802510,1484005843,1451044056,933301370,967311729,733156972,632953703,260388950,25965917,328671808,496906059,1206477858,1239443753,1543208500,1441952575,2144161806,1908694277,1675577880,1842759443,3610369226,3644379585,3408119516,3307916247,4011190502,3776767469,4077384432,4245618683,2809771154,2842737049,3144396420,3043140495,2673705150,2438237621,2203032232,2370213795],V=[0,185469197,370938394,487725847,741876788,657861945,975451694,824852259,1483753576,1400783205,1315723890,1164071807,1950903388,2135319889,1649704518,1767536459,2967507152,3152976349,2801566410,2918353863,2631447780,2547432937,2328143614,2177544179,3901806776,3818836405,4270639778,4118987695,3299409036,3483825537,3535072918,3652904859,2077965243,1893020342,1841768865,1724457132,1474502543,1559041666,1107234197,1257309336,598438867,681933534,901210569,1052338372,261314535,77422314,428819965,310463728,3409685355,3224740454,3710368113,3593056380,3875770207,3960309330,4045380933,4195456072,2471224067,2554718734,2237133081,2388260884,3212035895,3028143674,2842678573,2724322336,4138563181,4255350624,3769721975,3955191162,3667219033,3516619604,3431546947,3347532110,2933734917,2782082824,3099667487,3016697106,2196052529,2313884476,2499348523,2683765030,1179510461,1296297904,1347548327,1533017514,1786102409,1635502980,2087309459,2003294622,507358933,355706840,136428751,53458370,839224033,957055980,605657339,790073846,2373340630,2256028891,2607439820,2422494913,2706270690,2856345839,3075636216,3160175349,3573941694,3725069491,3273267108,3356761769,4181598602,4063242375,4011996048,3828103837,1033297158,915985419,730517276,545572369,296679730,446754879,129166120,213705253,1709610350,1860738147,1945798516,2029293177,1239331162,1120974935,1606591296,1422699085,4148292826,4233094615,3781033664,3931371469,3682191598,3497509347,3446004468,3328955385,2939266226,2755636671,3106780840,2988687269,2198438022,2282195339,2501218972,2652609425,1201765386,1286567175,1371368976,1521706781,1805211710,1620529459,2105887268,1988838185,533804130,350174575,164439672,46346101,870912086,954669403,636813900,788204353,2358957921,2274680428,2592523643,2441661558,2695033685,2880240216,3065962831,3182487618,3572145929,3756299780,3270937875,3388507166,4174560061,4091327024,4006521127,3854606378,1014646705,930369212,711349675,560487590,272786309,457992840,106852767,223377554,1678381017,1862534868,1914052035,2031621326,1211247597,1128014560,1580087799,1428173050,32283319,182621114,401639597,486441376,768917123,651868046,1003007129,818324884,1503449823,1385356242,1333838021,1150208456,1973745387,2125135846,1673061617,1756818940,2970356327,3120694122,2802849917,2887651696,2637442643,2520393566,2334669897,2149987652,3917234703,3799141122,4284502037,4100872472,3309594171,3460984630,3545789473,3629546796,2050466060,1899603969,1814803222,1730525723,1443857720,1560382517,1075025698,1260232239,575138148,692707433,878443390,1062597235,243256656,91341917,409198410,325965383,3403100636,3252238545,3704300486,3620022987,3874428392,3990953189,4042459122,4227665663,2460449204,2578018489,2226875310,2411029155,3198115200,3046200461,2827177882,2743944855],W=[0,218828297,437656594,387781147,875313188,958871085,775562294,590424639,1750626376,1699970625,1917742170,2135253587,1551124588,1367295589,1180849278,1265195639,3501252752,3720081049,3399941250,3350065803,3835484340,3919042237,4270507174,4085369519,3102249176,3051593425,2734591178,2952102595,2361698556,2177869557,2530391278,2614737639,3145456443,3060847922,2708326185,2892417312,2404901663,2187128086,2504130317,2555048196,3542330227,3727205754,3375740769,3292445032,3876557655,3926170974,4246310725,4027744588,1808481195,1723872674,1910319033,2094410160,1608975247,1391201670,1173430173,1224348052,59984867,244860394,428169201,344873464,935293895,984907214,766078933,547512796,1844882806,1627235199,2011214180,2062270317,1507497298,1423022939,1137477952,1321699145,95345982,145085239,532201772,313773861,830661914,1015671571,731183368,648017665,3175501286,2957853679,2807058932,2858115069,2305455554,2220981195,2474404304,2658625497,3575528878,3625268135,3473416636,3254988725,3778151818,3963161475,4213447064,4130281361,3599595085,3683022916,3432737375,3247465558,3802222185,4020912224,4172763771,4122762354,3201631749,3017672716,2764249623,2848461854,2331590177,2280796200,2431590963,2648976442,104699613,188127444,472615631,287343814,840019705,1058709744,671593195,621591778,1852171925,1668212892,1953757831,2037970062,1514790577,1463996600,1080017571,1297403050,3673637356,3623636965,3235995134,3454686199,4007360968,3822090177,4107101658,4190530515,2997825956,3215212461,2830708150,2779915199,2256734592,2340947849,2627016082,2443058075,172466556,122466165,273792366,492483431,1047239e3,861968209,612205898,695634755,1646252340,1863638845,2013908262,1963115311,1446242576,1530455833,1277555970,1093597963,1636604631,1820824798,2073724613,1989249228,1436590835,1487645946,1337376481,1119727848,164948639,81781910,331544205,516552836,1039717051,821288114,669961897,719700128,2973530695,3157750862,2871682645,2787207260,2232435299,2283490410,2667994737,2450346104,3647212047,3564045318,3279033885,3464042516,3980931627,3762502690,4150144569,4199882800,3070356634,3121275539,2904027272,2686254721,2200818878,2384911031,2570832044,2486224549,3747192018,3528626907,3310321856,3359936201,3950355702,3867060991,4049844452,4234721005,1739656202,1790575107,2108100632,1890328081,1402811438,1586903591,1233856572,1149249077,266959938,48394827,369057872,418672217,1002783846,919489135,567498868,752375421,209336225,24197544,376187827,459744698,945164165,895287692,574624663,793451934,1679968233,1764313568,2117360635,1933530610,1343127501,1560637892,1243112415,1192455638,3704280881,3519142200,3336358691,3419915562,3907448597,3857572124,4075877127,4294704398,3029510009,3113855344,2927934315,2744104290,2159976285,2377486676,2594734927,2544078150],A=[0,151849742,303699484,454499602,607398968,758720310,908999204,1059270954,1214797936,1097159550,1517440620,1400849762,1817998408,1699839814,2118541908,2001430874,2429595872,2581445614,2194319100,2345119218,3034881240,3186202582,2801699524,2951971274,3635996816,3518358430,3399679628,3283088770,4237083816,4118925222,4002861748,3885750714,1002142683,850817237,698445255,548169417,529487843,377642221,227885567,77089521,1943217067,2061379749,1640576439,1757691577,1474760595,1592394909,1174215055,1290801793,2875968315,2724642869,3111247143,2960971305,2405426947,2253581325,2638606623,2487810577,3808662347,3926825029,4044981591,4162096729,3342319475,3459953789,3576539503,3693126241,1986918061,2137062819,1685577905,1836772287,1381620373,1532285339,1078185097,1229899655,1040559837,923313619,740276417,621982671,439452389,322734571,137073913,19308535,3871163981,4021308739,4104605777,4255800159,3263785589,3414450555,3499326569,3651041127,2933202493,2815956275,3167684641,3049390895,2330014213,2213296395,2566595609,2448830231,1305906550,1155237496,1607244650,1455525988,1776460110,1626319424,2079897426,1928707164,96392454,213114376,396673818,514443284,562755902,679998e3,865136418,983426092,3708173718,3557504664,3474729866,3323011204,4180808110,4030667424,3945269170,3794078908,2507040230,2623762152,2272556026,2390325492,2975484382,3092726480,2738905026,2857194700,3973773121,3856137295,4274053469,4157467219,3371096953,3252932727,3673476453,3556361835,2763173681,2915017791,3064510765,3215307299,2156299017,2307622919,2459735317,2610011675,2081048481,1963412655,1846563261,1729977011,1480485785,1362321559,1243905413,1126790795,878845905,1030690015,645401037,796197571,274084841,425408743,38544885,188821243,3613494426,3731654548,3313212038,3430322568,4082475170,4200115116,3780097726,3896688048,2668221674,2516901860,2366882550,2216610296,3141400786,2989552604,2837966542,2687165888,1202797690,1320957812,1437280870,1554391400,1669664834,1787304780,1906247262,2022837584,265905162,114585348,499347990,349075736,736970802,585122620,972512814,821712160,2595684844,2478443234,2293045232,2174754046,3196267988,3079546586,2895723464,2777952454,3537852828,3687994002,3234156416,3385345166,4142626212,4293295786,3841024952,3992742070,174567692,57326082,410887952,292596766,777231668,660510266,1011452712,893681702,1108339068,1258480242,1343618912,1494807662,1715193156,1865862730,1948373848,2100090966,2701949495,2818666809,3004591147,3122358053,2235061775,2352307457,2535604243,2653899549,3915653703,3764988233,4219352155,4067639125,3444575871,3294430577,3746175075,3594982253,836553431,953270745,600235211,718002117,367585007,484830689,133361907,251657213,2041877159,1891211689,1806599355,1654886325,1568718495,1418573201,1335535747,1184342925];function I(R){for(var N=[],M=0;M<R.length;M+=4)N.push(R[M]<<24|R[M+1]<<16|R[M+2]<<8|R[M+3]);return N}var F=function(R){if(!(this instanceof F))throw Error("AES must be instanitated with `new`");Object.defineProperty(this,"key",{value:n(R,!0)}),this._prepare()};F.prototype._prepare=function(){var R=u[this.key.length];if(R==null)throw new Error("invalid key size (must be 16, 24 or 32 bytes)");this._Ke=[],this._Kd=[];for(var N=0;N<=R;N++)this._Ke.push([0,0,0,0]),this._Kd.push([0,0,0,0]);for(var M=(R+1)*4,O=this.key.length/4,x=I(this.key),H,N=0;N<O;N++)H=N>>2,this._Ke[H][N%4]=x[N],this._Kd[R-H][N%4]=x[N];for(var ne=0,ie=O,v;ie<M;){if(v=x[O-1],x[0]^=m[v>>16&255]<<24^m[v>>8&255]<<16^m[v&255]<<8^m[v>>24&255]^y[ne]<<24,ne+=1,O!=8)for(var N=1;N<O;N++)x[N]^=x[N-1];else{for(var N=1;N<O/2;N++)x[N]^=x[N-1];v=x[O/2-1],x[O/2]^=m[v&255]^m[v>>8&255]<<8^m[v>>16&255]<<16^m[v>>24&255]<<24;for(var N=O/2+1;N<O;N++)x[N]^=x[N-1]}for(var N=0,T,$;N<O&&ie<M;)T=ie>>2,$=ie%4,this._Ke[T][$]=x[N],this._Kd[R-T][$]=x[N++],ie++}for(var T=1;T<R;T++)for(var $=0;$<4;$++)v=this._Kd[T][$],this._Kd[T][$]=j[v>>24&255]^V[v>>16&255]^W[v>>8&255]^A[v&255]},F.prototype.encrypt=function(R){if(R.length!=16)throw new Error("invalid plaintext size (must be 16 bytes)");for(var N=this._Ke.length-1,M=[0,0,0,0],O=I(R),x=0;x<4;x++)O[x]^=this._Ke[0][x];for(var H=1;H<N;H++){for(var x=0;x<4;x++)M[x]=f[O[x]>>24&255]^c[O[(x+1)%4]>>16&255]^E[O[(x+2)%4]>>8&255]^D[O[(x+3)%4]&255]^this._Ke[H][x];O=M.slice()}for(var ne=s(16),ie,x=0;x<4;x++)ie=this._Ke[N][x],ne[4*x]=(m[O[x]>>24&255]^ie>>24)&255,ne[4*x+1]=(m[O[(x+1)%4]>>16&255]^ie>>16)&255,ne[4*x+2]=(m[O[(x+2)%4]>>8&255]^ie>>8)&255,ne[4*x+3]=(m[O[(x+3)%4]&255]^ie)&255;return ne},F.prototype.decrypt=function(R){if(R.length!=16)throw new Error("invalid ciphertext size (must be 16 bytes)");for(var N=this._Kd.length-1,M=[0,0,0,0],O=I(R),x=0;x<4;x++)O[x]^=this._Kd[0][x];for(var H=1;H<N;H++){for(var x=0;x<4;x++)M[x]=k[O[x]>>24&255]^S[O[(x+3)%4]>>16&255]^b[O[(x+2)%4]>>8&255]^U[O[(x+1)%4]&255]^this._Kd[H][x];O=M.slice()}for(var ne=s(16),ie,x=0;x<4;x++)ie=this._Kd[N][x],ne[4*x]=(h[O[x]>>24&255]^ie>>24)&255,ne[4*x+1]=(h[O[(x+3)%4]>>16&255]^ie>>16)&255,ne[4*x+2]=(h[O[(x+2)%4]>>8&255]^ie>>8)&255,ne[4*x+3]=(h[O[(x+1)%4]&255]^ie)&255;return ne};var G=function(R){if(!(this instanceof G))throw Error("AES must be instanitated with `new`");this.description="Electronic Code Block",this.name="ecb",this._aes=new F(R)};G.prototype.encrypt=function(R){if(R=n(R),R.length%16!==0)throw new Error("invalid plaintext size (must be multiple of 16 bytes)");for(var N=s(R.length),M=s(16),O=0;O<R.length;O+=16)l(R,M,0,O,O+16),M=this._aes.encrypt(M),l(M,N,O);return N},G.prototype.decrypt=function(R){if(R=n(R),R.length%16!==0)throw new Error("invalid ciphertext size (must be multiple of 16 bytes)");for(var N=s(R.length),M=s(16),O=0;O<R.length;O+=16)l(R,M,0,O,O+16),M=this._aes.decrypt(M),l(M,N,O);return N};var P=function(R,N){if(!(this instanceof P))throw Error("AES must be instanitated with `new`");if(this.description="Cipher Block Chaining",this.name="cbc",!N)N=s(16);else if(N.length!=16)throw new Error("invalid initialation vector size (must be 16 bytes)");this._lastCipherblock=n(N,!0),this._aes=new F(R)};P.prototype.encrypt=function(R){if(R=n(R),R.length%16!==0)throw new Error("invalid plaintext size (must be multiple of 16 bytes)");for(var N=s(R.length),M=s(16),O=0;O<R.length;O+=16){l(R,M,0,O,O+16);for(var x=0;x<16;x++)M[x]^=this._lastCipherblock[x];this._lastCipherblock=this._aes.encrypt(M),l(this._lastCipherblock,N,O)}return N},P.prototype.decrypt=function(R){if(R=n(R),R.length%16!==0)throw new Error("invalid ciphertext size (must be multiple of 16 bytes)");for(var N=s(R.length),M=s(16),O=0;O<R.length;O+=16){l(R,M,0,O,O+16),M=this._aes.decrypt(M);for(var x=0;x<16;x++)N[O+x]=M[x]^this._lastCipherblock[x];l(R,this._lastCipherblock,0,O,O+16)}return N};var _=function(R,N,M){if(!(this instanceof _))throw Error("AES must be instanitated with `new`");if(this.description="Cipher Feedback",this.name="cfb",!N)N=s(16);else if(N.length!=16)throw new Error("invalid initialation vector size (must be 16 size)");M||(M=1),this.segmentSize=M,this._shiftRegister=n(N,!0),this._aes=new F(R)};_.prototype.encrypt=function(R){if(R.length%this.segmentSize!=0)throw new Error("invalid plaintext size (must be segmentSize bytes)");for(var N=n(R,!0),M,O=0;O<N.length;O+=this.segmentSize){M=this._aes.encrypt(this._shiftRegister);for(var x=0;x<this.segmentSize;x++)N[O+x]^=M[x];l(this._shiftRegister,this._shiftRegister,0,this.segmentSize),l(N,this._shiftRegister,16-this.segmentSize,O,O+this.segmentSize)}return N},_.prototype.decrypt=function(R){if(R.length%this.segmentSize!=0)throw new Error("invalid ciphertext size (must be segmentSize bytes)");for(var N=n(R,!0),M,O=0;O<N.length;O+=this.segmentSize){M=this._aes.encrypt(this._shiftRegister);for(var x=0;x<this.segmentSize;x++)N[O+x]^=M[x];l(this._shiftRegister,this._shiftRegister,0,this.segmentSize),l(R,this._shiftRegister,16-this.segmentSize,O,O+this.segmentSize)}return N};var g=function(R,N){if(!(this instanceof g))throw Error("AES must be instanitated with `new`");if(this.description="Output Feedback",this.name="ofb",!N)N=s(16);else if(N.length!=16)throw new Error("invalid initialation vector size (must be 16 bytes)");this._lastPrecipher=n(N,!0),this._lastPrecipherIndex=16,this._aes=new F(R)};g.prototype.encrypt=function(R){for(var N=n(R,!0),M=0;M<N.length;M++)this._lastPrecipherIndex===16&&(this._lastPrecipher=this._aes.encrypt(this._lastPrecipher),this._lastPrecipherIndex=0),N[M]^=this._lastPrecipher[this._lastPrecipherIndex++];return N},g.prototype.decrypt=g.prototype.encrypt;var C=function(R){if(!(this instanceof C))throw Error("Counter must be instanitated with `new`");R!==0&&!R&&(R=1),typeof R=="number"?(this._counter=s(16),this.setValue(R)):this.setBytes(R)};C.prototype.setValue=function(R){if(typeof R!="number"||parseInt(R)!=R)throw new Error("invalid counter value (must be an integer)");if(R>Number.MAX_SAFE_INTEGER)throw new Error("integer value out of safe range");for(var N=15;N>=0;--N)this._counter[N]=R%256,R=parseInt(R/256)},C.prototype.setBytes=function(R){if(R=n(R,!0),R.length!=16)throw new Error("invalid counter bytes size (must be 16 bytes)");this._counter=R},C.prototype.increment=function(){for(var R=15;R>=0;R--)if(this._counter[R]===255)this._counter[R]=0;else{this._counter[R]++;break}};var z=function(R,N){if(!(this instanceof z))throw Error("AES must be instanitated with `new`");this.description="Counter",this.name="ctr",N instanceof C||(N=new C(N)),this._counter=N,this._remainingCounter=null,this._remainingCounterIndex=16,this._aes=new F(R)};z.prototype.encrypt=function(R){for(var N=n(R,!0),M=0;M<N.length;M++)this._remainingCounterIndex===16&&(this._remainingCounter=this._aes.encrypt(this._counter._counter),this._remainingCounterIndex=0,this._counter.increment()),N[M]^=this._remainingCounter[this._remainingCounterIndex++];return N},z.prototype.decrypt=z.prototype.encrypt;function B(R){R=n(R,!0);var N=16-R.length%16,M=s(R.length+N);l(R,M);for(var O=R.length;O<M.length;O++)M[O]=N;return M}function Y(R){if(R=n(R,!0),R.length<16)throw new Error("PKCS#7 invalid length");var N=R[R.length-1];if(N>16)throw new Error("PKCS#7 padding byte out of range");for(var M=R.length-N,O=0;O<N;O++)if(R[M+O]!==N)throw new Error("PKCS#7 invalid padding byte");var x=s(M);return l(R,x,0,0,M),x}var ee={AES:F,Counter:C,ModeOfOperation:{ecb:G,cbc:P,cfb:_,ofb:g,ctr:z},utils:{hex:d,utf8:a},padding:{pkcs7:{pad:B,strip:Y}},_arrayTest:{coerceArray:n,createArray:s,copyArray:l}};typeof t<"u"?e.exports=ee:typeof define=="function"&&define.amd?define([],function(){return ee}):(r.aesjs&&(ee._aesjs=r.aesjs),r.aesjs=ee)})(t)}),Zr=new Uint8Array([21,119,58,92,103,14,45,31,23,103,42,19,155,103,82,87]),Jr=new Uint8Array([17,35,38,37,134,42,44,59,85,6,127,49,126,103,33,87]),R0="0783b03e-7735-b5a0-1760-a305d2795cb0",vo="0783b03e-7735-b5a0-1760-a305d2795cb1",Do="0783b03e-7735-b5a0-1760-a305d2795cb2",We=class{constructor(e,r=e.length*8){L(this,"bytes");L(this,"limit");L(this,"offset",0);if(this.bytes=e,this.limit=r,!Number.isInteger(r)||r<0||r>e.length*8)throw new Error("Invalid packet bit limit")}get remaining(){return this.limit-this.offset}read(e,r=!1){if(!Number.isInteger(e)||e<0||e>32||e>this.remaining)throw new Error("Truncated or invalid packet field");let i=0,o=0;for(;o<e;){let n=Math.min(e-o,8-this.offset%8),s=this.bytes[this.offset>>3]>>8-this.offset%8-n&2**n-1;i+=s*2**(r?o:e-o-n),o+=n,this.offset+=n}return i}array(e,r,i=!1){if(!Number.isInteger(r)||r<1||r>32||!Number.isInteger(e)||e<0||e*r>this.remaining)throw new Error("Truncated or invalid packet array");return Array.from({length:e},()=>this.read(r,i))}signedMagnitude(e){return(this.read(1)?-1:1)*this.read(e-1)}},ht=class{constructor(){L(this,"bits",[])}write(e,r,i=!1){if(!Number.isInteger(e)||e<0||e>32||!Number.isInteger(r)||r<0||r>=2**e)throw new Error(`Value ${r} does not fit ${e} bits`);let o=0;for(;o<e;){let n=Math.min(e-o,8-this.bits.length%8),s=Math.floor(r/2**(i?o:e-o-n))%2**n;for(let l=n-1;l>=0;l--)this.bits.push(s>>l&1);o+=n}return this}bytes(e=0){let r=new Uint8Array(Math.max(e,Math.ceil(this.bits.length/8)));return this.bits.forEach((i,o)=>{r[o>>3]|=i<<7-o%8}),r}};function Co(t){return new Uint8Array(t.buffer,t.byteOffset,t.byteLength).slice()}function Js(t){let e=65535;for(let r of t){e^=r<<8;for(let i=0;i<8;i++)e=(e<<1^(e&32768?4129:0))&65535}return e}var Xs=[[8,9,20],[6,18,38],[0,36,47],[2,45,11],[29,26,15],[27,44,24],[33,53,42],[35,17,51]],el=[[5,10],[7,19],[3,37],[1,46],[32,16],[28,25],[30,43],[34,52],[23,12],[21,41],[50,39],[48,14]],Xr="URFDLB";function bo(t,e,r,i){let o=[...Xr].flatMap(n=>Array(9).fill(n));for(let[n,s,l,a]of[[Xs,t,e,3],[el,r,i,2]]){if(s.length!==n.length||l.length!==n.length||new Set(s).size!==n.length)throw new Error("Invalid cubie permutation");for(let d=0;d<n.length;d++){if(!Number.isInteger(s[d])||!n[s[d]]||!Number.isInteger(l[d])||l[d]<0||l[d]>=a)throw new Error("Invalid cubie data");for(let u=0;u<a;u++)o[n[d][(u+l[d])%a]]=Xr[Math.floor(n[s[d]][u]/9)]}}return o.join("")}var ko=(t,e)=>{let r=(e===4?"URFDLBMES":"FBUDLRMES")[t>>1];if(!r)throw new Error("Invalid MoYu move");return r+(t%2?"'":"")};function tl(t){let e=Array.from({length:6},(r,i)=>{let o=t.array(8,3).map(n=>{if(n>5)throw new Error("Invalid MoYu face color");return"FBUDLR"[n]});return o.splice(4,0,"FBUDLR"[i]),o.join("")});return[2,5,0,3,4,1].map(r=>e[r]).join("")}function rl({r:t,p:e,version:r}){if(e.name=String.fromCharCode(...t.array(r===4?6:8,8)).replace(/\0+$/,""),!/^[\x20-\x7e]+$/.test(e.name))throw new Error("Invalid MoYu device information; check MAC");e.hardwareVersion=t.array(2,8).join("."),e.firmwareVersion=t.array(2,8).join(".");let[i,o,n,s,l]=t.array(5,1);e.gyroEnabled=!!o,e.data={outage:i,calibrated:n,magnetic:s,magneticCalibrated:l},r===5&&(e.step=t.read(8),e.data.formula=t.read(5),e.data.angle=t.read(9),e.data.relativeAngle=t.read(9))}function lr({r:t,p:e,version:r}){if(r===5)e.facelets=tl(t),e.opcode===163&&(e.step=t.read(8)),e.opcode===174&&(e.data.solving=!!t.read(1));else{e.battery=t.read(8),e.data.chargingState=t.read(8),e.charging=e.data.chargingState===1,e.step=t.read(8);let i=t.array(12,4),o=t.array(12,1),n=t.array(8,2),s=t.array(8,3);e.facelets=bo(s,n,i,o),e.data.calibrated=!!t.read(1),e.data.formula=t.read(5),e.data.angle=t.read(9),e.data.relativeAngle=t.read(9)}}function il({r:t,p:e}){e.battery=t.read(8),e.data.chargingState=t.read(8),e.charging=e.data.chargingState===1}function Zt({r:t,p:e,version:r}){let i=r===5&&e.opcode===165?5:6;e.durations=t.array(i,16),e.step=t.read(8),e.moves=t.array(i,5).map(o=>ko(o,r)),r===5&&e.opcode===165&&(e.data.adjacentFaces=t.read(6)),(e.opcode===166||r===5&&e.opcode===165)&&(e.data.angle=t.read(9),e.data.relativeAngle=t.read(9)),e.opcode===167&&(e.data.extendedTiming=t.read(16))}function ei({r:t,p:e,version:r}){let i=t.read(8);e.step=t.read(8);let o=e.opcode===168?5:16;if(i>Math.floor(t.remaining/o))throw new Error("Truncated MoYu history");e.opcode===168?e.moves=t.array(i,5).map(n=>ko(n,r)):e.durations=t.array(i,16)}function ol({r:t,p:e,version:r,bytes:i}){let o,n,s,l;if(r===4){let a=t.array(6,4).map(d=>(d&8?-1:1)*(d&7));e.data.velocities=a,e.angularVelocity={x:a[3],y:a[4],z:a[5]},e.data.firstQuaternion=Array.from({length:4},()=>t.signedMagnitude(16)),[o,n,s,l]=Array.from({length:4},()=>t.signedMagnitude(16))}else{let a=new DataView(i.buffer,i.byteOffset,i.byteLength);[o,n,s,l]=[1,5,9,13].map(d=>a.getInt32(d,!0)/2**30)}e.quaternion={w:o,x:n,y:-l,z:s}}function nl({r:t,p:e}){e.data.calibrated=!!t.read(8),e.gyroEnabled=!!t.read(8)}function sl({r:t,p:e}){e.data.account=t.read(32)}function ll({r:t,p:e}){let r=t.read(8);if(r>18)throw new Error("Invalid MoYu name length");e.name=String.fromCharCode(...t.array(r,8))}var ti={161:rl,163:lr,164:il,165:Zt,171:ol,170:sl},al={4:{...ti,166:Zt,167:Zt,168:ei,169:ei},5:{...ti,162:lr,174:lr,168:Zt,172:nl,173:ll}};function i0(t,e){if(t.length!==20)throw new Error("MoYu packets must contain 20 bytes");let r=new We(t),i=r.read(8),o={opcode:i,data:{}};if(al[e][i]?.({r,p:o,version:e,bytes:t}),o.battery!==void 0&&o.battery>100)throw new Error("Invalid battery level");return o}function pe(t,...e){if(!Number.isInteger(t)||t<0||t>255||e.length>19||e.some(r=>!Number.isInteger(r)||r<0||r>255))throw new Error("Invalid MoYu command parameters");return Uint8Array.from([t,...e,...Array(19-e.length).fill(0)])}function fl(t){let e=new ht().write(8,162);if(t===5)for(let r=0;r<6;r++)for(let i=0;i<8;i++)e.write(3,r);else{for(let r=0;r<12;r++)e.write(4,r);for(let r=0;r<12;r++)e.write(1,0);for(let r=0;r<8;r++)e.write(2,0);for(let r=0;r<8;r++)e.write(3,r)}return e.bytes(20)}ot();function ar(t,e,r){let i={};for(let o of t.orbits){let n=e[o.orbitName],s=r[o.orbitName];if(o0(o.numOrientations,s))i[o.orbitName]=n;else if(o0(o.numOrientations,n))i[o.orbitName]=s;else{let l=new Array(o.numPieces);if(o.numOrientations===1){for(let a=0;a<o.numPieces;a++)l[a]=n.permutation[s.permutation[a]];i[o.orbitName]={permutation:l,orientationDelta:n.orientationDelta}}else{let a=new Array(o.numPieces);for(let d=0;d<o.numPieces;d++)a[d]=(n.orientationDelta[s.permutation[d]]+s.orientationDelta[d])%o.numOrientations,l[d]=n.permutation[s.permutation[d]];i[o.orbitName]={permutation:l,orientationDelta:a}}}}return i}function ri(t,e,r){let i={};for(let o of t.orbits){let n=e[o.orbitName],s=r[o.orbitName];if(o0(o.numOrientations,s))i[o.orbitName]=n;else{let l=new Array(o.numPieces);if(o.numOrientations===1){for(let d=0;d<o.numPieces;d++)l[d]=n.pieces[s.permutation[d]];let a={pieces:l,orientation:n.orientation};i[o.orbitName]=a}else{let a=new Array(o.numPieces),d=n.orientationMod?new Array(o.numPieces):void 0;for(let y=0;y<o.numPieces;y++){let m=s.permutation[y],h=o.numOrientations;if(n.orientationMod){let f=n.orientationMod[m];d[y]=f,h=f||o.numOrientations}a[y]=(n.orientation[m]+s.orientationDelta[y])%h,l[y]=n.pieces[m]}let u={pieces:l,orientation:a};d&&(u.orientationMod=d),i[o.orbitName]=u}}}return i}var No=!1,ii=new Map;function cl(t){let e=ii.get(t);if(e)return e;let r=new Array(t),i=new Array(t);for(let n=0;n<t;n++)r[n]=n,i[n]=0;let o={permutation:r,orientationDelta:i};return No&&(Object.freeze(r),Object.freeze(i),Object.freeze(o)),ii.set(t,o),o}function dl(t){let e={};for(let r of t.orbits)e[r.orbitName]=cl(r.numPieces);return No&&Object.freeze(e),e}function ul(t,e){function r(o,n){let s=o.toString(),l=t.definition.moves[s];if(l)return pt(t,l,n);let a=t.definition.derivedMoves?.[s];if(a)return pt(t,t.algToTransformation(a).transformationData,n)}let i=r(e.quantum,e.amount)??r(e,1)??r(e.invert,-1);if(i)return i;throw new Error(`Invalid move for KPuzzle (${t.name()}): ${e}`)}var Je,Ne,at=(Ne=class{constructor(e,r){re(this,Je);this.kpuzzle=e,this.transformationData=r}toJSON(){return{experimentalPuzzleName:this.kpuzzle.name(),transformationData:this.transformationData}}invert(){return new Ne(this.kpuzzle,xo(this.kpuzzle,this.transformationData))}isIdentityTransformation(){return w(this,Je)??X(this,Je,this.isIdentical(this.kpuzzle.identityTransformation()))}static experimentalConstructIdentity(e){let r=new Ne(e,dl(e.definition));return X(r,Je,!0),r}isIdentical(e){return pl(this.kpuzzle,this.transformationData,e.transformationData)}apply(e){return this.applyTransformation(this.kpuzzle.toTransformation(e))}applyTransformation(e){if(this.kpuzzle!==e.kpuzzle)throw new Error(`Tried to apply a transformation for a KPuzzle (${e.kpuzzle.name()}) to a different KPuzzle (${this.kpuzzle.name()}).`);return w(this,Je)?new Ne(this.kpuzzle,e.transformationData):w(e,Je)?new Ne(this.kpuzzle,this.transformationData):new Ne(this.kpuzzle,ar(this.kpuzzle.definition,this.transformationData,e.transformationData))}applyMove(e){return this.applyTransformation(this.kpuzzle.moveToTransformation(e))}applyAlg(e){return this.applyTransformation(this.kpuzzle.algToTransformation(e))}toKPattern(){return w0.fromTransformation(this)}repetitionOrder(){return Sl(this.kpuzzle.definition,this)}selfMultiply(e){return new Ne(this.kpuzzle,pt(this.kpuzzle,this.transformationData,e))}},Je=new WeakMap,Ne);function o0(t,e){e.permutation||console.log(e);let{permutation:r}=e,i=r.length;for(let o=0;o<i;o++)if(r[o]!==o)return!1;if(t>1){let{orientationDelta:o}=e;for(let n=0;n<i;n++)if(o[n]!==0)return!1}return!0}function hl(t,e,r,i={}){for(let o=0;o<t.numPieces;o++)if(!i?.ignorePieceOrientations&&e.orientationDelta[o]!==r.orientationDelta[o]||!i?.ignorePiecePermutation&&e.permutation[o]!==r.permutation[o])return!1;return!0}function pl(t,e,r){for(let i of t.definition.orbits)if(!hl(i,e[i.orbitName],r[i.orbitName]))return!1;return!0}function yl(t,e,r,i={}){for(let o=0;o<t.numPieces;o++)if(!i?.ignorePieceOrientations&&(e.orientation[o]!==r.orientation[o]||(e.orientationMod?.[o]??0)!==(r.orientationMod?.[o]??0))||!i?.ignorePieceIndices&&e.pieces[o]!==r.pieces[o])return!1;return!0}function ml(t,e,r){for(let i of t.definition.orbits)if(!yl(i,e[i.orbitName],r[i.orbitName]))return!1;return!0}function xo(t,e){let r={};for(let i of t.definition.orbits){let o=e[i.orbitName];if(o0(i.numOrientations,o))r[i.orbitName]=o;else if(i.numOrientations===1){let n=new Array(i.numPieces);for(let s=0;s<i.numPieces;s++)n[o.permutation[s]]=s;r[i.orbitName]={permutation:n,orientationDelta:o.orientationDelta}}else{let n=new Array(i.numPieces),s=new Array(i.numPieces);for(let l=0;l<i.numPieces;l++){let a=o.permutation[l];n[a]=l,s[a]=(i.numOrientations-o.orientationDelta[l]+i.numOrientations)%i.numOrientations}r[i.orbitName]={permutation:n,orientationDelta:s}}}return r}function pt(t,e,r){if(r===1)return e;if(r<0)return pt(t,xo(t,e),-r);if(r===0){let{transformationData:n}=t.identityTransformation();return n}let i=e;r!==2&&(i=pt(t,e,Math.floor(r/2)));let o=ar(t.definition,i,i);return r%2===0?o:ar(t.definition,e,o)}var gl=class extends Bi{traverseAlg(t,e){let r=null;for(let i of t.childAlgNodes())r?r=r.applyTransformation(this.traverseAlgNode(i,e)):r=this.traverseAlgNode(i,e);return r??e.identityTransformation()}traverseGrouping(t,e){let r=this.traverseAlg(t.alg,e);return new at(e,pt(e,r.transformationData,t.amount))}traverseMove(t,e){return e.moveToTransformation(t)}traverseCommutator(t,e){let r=this.traverseAlg(t.A,e),i=this.traverseAlg(t.B,e);return r.applyTransformation(i).applyTransformation(r.invert()).applyTransformation(i.invert())}traverseConjugate(t,e){let r=this.traverseAlg(t.A,e),i=this.traverseAlg(t.B,e);return r.applyTransformation(i).applyTransformation(r.invert())}traversePause(t,e){return e.identityTransformation()}traverseNewline(t,e){return e.identityTransformation()}traverseLineComment(t,e){return e.identityTransformation()}},El=zi(gl);function fr(t,e){return e?fr(e,t%e):t}function Sl(t,e){let r=1;for(let i of t.orbits){let o=e.transformationData[i.orbitName],n=new Array(i.numPieces);for(let s=0;s<i.numPieces;s++)if(!n[s]){let l=s,a=0,d=0;for(;n[l]=!0,a=a+o.orientationDelta[l],d=d+1,l=o.permutation[l],l!==s;);a!==0&&(d=d*i.numOrientations/fr(i.numOrientations,Math.abs(a))),r=r*d/fr(r,d)}}return r}var w0=class Jt{constructor(e,r){this.kpuzzle=e,this.patternData=r}toJSON(){return{experimentalPuzzleName:this.kpuzzle.name(),patternData:this.patternData}}static fromTransformation(e){let r=ri(e.kpuzzle.definition,e.kpuzzle.definition.defaultPattern,e.transformationData);return new Jt(e.kpuzzle,r)}apply(e){return this.applyTransformation(this.kpuzzle.toTransformation(e))}applyTransformation(e){if(e.isIdentityTransformation())return new Jt(this.kpuzzle,this.patternData);let r=ri(this.kpuzzle.definition,this.patternData,e.transformationData);return new Jt(this.kpuzzle,r)}applyMove(e){return this.applyTransformation(this.kpuzzle.moveToTransformation(e))}applyAlg(e){return this.applyTransformation(this.kpuzzle.algToTransformation(e))}isIdentical(e){return ml(this.kpuzzle,this.patternData,e.patternData)}experimentalToTransformation(){if(!this.kpuzzle.canConvertDefaultPatternToUniqueTransformation())return null;let e={};for(let[r,i]of Object.entries(this.patternData)){let o={permutation:i.pieces,orientationDelta:i.orientation};e[r]=o}return new at(this.kpuzzle,e)}experimentalIsSolved(e){if(!this.kpuzzle.definition.experimentalIsPatternSolved)throw new Error("`KPattern.experimentalIsPatternSolved()` is not supported for this puzzle at the moment.");return this.kpuzzle.definition.experimentalIsPatternSolved(this,e)}},At,ut,h0,xi,Te=(xi=class{constructor(t,e){L(this,"experimentalPGNotation");re(this,At);re(this,ut,new Map);re(this,h0);this.definition=t,this.experimentalPGNotation=e?.experimentalPGNotation}lookupOrbitDefinition(t){return w(this,At)||X(this,At,(()=>{let e={};for(let r of this.definition.orbits)e[r.orbitName]=r;return e})()),w(this,At)[t]}name(){return this.definition.name}identityTransformation(){return at.experimentalConstructIdentity(this)}moveToTransformation(t){typeof t=="string"&&(t=new p(t));let e=t.toString(),r=w(this,ut).get(e);if(r)return new at(this,r);if(this.experimentalPGNotation){let o=this.experimentalPGNotation.lookupMove(t);if(!o)throw new Error(`could not map to internal move: ${t}`);return w(this,ut).set(e,o),new at(this,o)}let i=ul(this,t);return w(this,ut).set(e,i),new at(this,i)}algToTransformation(t){return typeof t=="string"&&(t=new K(t)),El(t,this)}toTransformation(t){return typeof t=="string"?this.algToTransformation(t):t?.is?.(K)?this.algToTransformation(t):t?.is?.(p)?this.moveToTransformation(t):t}defaultPattern(){return new w0(this,this.definition.defaultPattern)}canConvertDefaultPatternToUniqueTransformation(){return w(this,h0)??X(this,h0,(()=>{for(let t of this.definition.orbits){let e=new Array(t.numPieces).fill(!1);for(let r of this.definition.defaultPattern[t.orbitName].pieces)e[r]=!0;for(let r of e)if(!r)return!1}return!0})())}},At=new WeakMap,ut=new WeakMap,h0=new WeakMap,xi);ot();ot();var Lo=class Xt extends Promise{constructor(e){super(r=>{r()}),this._executor=e}static from(e){return new Xt(r=>{r(e())})}static resolve(e){return new Xt(r=>{r(e)})}static reject(e){return new Xt((r,i)=>{i(e)})}then(e,r){return this._promise=this._promise||new Promise(this._executor),this._promise.then(e,r)}catch(e){return this._promise=this._promise||new Promise(this._executor),this._promise.catch(e)}};function Rl(t){return new Lo(e=>{e(t())})}var $e=class{constructor(t,e){L(this,"stickerings",new Map);for(let r of t.definition.orbits)this.stickerings.set(r.orbitName,new Array(r.numPieces).fill(e))}},xe="regular",ae="ignored",st="oriented",wl="experimentalOriented2",Et="invisible",Ve="dim",St="mystery",vl={Regular:{facelets:[xe,xe,xe,xe,xe]},Ignored:{facelets:[ae,ae,ae,ae,ae]},OrientationStickers:{facelets:[st,st,st,st,st]},IgnoreNonPrimary:{facelets:[xe,ae,ae,ae,ae]},Invisible:{facelets:[Et,Et,Et,Et,Et]},PermuteNonPrimary:{facelets:[Ve,xe,xe,xe,xe]},Dim:{facelets:[Ve,Ve,Ve,Ve,Ve]},Ignoriented:{facelets:[Ve,ae,ae,ae,ae]},OrientationWithoutPermutation:{facelets:[st,ae,ae,ae,ae]},ExperimentalOrientationWithoutPermutation2:{facelets:[wl,ae,ae,ae,ae]},Mystery:{facelets:[St,St,St,St,St]}};function Dl(t){return vl[t]}var Ao=class extends $e{constructor(t){super(t,"Regular")}set(t,e){for(let[r,i]of this.stickerings.entries())for(let o=0;o<i.length;o++)t.stickerings.get(r)[o]&&(i[o]=e);return this}toStickeringMask(){let t={orbits:{}};for(let[e,r]of this.stickerings.entries()){let i=[],o={pieces:i};t.orbits[e]=o;for(let n of r)i.push(Dl(n))}return t}},Oo=class{constructor(t){this.kpuzzle=t}and(t){let e=new $e(this.kpuzzle,!1);for(let r of this.kpuzzle.definition.orbits)e:for(let i=0;i<r.numPieces;i++){e.stickerings.get(r.orbitName)[i]=!0;for(let o of t)if(!o.stickerings.get(r.orbitName)[i]){e.stickerings.get(r.orbitName)[i]=!1;continue e}}return e}or(t){let e=new $e(this.kpuzzle,!1);for(let r of this.kpuzzle.definition.orbits)e:for(let i=0;i<r.numPieces;i++){e.stickerings.get(r.orbitName)[i]=!1;for(let o of t)if(o.stickerings.get(r.orbitName)[i]){e.stickerings.get(r.orbitName)[i]=!0;continue e}}return e}not(t){let e=new $e(this.kpuzzle,!1);for(let r of this.kpuzzle.definition.orbits)for(let i=0;i<r.numPieces;i++)e.stickerings.get(r.orbitName)[i]=!t.stickerings.get(r.orbitName)[i];return e}all(){return this.and(this.moves([]))}move(t){let e=this.kpuzzle.moveToTransformation(t),r=new $e(this.kpuzzle,!1);for(let i of this.kpuzzle.definition.orbits)for(let o=0;o<i.numPieces;o++)(e.transformationData[i.orbitName].permutation[o]!==o||e.transformationData[i.orbitName].orientationDelta[o]!==0)&&(r.stickerings.get(i.orbitName)[o]=!0);return r}moves(t){return t.map(e=>this.move(e))}orbits(t){let e=new $e(this.kpuzzle,!1);for(let r of t)e.stickerings.get(r).fill(!0);return e}orbitPrefix(t){let e=new $e(this.kpuzzle,!1);for(let r of this.kpuzzle.definition.orbits)r.orbitName.startsWith(t)&&e.stickerings.get(r.orbitName).fill(!0);return e}},oi="Last Layer",ni="Last Slot",be={"3x3x3":oi,megaminx:oi},Ue={"3x3x3":ni,megaminx:ni},Cl={full:{groups:{"3x3x3":"Stickering",megaminx:"Stickering"}},OLL:{groups:be},PLL:{groups:be},LL:{groups:be},EOLL:{groups:be},COLL:{groups:be},OCLL:{groups:be},CPLL:{groups:be},CLL:{groups:be},EPLL:{groups:be},ELL:{groups:be},ZBLL:{groups:be},LS:{groups:Ue},LSOLL:{groups:Ue},LSOCLL:{groups:Ue},ELS:{groups:Ue},CLS:{groups:Ue},ZBLS:{groups:Ue},VLS:{groups:Ue},WVLS:{groups:Ue},F2L:{groups:{"3x3x3":"CFOP (Fridrich)"}},Daisy:{groups:{"3x3x3":"CFOP (Fridrich)"}},Cross:{groups:{"3x3x3":"CFOP (Fridrich)"}},EO:{groups:{"3x3x3":"ZZ"}},EOline:{groups:{"3x3x3":"ZZ"}},EOcross:{groups:{"3x3x3":"ZZ"}},FirstBlock:{groups:{"3x3x3":"Roux"}},SecondBlock:{groups:{"3x3x3":"Roux"}},CMLL:{groups:{"3x3x3":"Roux"}},L10P:{groups:{"3x3x3":"Roux"}},L6E:{groups:{"3x3x3":"Roux"}},L6EO:{groups:{"3x3x3":"Roux"}},"2x2x2":{groups:{"3x3x3":"Petrus"}},"2x2x3":{groups:{"3x3x3":"Petrus"}},EODF:{groups:{"3x3x3":"Nautilus"}},G1:{groups:{"3x3x3":"FMC"}},L2C:{groups:{"4x4x4":"Reduction","5x5x5":"Reduction","6x6x6":"Reduction"}},PBL:{groups:{"2x2x2":"Ortega"}},"Void Cube":{groups:{"3x3x3":"Miscellaneous"}},invisible:{groups:{"3x3x3":"Miscellaneous"}},picture:{groups:{"3x3x3":"Miscellaneous"}},"centers-only":{groups:{"3x3x3":"Miscellaneous"}},"opposite-centers":{groups:{"4x4x4":"Reduction"}},"experimental-centers-U":{},"experimental-centers-U-D":{},"experimental-centers-U-L-D":{},"experimental-centers-U-L-B-D":{},"experimental-centers":{},"experimental-fto-fc":{groups:{fto:"Bencisco"}},"experimental-fto-f2t":{groups:{fto:"Bencisco"}},"experimental-fto-sc":{groups:{fto:"Bencisco"}},"experimental-fto-l2c":{groups:{fto:"Bencisco"}},"experimental-fto-lbt":{groups:{fto:"Bencisco"}},"experimental-fto-l3t":{groups:{fto:"Bencisco"}}};async function bt(t,e){return(await bl(t,e)).toStickeringMask()}async function bl(t,e){let r=await t.kpuzzle(),i=new Ao(r),o=new Oo(r),n=()=>o.move("U"),s=()=>o.or(o.moves(["U","D"])),l=()=>o.or(o.moves(["L","R"])),a=()=>o.not(l()),d=()=>o.not(n()),u=()=>o.orbitPrefix("CENTER"),y=W=>o.and([o.move(W),u()]),m=()=>o.orbitPrefix("EDGE"),h=W=>o.and([o.and(o.moves(W)),m()]),f=()=>o.or([o.orbitPrefix("CORNER"),o.orbitPrefix("C4RNER"),o.orbitPrefix("C5RNER")]),c=()=>o.or([a(),o.and([n(),m()])]),E=()=>o.and([n(),u()]),D=()=>o.and([o.and(o.moves(["F","R"])),m()]),k=()=>o.and([o.and(o.moves(["F","R"])),f(),o.not(n())]),S=()=>o.or([k(),D()]);function b(){i.set(d(),"Dim")}function U(){i.set(n(),"PermuteNonPrimary"),i.set(E(),"Dim")}function j(){i.set(n(),"IgnoreNonPrimary"),i.set(E(),"Regular")}function V(){i.set(n(),"Ignoriented"),i.set(E(),"Dim")}switch(e){case"full":break;case"PLL":{b(),U();break}case"CLS":{b(),i.set(k(),"Regular"),i.set(n(),"Ignoriented"),i.set(o.and([n(),u()]),"Dim"),i.set(o.and([n(),f()]),"IgnoreNonPrimary");break}case"OLL":{b(),j();break}case"EOLL":{b(),j(),i.set(o.and([n(),f()]),"Ignored");break}case"COLL":{b(),i.set(o.and([n(),m()]),"Ignoriented"),i.set(o.and([n(),u()]),"Dim"),i.set(o.and([n(),f()]),"Regular");break}case"OCLL":{b(),V(),i.set(o.and([n(),f()]),"IgnoreNonPrimary");break}case"CPLL":{b(),i.set(o.and([f(),n()]),"PermuteNonPrimary"),i.set(o.and([o.not(f()),n()]),"Dim");break}case"CLL":{b(),i.set(o.not(o.and([f(),n()])),"Dim");break}case"EPLL":{b(),i.set(n(),"Dim"),i.set(o.and([n(),m()]),"PermuteNonPrimary");break}case"ELL":{b(),i.set(n(),"Dim"),i.set(o.and([n(),m()]),"Regular");break}case"ELS":{b(),j(),i.set(o.and([n(),f()]),"Ignored"),i.set(D(),"Regular"),i.set(k(),"Ignored");break}case"LL":{b();break}case"F2L":{i.set(n(),"Ignored");break}case"ZBLL":{b(),i.set(n(),"PermuteNonPrimary"),i.set(E(),"Dim"),i.set(o.and([n(),f()]),"Regular");break}case"ZBLS":{b(),i.set(S(),"Regular"),j(),i.set(o.and([n(),f()]),"Ignored");break}case"VLS":{b(),i.set(S(),"Regular"),j();break}case"WVLS":{b(),i.set(S(),"Regular"),i.set(o.and([n(),m()]),"Ignoriented"),i.set(o.and([n(),u()]),"Dim"),i.set(o.and([n(),f()]),"IgnoreNonPrimary");break}case"LS":{b(),i.set(S(),"Regular"),i.set(n(),"Ignored"),i.set(E(),"Dim");break}case"LSOLL":{b(),j(),i.set(S(),"Regular");break}case"LSOCLL":{b(),V(),i.set(o.and([n(),f()]),"IgnoreNonPrimary"),i.set(S(),"Regular");break}case"EO":{i.set(f(),"Ignored"),i.set(m(),"OrientationWithoutPermutation");break}case"EOline":{i.set(f(),"Ignored"),i.set(m(),"OrientationWithoutPermutation"),i.set(o.and(o.moves(["D","M"])),"Regular");break}case"EOcross":{i.set(m(),"OrientationWithoutPermutation"),i.set(o.move("D"),"Regular"),i.set(f(),"Ignored");break}case"CMLL":{i.set(d(),"Dim"),i.set(c(),"Ignored"),i.set(o.and([n(),f()]),"Regular");break}case"L10P":{i.set(o.not(c()),"Dim"),i.set(o.and([f(),n()]),"Regular");break}case"L6E":{i.set(o.not(c()),"Dim");break}case"L6EO":{i.set(o.not(c()),"Dim"),i.set(c(),"ExperimentalOrientationWithoutPermutation2"),i.set(o.and([u(),s()]),"ExperimentalOrientationWithoutPermutation2"),i.set(o.and([o.move("M"),o.move("E")]),"Ignored");break}case"Daisy":{i.set(o.all(),"Ignored"),i.set(u(),"Dim"),i.set(o.and([o.move("D"),u()]),"Regular"),i.set(o.and([o.move("U"),m()]),"IgnoreNonPrimary");break}case"Cross":{i.set(o.all(),"Ignored"),i.set(u(),"Dim"),i.set(o.and([o.move("D"),u()]),"Regular"),i.set(o.and([o.move("D"),m()]),"Regular");break}case"2x2x2":{i.set(o.or(o.moves(["U","F","R"])),"Ignored"),i.set(o.and([o.or(o.moves(["U","F","R"])),u()]),"Dim");break}case"2x2x3":{i.set(o.all(),"Dim"),i.set(o.or(o.moves(["U","F","R"])),"Ignored"),i.set(o.and([o.or(o.moves(["U","F","R"])),u()]),"Dim"),i.set(o.and([o.move("F"),o.not(o.or(o.moves(["U","R"])))]),"Regular");break}case"G1":{i.set(o.all(),"ExperimentalOrientationWithoutPermutation2"),i.set(o.or(o.moves(["E"])),"OrientationWithoutPermutation"),i.set(o.and(o.moves(["E","S"])),"Ignored");break}case"L2C":{i.set(o.or(o.moves(["L","R","B","D"])),"Dim"),i.set(o.not(u()),"Ignored");break}case"PBL":{i.set(o.all(),"Ignored"),i.set(o.or(o.moves(["U","D"])),"PermuteNonPrimary");break}case"FirstBlock":{i.set(o.not(o.and([o.and(o.moves(["L"])),o.not(n())])),"Ignored"),i.set(y("R"),"Dim");break}case"SecondBlock":{i.set(o.not(o.and([o.and(o.moves(["L"])),o.not(n())])),"Ignored"),i.set(o.and([o.and(o.moves(["L"])),o.not(n())]),"Dim"),i.set(o.and([o.and(o.moves(["R"])),o.not(n())]),"Regular");break}case"EODF":{b(),i.set(o.or([k(),o.and([n(),f()])]),"Ignored"),i.set(o.or([o.and([n(),m()]),D()]),"OrientationWithoutPermutation"),i.set(h(["D","F"]),"Regular"),i.set(y("F"),"Regular");break}case"Void Cube":{i.set(u(),"Invisible");break}case"picture":case"invisible":{i.set(o.all(),"Invisible");break}case"centers-only":{i.set(o.not(u()),"Ignored");break}case"opposite-centers":{i.set(o.not(o.and([u(),o.or(o.moves(["U","D"]))])),"Ignored");break}default:console.warn(`Unsupported stickering for ${t.id}: ${e}. Setting all pieces to dim.`),i.set(o.and(o.moves([])),"Dim")}return i}async function v0(t,e){let r=[],i=[];for(let[o,n]of Object.entries(Cl))n.groups&&(t in n.groups?r.push(o):e?.use3x3x3Fallbacks&&"3x3x3"in n.groups&&i.push(o));return r.concat(i)}function oe(t){let e=null;return()=>e??(e=t())}async function br(t){return(await Promise.resolve().then(()=>(S0(),zt))).getPuzzleGeometryByName(t,{allMoves:!0,orientCenters:!0,addRotations:!0})}async function kl(t){return(await Promise.resolve().then(()=>(S0(),zt))).getPuzzleGeometryByName(t)}async function _o(t,e,r){let i=await t,o=i.getKPuzzleDefinition(!0);o.name=e;let n=await Promise.resolve().then(()=>(S0(),zt)),s=new n.ExperimentalPGNotation(i,i.getOrbitsDef(!0));if(r){let l=new Set(r);for(let[a,d]of Object.entries(o.defaultPattern))l.has(a)&&(d.orientationMod=new Array(d.pieces.length).fill(1))}return new Te(s.remapKPuzzleDefinition(o),{experimentalPGNotation:s})}var Ot,p0,y0,m0,g0,Li,Le=(Li=class{constructor(t){L(this,"pgId");L(this,"id");L(this,"fullName");L(this,"inventedBy");L(this,"inventionYear");re(this,Ot);re(this,p0);re(this,y0);re(this,m0);re(this,g0);L(this,"puzzleSpecificSimplifyOptionsPromise",Nl(this.kpuzzle.bind(this)));this.pgId=t.pgID,this.id=t.id,this.fullName=t.fullName,this.inventedBy=t.inventedBy,this.inventionYear=t.inventionYear,X(this,Ot,t.setOrientationModTo1ForPiecesOfOrbits)}pg(){return w(this,p0)??X(this,p0,br(this.pgId??this.id))}basePG(){return w(this,y0)??X(this,y0,kl(this.pgId??this.id))}kpuzzle(){return w(this,m0)??X(this,m0,_o(this.pg(),this.id,w(this,Ot)))}svg(){return w(this,g0)??X(this,g0,(async()=>(await this.pg()).generatesvg())())}},Ot=new WeakMap,p0=new WeakMap,y0=new WeakMap,m0=new WeakMap,g0=new WeakMap,Li),Dt=class extends Le{constructor(){super(...arguments);L(this,"stickerings",()=>v0(this.id,{use3x3x3Fallbacks:!0}))}stickeringMask(e){return bt(this,e)}};function Nl(t){return new Lo(async e=>{let r=await t();e({quantumMoveOrder:i=>r.moveToTransformation(new p(i)).repetitionOrder()})})}var zo={name:"3x3x3",orbits:[{orbitName:"EDGES",numPieces:12,numOrientations:2},{orbitName:"CORNERS",numPieces:8,numOrientations:3},{orbitName:"CENTERS",numPieces:6,numOrientations:4}],defaultPattern:{EDGES:{pieces:[0,1,2,3,4,5,6,7,8,9,10,11],orientation:[0,0,0,0,0,0,0,0,0,0,0,0]},CORNERS:{pieces:[0,1,2,3,4,5,6,7],orientation:[0,0,0,0,0,0,0,0]},CENTERS:{pieces:[0,1,2,3,4,5],orientation:[0,0,0,0,0,0],orientationMod:[1,1,1,1,1,1]}},moves:{U:{EDGES:{permutation:[1,2,3,0,4,5,6,7,8,9,10,11],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0]},CORNERS:{permutation:[1,2,3,0,4,5,6,7],orientationDelta:[0,0,0,0,0,0,0,0]},CENTERS:{permutation:[0,1,2,3,4,5],orientationDelta:[1,0,0,0,0,0]}},y:{EDGES:{permutation:[1,2,3,0,5,6,7,4,10,8,11,9],orientationDelta:[0,0,0,0,0,0,0,0,1,1,1,1]},CORNERS:{permutation:[1,2,3,0,7,4,5,6],orientationDelta:[0,0,0,0,0,0,0,0]},CENTERS:{permutation:[0,2,3,4,1,5],orientationDelta:[1,0,0,0,0,3]}},x:{EDGES:{permutation:[4,8,0,9,6,10,2,11,5,7,1,3],orientationDelta:[1,0,1,0,1,0,1,0,0,0,0,0]},CORNERS:{permutation:[4,0,3,5,7,6,2,1],orientationDelta:[2,1,2,1,1,2,1,2]},CENTERS:{permutation:[2,1,5,3,0,4],orientationDelta:[0,3,0,1,2,2]}},L:{EDGES:{permutation:[0,1,2,11,4,5,6,9,8,3,10,7],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0]},CORNERS:{permutation:[0,1,6,2,4,3,5,7],orientationDelta:[0,0,2,1,0,2,1,0]},CENTERS:{permutation:[0,1,2,3,4,5],orientationDelta:[0,1,0,0,0,0]}},F:{EDGES:{permutation:[9,1,2,3,8,5,6,7,0,4,10,11],orientationDelta:[1,0,0,0,1,0,0,0,1,1,0,0]},CORNERS:{permutation:[3,1,2,5,0,4,6,7],orientationDelta:[1,0,0,2,2,1,0,0]},CENTERS:{permutation:[0,1,2,3,4,5],orientationDelta:[0,0,1,0,0,0]}},R:{EDGES:{permutation:[0,8,2,3,4,10,6,7,5,9,1,11],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0]},CORNERS:{permutation:[4,0,2,3,7,5,6,1],orientationDelta:[2,1,0,0,1,0,0,2]},CENTERS:{permutation:[0,1,2,3,4,5],orientationDelta:[0,0,0,1,0,0]}},B:{EDGES:{permutation:[0,1,10,3,4,5,11,7,8,9,6,2],orientationDelta:[0,0,1,0,0,0,1,0,0,0,1,1]},CORNERS:{permutation:[0,7,1,3,4,5,2,6],orientationDelta:[0,2,1,0,0,0,2,1]},CENTERS:{permutation:[0,1,2,3,4,5],orientationDelta:[0,0,0,0,1,0]}},D:{EDGES:{permutation:[0,1,2,3,7,4,5,6,8,9,10,11],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0]},CORNERS:{permutation:[0,1,2,3,5,6,7,4],orientationDelta:[0,0,0,0,0,0,0,0]},CENTERS:{permutation:[0,1,2,3,4,5],orientationDelta:[0,0,0,0,0,1]}},z:{EDGES:{permutation:[9,3,11,7,8,1,10,5,0,4,2,6],orientationDelta:[1,1,1,1,1,1,1,1,1,1,1,1]},CORNERS:{permutation:[3,2,6,5,0,4,7,1],orientationDelta:[1,2,1,2,2,1,2,1]},CENTERS:{permutation:[1,5,2,0,4,3],orientationDelta:[1,1,1,1,3,1]}},M:{EDGES:{permutation:[2,1,6,3,0,5,4,7,8,9,10,11],orientationDelta:[1,0,1,0,1,0,1,0,0,0,0,0]},CORNERS:{permutation:[0,1,2,3,4,5,6,7],orientationDelta:[0,0,0,0,0,0,0,0]},CENTERS:{permutation:[4,1,0,3,5,2],orientationDelta:[2,0,0,0,2,0]}},E:{EDGES:{permutation:[0,1,2,3,4,5,6,7,9,11,8,10],orientationDelta:[0,0,0,0,0,0,0,0,1,1,1,1]},CORNERS:{permutation:[0,1,2,3,4,5,6,7],orientationDelta:[0,0,0,0,0,0,0,0]},CENTERS:{permutation:[0,4,1,2,3,5],orientationDelta:[0,0,0,0,0,0]}},S:{EDGES:{permutation:[0,3,2,7,4,1,6,5,8,9,10,11],orientationDelta:[0,1,0,1,0,1,0,1,0,0,0,0]},CORNERS:{permutation:[0,1,2,3,4,5,6,7],orientationDelta:[0,0,0,0,0,0,0,0]},CENTERS:{permutation:[1,5,2,0,4,3],orientationDelta:[1,1,0,1,0,1]}},u:{EDGES:{permutation:[1,2,3,0,4,5,6,7,10,8,11,9],orientationDelta:[0,0,0,0,0,0,0,0,1,1,1,1]},CORNERS:{permutation:[1,2,3,0,4,5,6,7],orientationDelta:[0,0,0,0,0,0,0,0]},CENTERS:{permutation:[0,2,3,4,1,5],orientationDelta:[1,0,0,0,0,0]}},l:{EDGES:{permutation:[2,1,6,11,0,5,4,9,8,3,10,7],orientationDelta:[1,0,1,0,1,0,1,0,0,0,0,0]},CORNERS:{permutation:[0,1,6,2,4,3,5,7],orientationDelta:[0,0,2,1,0,2,1,0]},CENTERS:{permutation:[4,1,0,3,5,2],orientationDelta:[2,1,0,0,2,0]}},f:{EDGES:{permutation:[9,3,2,7,8,1,6,5,0,4,10,11],orientationDelta:[1,1,0,1,1,1,0,1,1,1,0,0]},CORNERS:{permutation:[3,1,2,5,0,4,6,7],orientationDelta:[1,0,0,2,2,1,0,0]},CENTERS:{permutation:[1,5,2,0,4,3],orientationDelta:[1,1,1,1,0,1]}},r:{EDGES:{permutation:[4,8,0,3,6,10,2,7,5,9,1,11],orientationDelta:[1,0,1,0,1,0,1,0,0,0,0,0]},CORNERS:{permutation:[4,0,2,3,7,5,6,1],orientationDelta:[2,1,0,0,1,0,0,2]},CENTERS:{permutation:[2,1,5,3,0,4],orientationDelta:[0,0,0,1,2,2]}},b:{EDGES:{permutation:[0,5,10,1,4,7,11,3,8,9,6,2],orientationDelta:[0,1,1,1,0,1,1,1,0,0,1,1]},CORNERS:{permutation:[0,7,1,3,4,5,2,6],orientationDelta:[0,2,1,0,0,0,2,1]},CENTERS:{permutation:[3,0,2,5,4,1],orientationDelta:[3,3,0,3,1,3]}},d:{EDGES:{permutation:[0,1,2,3,7,4,5,6,9,11,8,10],orientationDelta:[0,0,0,0,0,0,0,0,1,1,1,1]},CORNERS:{permutation:[0,1,2,3,5,6,7,4],orientationDelta:[0,0,0,0,0,0,0,0]},CENTERS:{permutation:[0,4,1,2,3,5],orientationDelta:[0,0,0,0,0,1]}}},derivedMoves:{Uw:"u",Lw:"l",Fw:"f",Rw:"r",Bw:"b",Dw:"d",Uv:"y",Lv:"x'",Fv:"z",Rv:"x",Bv:"z'",Dv:"y'","2U":"u U'","2L":"l L'","2F":"f F'","2R":"r R'","2B":"b B'","2D":"d D'"}};async function Mo(t,e){return(await Promise.resolve().then(()=>(S0(),zt))).getPuzzleGeometryByDesc(t,{allMoves:e?.allMoves??!0,orientCenters:e?.orientCenters??!0,addRotations:e?.addRotations??!0,...e})}async function xl(t,e){let r=Mo(t,e);return _o(r,`description: ${t}`)}function Go(t){let r=t.experimentalToTransformation().invert().transformationData.CORNERS;return r.permutation[6]*3+r.orientationDelta[6]}var si=new Array(24),Ll=!1;function Al(t){if(!Ll){let e=["","z","x","z'","x'","x2"].map(i=>K.fromString(i)),r=new K("y");for(let i of e){let o=t.algToTransformation(i);for(let n=0;n<4;n++){o=o.applyAlg(r);let s=Go(o.toKPattern());si[s]={transformation:o.invert(),alg:i.concat(r)}}}}return si}function Ol(t){let e=Go(t),{transformation:r,alg:i}=Al(t.kpuzzle)[e];return{normalizedPattern:t.applyTransformation(r),normalizationAlg:i.invert()}}function _l(t,e){return e.ignorePuzzleOrientation&&(t=Ol(t).normalizedPattern),!!t.experimentalToTransformation().isIdentityTransformation()}var To=new Te(zo);zo.experimentalIsPatternSolved=Tl;var Io=oe(()=>Promise.resolve().then(()=>(_s(),ao)));function Uo(t){let e=t.patternData.CENTERS.pieces[0],r=t.patternData.CENTERS.pieces[5],i=t.patternData.CENTERS.pieces[1],o=i;return e<i&&o--,r<i&&o--,[e,o]}var li=new Array(6).fill(0).map(()=>new Array(6)),zl=!1;function Ml(){if(!zl){let t=["","z","x","z'","x'","x2"].map(r=>K.fromString(r)),e=new K("y");for(let r of t){let i=To.algToTransformation(r);for(let o=0;o<4;o++){i=i.applyAlg(e);let[n,s]=Uo(i.toKPattern());li[n][s]=i.invert()}}}return li}function Gl(t){let[e,r]=Uo(t),i=Ml()[e][r];return t.applyTransformation(i)}function Tl(t,e){return e.ignorePuzzleOrientation&&(t=Gl(t)),e.ignoreCenterOrientation&&(t=new w0(t.kpuzzle,{EDGES:t.patternData.EDGES,CORNERS:t.patternData.CORNERS,CENTERS:{pieces:t.patternData.CENTERS.pieces,orientation:new Array(6).fill(0)}})),!!t.experimentalToTransformation()?.isIdentityTransformation()}ot();var Il={333:{puzzleID:"3x3x3",eventName:"3x3x3 Cube"},222:{puzzleID:"2x2x2",eventName:"2x2x2 Cube"},444:{puzzleID:"4x4x4",eventName:"4x4x4 Cube"},555:{puzzleID:"5x5x5",eventName:"5x5x5 Cube"},666:{puzzleID:"6x6x6",eventName:"6x6x6 Cube"},777:{puzzleID:"7x7x7",eventName:"7x7x7 Cube"},"333bf":{puzzleID:"3x3x3",eventName:"3x3x3 Blindfolded"},"333fm":{puzzleID:"3x3x3",eventName:"3x3x3 Fewest Moves"},"333oh":{puzzleID:"3x3x3",eventName:"3x3x3 One-Handed"},clock:{puzzleID:"clock",eventName:"Clock"},minx:{puzzleID:"megaminx",eventName:"Megaminx"},pyram:{puzzleID:"pyraminx",eventName:"Pyraminx"},skewb:{puzzleID:"skewb",eventName:"Skewb"},sq1:{puzzleID:"square1",eventName:"Square-1"},"444bf":{puzzleID:"4x4x4",eventName:"4x4x4 Blindfolded"},"555bf":{puzzleID:"5x5x5",eventName:"5x5x5 Blindfolded"},"333mbf":{puzzleID:"3x3x3",eventName:"3x3x3 Multi-Blind"}},za={...Il,fto:{puzzleID:"fto",eventName:"Face-Turning Octahedron"},master_tetraminx:{puzzleID:"master_tetraminx",eventName:"Master Tetraminx"},kilominx:{puzzleID:"kilominx",eventName:"Kilominx"},redi_cube:{puzzleID:"redi_cube",eventName:"Redi Cube"},baby_fto:{puzzleID:"baby_fto",eventName:"Baby FTO"},loopover:{puzzleID:"loopover",eventName:"Loopover"}},Po={id:"2x2x2",fullName:"2\xD72\xD72 Cube",kpuzzle:oe(async()=>{let t=new Te((await Promise.resolve().then(()=>(Ce(),Re))).cube2x2x2JSON);return t.definition.experimentalIsPatternSolved=_l,t}),svg:async()=>(await Promise.resolve().then(()=>(Ce(),Re))).cube2x2x2SVG,llSVG:oe(async()=>(await Promise.resolve().then(()=>(Ce(),Re))).cube2x2x2LLSVG),pg:oe(async()=>br("2x2x2")),stickeringMask:t=>bt(Po,t),stickerings:()=>v0("2x2x2",{use3x3x3Fallbacks:!0})},Fo={KeyI:new p("R"),KeyK:new p("R'"),KeyW:new p("B"),KeyO:new p("B'"),KeyS:new p("D"),KeyL:new p("D'"),KeyD:new p("L"),KeyE:new p("L'"),KeyJ:new p("U"),KeyF:new p("U'"),KeyH:new p("F"),KeyG:new p("F'"),KeyC:new p("l"),KeyR:new p("l'"),KeyU:new p("r"),KeyM:new p("r'"),KeyX:new p("d"),Comma:new p("d'"),KeyT:new p("x"),KeyY:new p("x"),KeyV:new p("x'"),KeyN:new p("x'"),Semicolon:new p("y"),KeyA:new p("y'"),KeyP:new p("z"),KeyQ:new p("z'"),KeyZ:new p("M'"),KeyB:new p("M"),Period:new p("M'"),Backquote:new me};function ue(t,e,r,i){let o=[];for(let n of t){let s=p.fromString(n),{family:l,amount:a}=s;if(![-1,1].includes(a))throw new Error("Invalid config move");o.push({family:l,direction:a,type:e,from:r,to:i})}return o}var et={"x axis":{sliceDiameter:3,extendsThroughEntirePuzzle:!0,moveSourceInfos:[...ue(["R"],0,0,3),...ue(["L'"],1,0,3),...ue(["r","Rw"],2,0,2),...ue(["l'","Lw'"],3,0,2),...ue(["M'"],4,1,2),...ue(["x","Uv","Dv'"],5,0,3)]},"y axis":{sliceDiameter:3,extendsThroughEntirePuzzle:!0,moveSourceInfos:[...ue(["U"],0,0,3),...ue(["D'"],1,0,3),...ue(["u","Uw"],2,0,2),...ue(["d'","Dw'"],3,0,2),...ue(["E'"],4,1,2),...ue(["y","Uv","Dv'"],5,0,3)]},"z axis":{sliceDiameter:3,extendsThroughEntirePuzzle:!0,moveSourceInfos:[...ue(["F"],0,0,3),...ue(["B'"],1,0,3),...ue(["f","Fw"],2,0,3),...ue(["b'","Bw'"],3,0,3),...ue(["S"],4,1,2),...ue(["z","Fv","Bv'"],5,0,3)]}},kt={};for(let[t,e]of Object.entries(et))for(let r of e.moveSourceInfos)kt[r.family]={axis:t,moveSourceInfo:r};var Bo={},Ai;for(let t of Object.keys(et)){let e={};Bo[t]=e;for(let r of et[t].moveSourceInfos)(e[Ai=r.type]??(e[Ai]=[])).push(r)}var Wo={};for(let t of Object.keys(et)){let e=new Map;Wo[t]=e;for(let r of et[t].moveSourceInfos)e.get(r.from)||e.set(r.from,r)}function ai(t,e){let r=Bo[t][e]?.[0];if(!r)throw new Error(`Could not find a reference move (axis: ${t}, move source type: ${e})`);return r}var Ul=(t,e)=>kt[t.family].axis===kt[e.family].axis;function Pl(t,e,r,i){if(e+1===r){let m=Wo[t].get(e);if(m)return new p(new Z(m.family),i*m.direction)}let o=et[t],{sliceDiameter:n}=o;if(e===0&&r===n){let m=ai(t,5);return new p(new Z(m.family),i*m.direction)}let s=e+r>n;s&&([e,r]=[n-r,n-e]);let l=e+1,a=r,d=l===a;d&&(a=null),l===1&&(l=null),d&&l===1&&(a=null),!d&&a===2&&(a=null);let y=ai(t,d?s?1:0:s?3:2);return new p(new Z(y.family,a,l),i*y.direction)}function Fl(t,e=!0){if(t.length===0)return[];let r=kt[t[0].family].axis,i=et[r],{sliceDiameter:o}=i,n=new Map,s=null;function l(m,h){let f=(n.get(m)??0)+h;e&&(f=f%4+1-1),f===0?n.delete(m):n.set(m,f)}let a=0;for(let m of Array.from(t).reverse()){a++;let{moveSourceInfo:h}=kt[m.family],f=m.amount*h.direction;switch(h.type){case 0:{let c=(m.innerLayer??1)-1;l(c,f),l(c+1,-f);break}case 1:{let c=o-(m.innerLayer??1);l(c,f),l(c+1,-f);break}case 2:{l((m.outerLayer??1)-1,f),l(m.innerLayer??2,-f);break}case 3:{l(o-(m.innerLayer??2),f),l(o-((m.outerLayer??1)-1),-f);break}case 4:{l(h.from,f),l(h.to,-f);break}case 5:{l(0,f),l(o,-f);break}}[0,2].includes(n.size)&&(s={suffixLength:a,sliceDeltas:new Map(n)})}if(n.size===0)return[];if(!s)return t;let[d,u]=s.sliceDeltas.keys();d>u&&([d,u]=[u,d]);let y=s.sliceDeltas.get(d);return[...t.slice(0,-s.suffixLength),...y!==0?[Pl(r,d,u,y)]:[]]}var Bl={quantumMoveOrder:()=>4,axis:{areQuantumMovesSameAxis:Ul,simplifySameAxisMoves:Fl}},kr={id:"3x3x3",fullName:"3\xD73\xD73 Cube",inventedBy:["Ern\u0151 Rubik"],inventionYear:1974,kpuzzle:oe(async()=>To),svg:oe(async()=>(await Promise.resolve().then(()=>(M0(),Yt))).cube3x3x3SVG),llSVG:oe(async()=>(await Promise.resolve().then(()=>(M0(),Yt))).cube3x3x3LLSVG),llFaceSVG:oe(async()=>(await Promise.resolve().then(()=>(M0(),Yt))).cube3x3x3LLFaceSVG),pg:oe(async()=>br("3x3x3")),stickeringMask:t=>bt(kr,t),stickerings:()=>v0("3x3x3"),puzzleSpecificSimplifyOptions:Bl,keyMapping:async()=>Fo},Ko={...Fo,KeyZ:new p("m'"),KeyB:new p("m"),Period:new p("m'")},Nt=new Dt({id:"4x4x4",fullName:"4\xD74\xD74 Cube",inventedBy:["Peter Sebest\xE9ny"],inventionYear:1981});Nt.llSVG=oe(async()=>(await Promise.resolve().then(()=>(js(),go))).cube4x4x4LLSVG);Nt.keyMapping=async()=>Ko;Nt.kpuzzle=oe(async()=>{let t=await Le.prototype.kpuzzle.call(Nt);t.definition.defaultPattern.CENTERS.pieces=[0,0,0,0,4,4,4,4,8,8,8,8,12,12,12,12,16,16,16,16,20,20,20,20];let{experimentalIsBigCubeSolved:e}=await Io();return t.definition.experimentalIsPatternSolved=e,t});var n0=new Dt({id:"5x5x5",fullName:"5\xD75\xD75 Cube",inventedBy:["Udo Krell"],inventionYear:1981});n0.keyMapping=async()=>Ko;n0.kpuzzle=oe(async()=>{let t=await Le.prototype.kpuzzle.call(n0),e=[0,0,0,0,4,4,4,4,8,8,8,8,12,12,12,12,16,16,16,16,20,20,20,20];t.definition.defaultPattern.CENTERS.pieces=e,t.definition.defaultPattern.CENTERS2.pieces=e,t.definition.defaultPattern.CENTERS3.orientationMod=new Array(6).fill(1);let{experimentalIsBigCubeSolved:r}=await Io();return t.definition.experimentalIsPatternSolved=r,t});async function jo(t,e){let r=await t.kpuzzle(),i=new Ao(r),o=new Oo(r),n=()=>o.and([o.move("U"),o.not(o.or(o.moves(["F","BL","BR"])))]),s=()=>o.and([o.move("U"),o.not(o.move("F"))]),l=()=>o.or([s(),o.and([o.move("F"),o.not(o.or(o.moves(["U","BL","BR"])))])]),a=()=>o.not(o.or([o.and([o.move("U"),o.move("F")]),o.and([o.move("F"),o.move("BL")]),o.and([o.move("F"),o.move("BR")]),o.and([o.move("BL"),o.move("BR")])])),d=()=>o.not(o.or([o.and([o.move("F"),o.move("BL")]),o.and([o.move("F"),o.move("BR")]),o.and([o.move("BL"),o.move("BR")])]));switch(e){case"full":break;case"experimental-fto-fc":{i.set(o.not(n()),"Ignored");break}case"experimental-fto-f2t":{i.set(o.not(s()),"Ignored"),i.set(n(),"Dim");break}case"experimental-fto-sc":{i.set(o.not(l()),"Ignored"),i.set(s(),"Dim");break}case"experimental-fto-l2c":{i.set(o.not(a()),"Ignored"),i.set(l(),"Dim");break}case"experimental-fto-lbt":{i.set(o.not(d()),"Ignored"),i.set(a(),"Dim");break}case"experimental-fto-l3t":{i.set(d(),"Dim");break}default:console.warn(`Unsupported stickering for ${t.id}: ${e}. Setting all pieces to dim.`),i.set(o.and(o.moves([])),"Dim")}return i.toStickeringMask()}async function Wl(){return["full","experimental-fto-fc","experimental-fto-f2t","experimental-fto-sc","experimental-fto-l2c","experimental-fto-lbt","experimental-fto-l3t"]}var Vo={KeyI:new p("R"),KeyK:new p("R'"),KeyW:new p("B"),KeyO:new p("B'"),KeyS:new p("D"),KeyL:new p("D'"),KeyD:new p("L"),KeyE:new p("L'"),KeyJ:new p("U"),KeyF:new p("U'"),KeyH:new p("F"),KeyG:new p("F'"),KeyN:new p("Rv'"),KeyC:new p("l"),KeyR:new p("l'"),KeyU:new p("r"),KeyM:new p("r'"),KeyX:new p("d"),Comma:new p("d'"),KeyT:new p("Lv'"),KeyY:new p("Rv"),KeyV:new p("Lv"),Semicolon:new p("Uv"),KeyA:new p("Uv'"),KeyP:new p("BR'"),KeyQ:new p("BL"),KeyZ:new p("BL'"),KeyB:new p("T"),Period:new p("BR"),Backquote:new me},Kl=class extends Le{constructor(){super({pgID:"skewb diamond",id:"baby_fto",fullName:"Baby FTO",inventedBy:["Uwe M\xE8ffert"],setOrientationModTo1ForPiecesOfOrbits:["CENTERS"]});L(this,"svg",oe(async()=>(await Promise.resolve().then(()=>(Xe(),Be))).babyFTOSVG));L(this,"keyMapping",async()=>Vo)}stickeringMask(e){return jo(this,e)}},jl=new Kl,Vl={id:"clock",fullName:"Clock",inventedBy:["Christopher C. Wiggs","Christopher J. Taylor"],inventionYear:1988,kpuzzle:oe(async()=>new Te((await Promise.resolve().then(()=>(Ce(),Re))).clockJSON)),svg:oe(async()=>(await Promise.resolve().then(()=>(Ce(),Re))).clockSVG)},$l=class extends Le{constructor(){super({pgID:"FTO",id:"fto",fullName:"Face-Turning Octahedron",inventedBy:["Karl Rohrbach","David Pitcher"],inventionYear:1983});L(this,"stickerings",Wl);L(this,"svg",oe(async()=>(await Promise.resolve().then(()=>(Xe(),Be))).ftoSVG));L(this,"keyMapping",async()=>Vo)}stickeringMask(e){return jo(this,e)}},Hl=new $l,fi="d f 0.56",Ql={id:"kilominx",fullName:"Kilominx",kpuzzle:oe(()=>xl(fi,{includeCenterOrbits:!1,includeEdgeOrbits:!1})),pg:()=>Mo(fi,{includeCenterOrbits:!1,includeEdgeOrbits:!1}),svg:oe(async()=>(await Promise.resolve().then(()=>(Xe(),Be))).kilominxSVG)},ql={id:"loopover",fullName:"Loopover",inventedBy:["Cary Huang"],inventionYear:2018,kpuzzle:oe(async()=>new Te((await Promise.resolve().then(()=>(Xe(),Be))).loopoverJSON)),svg:async()=>(await Promise.resolve().then(()=>(Xe(),Be))).loopoverSVG};async function Yl(t,e){return(await $o()).includes(e)?bt(t,e):(console.warn(`Unsupported stickering for ${t.id}: ${e}. Setting all pieces to dim.`),bt(t,"full"))}var Zl=Rl(()=>v0("megaminx"));function $o(){return Zl}var Jl={KeyI:new p("R"),KeyK:new p("R'"),KeyW:new p("B"),KeyO:new p("B'"),KeyS:new p("FR"),KeyL:new p("FR'"),KeyD:new p("L"),KeyE:new p("L'"),KeyJ:new p("U"),KeyF:new p("U'"),KeyH:new p("F"),KeyG:new p("F'"),KeyC:new p("Lw"),KeyR:new p("Lw'"),KeyU:new p("Rw"),KeyM:new p("Rw'"),KeyX:new p("d"),Comma:new p("d'"),KeyT:new p("Rv"),KeyY:new p("Rv"),KeyV:new p("Rv'"),KeyN:new p("Rv'"),Semicolon:new p("y"),KeyA:new p("y'"),KeyP:new p("z"),KeyQ:new p("z'"),KeyZ:new p("2L'"),KeyB:new p("2R"),Period:new p("2R'"),Backquote:new me},Xl=class extends Le{constructor(){super({id:"megaminx",fullName:"Megaminx",inventionYear:1981});L(this,"stickerings",$o);L(this,"llSVG",oe(async()=>(await Promise.resolve().then(()=>(Zs(),Ro))).megaminxLLSVG));L(this,"keyMapping",async()=>Jl)}stickeringMask(e){return Yl(this,e)}},e1=new Xl,t1={id:"melindas2x2x2x2",fullName:"Melinda's 2\xD72\xD72\xD72",inventedBy:["Melinda Green"],kpuzzle:oe(async()=>new Te((await Promise.resolve().then(()=>(Ce(),Re))).melindas2x2x2x2OrbitJSON)),svg:oe(async()=>(await Promise.resolve().then(()=>(Ce(),Re))).melindas2x2x2x2OrbitSVG)},r1=class extends Le{constructor(){super({id:"pyraminx",fullName:"Pyraminx",inventedBy:["Uwe Meffert"]});L(this,"svg",oe(async()=>(await Promise.resolve().then(()=>(Ce(),Re))).pyraminxSVG))}},i1=new r1,o1={id:"redi_cube",fullName:"Redi Cube",inventedBy:["Oskar van Deventer"],inventionYear:2009,kpuzzle:oe(async()=>new Te((await Promise.resolve().then(()=>(Xe(),Be))).rediCubeJSON)),svg:async()=>(await Promise.resolve().then(()=>(Xe(),Be))).rediCubeSVG},n1={id:"square1",fullName:"Square-1",inventedBy:["Karel Hr\u0161el","Vojtech Kopsk\xFD"],inventionYear:1990,kpuzzle:oe(async()=>new Te((await Promise.resolve().then(()=>(Ce(),Re))).sq1HyperOrbitJSON)),svg:oe(async()=>(await Promise.resolve().then(()=>(Ce(),Re))).sq1HyperOrbitSVG)},s1={id:"tri_quad",fullName:"TriQuad",inventedBy:["Bram Cohen","Carl Hoff"],inventionYear:2018,kpuzzle:oe(async()=>new Te((await Promise.resolve().then(()=>(Ce(),Re))).triQuadJSON)),svg:oe(async()=>(await Promise.resolve().then(()=>(Ce(),Re))).triQuadSVG)},Ma={"3x3x3":kr,"2x2x2":Po,"4x4x4":Nt,"5x5x5":n0,"6x6x6":new Dt({id:"6x6x6",fullName:"6\xD76\xD76 Cube"}),"7x7x7":new Dt({id:"7x7x7",fullName:"7\xD77\xD77 Cube"}),"40x40x40":new Dt({id:"40x40x40",fullName:"40\xD740\xD740 Cube"}),clock:Vl,megaminx:e1,pyraminx:i1,skewb:new Le({id:"skewb",fullName:"Skewb",inventedBy:["Tony Durham"]}),square1:n1,fto:Hl,gigaminx:new Le({id:"gigaminx",fullName:"Gigaminx",inventedBy:["Tyler Fox"],inventionYear:2006}),master_tetraminx:new Le({pgID:"master tetraminx",id:"master_tetraminx",fullName:"Master Tetraminx",inventedBy:["Katsuhiko Okamoto"],inventionYear:2002}),kilominx:Ql,redi_cube:o1,melindas2x2x2x2:t1,loopover:ql,tri_quad:s1,baby_fto:jl};ot();var cr,D0=kr.kpuzzle().then(t=>cr=t),l1="UUUUUUUUURRRRRRRRRFFFFFFFFFDDDDDDDDDLLLLLLLLLBBBBBBBBB",Ho="UF UR UB UL DF DR DB DL FR FL BR BL".split(" "),Qo="UFR URB UBL ULF DRF DFL DLB DBR".split(" "),qo="U L F R B D".split(" "),a1=[[1,2,0],[0,2,0],[1,1,0],[0,3,0],[2,0,0],[0,1,0],[1,3,0],[0,0,0],[1,0,0],[1,0,2],[0,1,1],[1,1,1],[0,8,1],[2,3,0],[0,10,1],[1,4,1],[0,5,1],[1,7,2],[1,3,2],[0,0,1],[1,0,1],[0,9,0],[2,2,0],[0,8,0],[1,5,1],[0,4,1],[1,4,2],[1,5,0],[0,4,0],[1,4,0],[0,7,0],[2,5,0],[0,5,0],[1,6,0],[0,6,0],[1,7,0],[1,2,2],[0,3,1],[1,3,1],[0,11,1],[2,1,0],[0,9,1],[1,6,1],[0,7,1],[1,5,2],[1,1,2],[0,2,1],[1,2,1],[0,10,0],[2,4,0],[0,11,0],[1,7,1],[0,6,1],[1,6,2]],f1=[[0,21,15],[5,13,47],[7,45,39],[2,37,23],[29,10,16],[31,18,32],[26,34,40],[24,42,8]],c1=[[1,22],[3,14],[6,46],[4,38],[30,17],[27,9],[25,41],[28,33],[19,12],[20,35],[44,11],[43,36]],Ut="URFDLB",s0={};Ho.forEach((t,e)=>{for(let r=0;r<2;r++)s0[l0(t,r)]={piece:e,orientation:r}});Qo.forEach((t,e)=>{for(let r=0;r<3;r++)s0[l0(t,r)]={piece:e,orientation:r}});function l0(t,e){return t.slice(e)+t.slice(0,e)}function d1(t){let e=[[],[]];for(let r=0;r<12;r++)e[0].push(l0(Ho[t.patternData.EDGES.pieces[r]],t.patternData.EDGES.orientation[r]));for(let r=0;r<8;r++)e[1].push(l0(Qo[t.patternData.CORNERS.pieces[r]],t.patternData.CORNERS.orientation[r]));return e.push(t.patternData.CENTERS.pieces.map(r=>qo[r])),e}function Nr(t){let e=d1(t);return a1.map(([r,i,o])=>e[r][i][o]).join("")}function xr(t){if(!cr)throw new Error("Await cubeStateReady before converting cube state");if(!/^[URFDLB]{54}$/.test(t)||[...Ut].some(o=>t.split(o).length!==10))throw new Error("Invalid cube facelets");let e=[];t.match(/.{9}/g)?.forEach(o=>{o.split("").reverse().forEach((n,s)=>{s!==4&&e.push(Ut.indexOf(n))})});let r={CORNERS:{pieces:[],orientation:[]},EDGES:{pieces:[],orientation:[]},CENTERS:{pieces:[4,40,22,13,49,31].map(o=>qo.indexOf(t[o])),orientation:[0,0,0,0,0,0],orientationMod:[1,1,1,1,1,1]}};for(let o of f1){let n=s0[o.map(s=>Ut[e[s]]).join("")];if(!n)throw new Error("Invalid corner colors");r.CORNERS.pieces.push(n.piece),r.CORNERS.orientation.push(n.orientation)}for(let o of c1){let n=s0[o.map(s=>Ut[e[s]]).join("")];if(!n)throw new Error("Invalid edge colors");r.EDGES.pieces.push(n.piece),r.EDGES.orientation.push(n.orientation)}for(let o of["CORNERS","EDGES","CENTERS"])if(new Set(r[o].pieces).size!==r[o].pieces.length)throw new Error("Duplicate cube pieces");if(r.CORNERS.orientation.reduce((o,n)=>o+n,0)%3||r.EDGES.orientation.reduce((o,n)=>o+n,0)%2)throw new Error("Invalid cube orientation parity");let i=o=>o.reduce((n,s,l)=>n+o.slice(l+1).filter(a=>a<s).length,0)%2;if(i(r.CORNERS.pieces)^i(r.EDGES.pieces)^i(r.CENTERS.pieces))throw new Error("Invalid cube permutation parity");return new w0(cr,r)}function ci(t){let e="",r="LRDUFB";for(let i=0;i<t.length;i++)e+=r[t[i]&15],e+=r[t[i]>>4&15];return xr(e)}var di={L:0,R:1,D:2,U:3,F:4,B:5};function Yo(){let t=l1,e=new Uint8Array(27);for(let r=0;r<27;r++)e[r]=di[t[2*r]]|di[t[2*r+1]]<<4;return e}function u1(t,e,r,i){let o,n,s=(a,d,u)=>{if(o||d[0]!==161)return!1;let y=i0(d,u);return!y.name||!/^[\x20-\x7e]{3,8}$/.test(y.name)?!1:(o={cipher:a,raw:d},r(o,y),!0)},l=(a,d,u)=>{if(d[0]!==163||a!==o?.cipher)return!1;let y=i0(d,u);return!y.facelets||!o?!1:(xr(y.facelets),n={...o,stateRaw:d,version:u,packet:y},i(n),!0)};return{get identity(){return o},get ready(){return n},receive(a){for(let d of t){let u=d.decrypt(a);for(let y of e)try{if(s(d,u,y)||l(d,u,y))return}catch{}}}}}async function ui(t,e,r,i,o){for(let n=0;n<2&&!e();n++)for(let s of t){if(e())return;await r(s);let l;try{await Promise.race([i,new Promise(a=>{l=setTimeout(a,o)})])}finally{clearTimeout(l)}}}var xt=class{constructor(e,r,i){L(this,"modulus");L(this,"emit");L(this,"gap");L(this,"step");L(this,"timestamp",0);this.modulus=e,this.emit=r,this.gap=i}reset(e){this.step=e}accept(e,r,i=[],o,n=!1){if(e=(e%this.modulus+this.modulus)%this.modulus,this.step===void 0){this.step=e;return}let s=(e-this.step+this.modulus)%this.modulus;if(s===0||s>=this.modulus/2)return;if(s>r.length){this.gap(e,s);return}let l=r.slice(0,s);if(l.some(a=>!/^[URFDLBMES](2|')?$/.test(a)))throw new Error("Invalid move history");this.emitMoves(e,l,i,o,n),this.step=e}emitMoves(e,r,i,o,n){let s=r.length;for(let l=s-1;l>=0;l--){this.timestamp=o===void 0?this.timestamp+(i[l]??0):o;let a={move:r[l],step:(e-l+this.modulus)%this.modulus,recovered:n||l>0};(o!==void 0||i[l]!==void 0)&&(a.cubeTimestamp=this.timestamp),l===0&&!n&&(a.localTimestamp=performance.now()),this.emit(a)}}};function h1(t,e,r){let i=!1,o,n,s=()=>{clearTimeout(n),n=o=void 0};t.cleanup(s);let l,a=new xt(256,h=>{let f=l===void 0?1:(h.step-l+256)%256,c=f>0&&f<128;t.move(h,c),c&&(l=h.step)},(h,f)=>{t.diagnostic(`Missing ${f} moves; requesting history`,"gap",f),!n&&(o=h,r.requestHistory(h,Math.min(f,e()===4?27:6)).catch(c=>t.diagnostic(String(c))),n=setTimeout(()=>{s(),t.closed||(a.step=void 0,r.requestState().catch(c=>t.diagnostic(String(c))))},500))}),d=(h,f)=>{let c=f===void 0||l===void 0?0:(f-l+256)%256;(a.step===void 0||c<128)&&(t.state(h,f),l=f),f!==void 0&&a.step===void 0&&a.reset(f)},u=h=>{[168,169].includes(h.opcode)&&h.step!==void 0&&t.events.history.next({type:"history",step:h.step,moves:h.moves,durations:h.durations}),h.moves&&h.step!==void 0&&a.accept(h.step,h.moves,h.durations,void 0,h.opcode===168),o!==void 0&&a.step!==void 0&&(a.step-o+256)%256<128&&s()},y=h=>{h.battery!==void 0&&t.events.info.next({type:"battery",battery:h.battery,charging:h.charging}),h.name&&t.events.info.next({type:"device",name:h.name,hardwareVersion:h.hardwareVersion,firmwareVersion:h.firmwareVersion,protocol:t.protocol,data:h.data}),h.gyroEnabled!==void 0&&(i=h.gyroEnabled,t.events.info.next({type:"gyro",gyroEnabled:i})),h.quaternion&&t.orientation(h.quaternion,h.angularVelocity)};return{processPacket:(h,f)=>{h.facelets&&d(h.facelets,h.step),u(h),y(h),t.events.protocol.next({type:"protocol",protocol:t.protocol,opcode:h.opcode,data:{...h},raw:f}),h.opcode===160&&t.disconnect()},reset:()=>{s(),a.step=l=void 0},get gyroEnabled(){return i},set gyroEnabled(h){i=h}}}var dr=function(t,e){return dr=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(r,i){r.__proto__=i}||function(r,i){for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(r[o]=i[o])},dr(t,e)};function Mt(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");dr(t,e);function r(){this.constructor=t}t.prototype=e===null?Object.create(e):(r.prototype=e.prototype,new r)}function ur(t){var e=typeof Symbol=="function"&&Symbol.iterator,r=e&&t[e],i=0;if(r)return r.call(t);if(t&&typeof t.length=="number")return{next:function(){return t&&i>=t.length&&(t=void 0),{value:t&&t[i++],done:!t}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function a0(t,e){var r=typeof Symbol=="function"&&t[Symbol.iterator];if(!r)return t;var i=r.call(t),o,n=[],s;try{for(;(e===void 0||e-- >0)&&!(o=i.next()).done;)n.push(o.value)}catch(l){s={error:l}}finally{try{o&&!o.done&&(r=i.return)&&r.call(i)}finally{if(s)throw s.error}}return n}function f0(t,e,r){if(r||arguments.length===2)for(var i=0,o=e.length,n;i<o;i++)(n||!(i in e))&&(n||(n=Array.prototype.slice.call(e,0,i)),n[i]=e[i]);return t.concat(n||Array.prototype.slice.call(e))}function Ge(t){return typeof t=="function"}function Zo(t){var e=function(i){Error.call(i),i.stack=new Error().stack},r=t(e);return r.prototype=Object.create(Error.prototype),r.prototype.constructor=r,r}var G0=Zo(function(t){return function(r){t(this),this.message=r?r.length+` errors occurred during unsubscription:
`+r.map(function(i,o){return o+1+") "+i.toString()}).join(`
  `):"",this.name="UnsubscriptionError",this.errors=r}});function hr(t,e){if(t){var r=t.indexOf(e);0<=r&&t.splice(r,1)}}var C0=(function(){function t(e){this.initialTeardown=e,this.closed=!1,this._parentage=null,this._finalizers=null}return t.prototype.unsubscribe=function(){var e,r,i,o,n;if(!this.closed){this.closed=!0;var s=this._parentage;if(s)if(this._parentage=null,Array.isArray(s))try{for(var l=ur(s),a=l.next();!a.done;a=l.next()){var d=a.value;d.remove(this)}}catch(c){e={error:c}}finally{try{a&&!a.done&&(r=l.return)&&r.call(l)}finally{if(e)throw e.error}}else s.remove(this);var u=this.initialTeardown;if(Ge(u))try{u()}catch(c){n=c instanceof G0?c.errors:[c]}var y=this._finalizers;if(y){this._finalizers=null;try{for(var m=ur(y),h=m.next();!h.done;h=m.next()){var f=h.value;try{hi(f)}catch(c){n=n??[],c instanceof G0?n=f0(f0([],a0(n)),a0(c.errors)):n.push(c)}}}catch(c){i={error:c}}finally{try{h&&!h.done&&(o=m.return)&&o.call(m)}finally{if(i)throw i.error}}}if(n)throw new G0(n)}},t.prototype.add=function(e){var r;if(e&&e!==this)if(this.closed)hi(e);else{if(e instanceof t){if(e.closed||e._hasParent(this))return;e._addParent(this)}(this._finalizers=(r=this._finalizers)!==null&&r!==void 0?r:[]).push(e)}},t.prototype._hasParent=function(e){var r=this._parentage;return r===e||Array.isArray(r)&&r.includes(e)},t.prototype._addParent=function(e){var r=this._parentage;this._parentage=Array.isArray(r)?(r.push(e),r):r?[r,e]:e},t.prototype._removeParent=function(e){var r=this._parentage;r===e?this._parentage=null:Array.isArray(r)&&hr(r,e)},t.prototype.remove=function(e){var r=this._finalizers;r&&hr(r,e),e instanceof t&&e._removeParent(this)},t.EMPTY=(function(){var e=new t;return e.closed=!0,e})(),t})(),Jo=C0.EMPTY;function Xo(t){return t instanceof C0||t&&"closed"in t&&Ge(t.remove)&&Ge(t.add)&&Ge(t.unsubscribe)}function hi(t){Ge(t)?t():t.unsubscribe()}var nt={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1},c0={setTimeout:function(t,e){for(var r=[],i=2;i<arguments.length;i++)r[i-2]=arguments[i];var o=c0.delegate;return o?.setTimeout?o.setTimeout.apply(o,f0([t,e],a0(r))):setTimeout.apply(void 0,f0([t,e],a0(r)))},clearTimeout:function(t){var e=c0.delegate;return(e?.clearTimeout||clearTimeout)(t)},delegate:void 0};function p1(t){c0.setTimeout(function(){var e=nt.onUnhandledError;if(e)e(t);else throw t})}function pi(){}var y1=(function(){return Lr("C",void 0,void 0)})();function m1(t){return Lr("E",void 0,t)}function g1(t){return Lr("N",t,void 0)}function Lr(t,e,r){return{kind:t,value:e,error:r}}var qe=null;function e0(t){if(nt.useDeprecatedSynchronousErrorHandling){var e=!qe;if(e&&(qe={errorThrown:!1,error:null}),t(),e){var r=qe,i=r.errorThrown,o=r.error;if(qe=null,i)throw o}}else t()}function E1(t){nt.useDeprecatedSynchronousErrorHandling&&qe&&(qe.errorThrown=!0,qe.error=t)}var en=(function(t){Mt(e,t);function e(r){var i=t.call(this)||this;return i.isStopped=!1,r?(i.destination=r,Xo(r)&&r.add(i)):i.destination=v1,i}return e.create=function(r,i,o){return new pr(r,i,o)},e.prototype.next=function(r){this.isStopped?I0(g1(r),this):this._next(r)},e.prototype.error=function(r){this.isStopped?I0(m1(r),this):(this.isStopped=!0,this._error(r))},e.prototype.complete=function(){this.isStopped?I0(y1,this):(this.isStopped=!0,this._complete())},e.prototype.unsubscribe=function(){this.closed||(this.isStopped=!0,t.prototype.unsubscribe.call(this),this.destination=null)},e.prototype._next=function(r){this.destination.next(r)},e.prototype._error=function(r){try{this.destination.error(r)}finally{this.unsubscribe()}},e.prototype._complete=function(){try{this.destination.complete()}finally{this.unsubscribe()}},e})(C0),S1=Function.prototype.bind;function T0(t,e){return S1.call(t,e)}var R1=(function(){function t(e){this.partialObserver=e}return t.prototype.next=function(e){var r=this.partialObserver;if(r.next)try{r.next(e)}catch(i){Pt(i)}},t.prototype.error=function(e){var r=this.partialObserver;if(r.error)try{r.error(e)}catch(i){Pt(i)}else Pt(e)},t.prototype.complete=function(){var e=this.partialObserver;if(e.complete)try{e.complete()}catch(r){Pt(r)}},t})(),pr=(function(t){Mt(e,t);function e(r,i,o){var n=t.call(this)||this,s;if(Ge(r)||!r)s={next:r??void 0,error:i??void 0,complete:o??void 0};else{var l;n&&nt.useDeprecatedNextContext?(l=Object.create(r),l.unsubscribe=function(){return n.unsubscribe()},s={next:r.next&&T0(r.next,l),error:r.error&&T0(r.error,l),complete:r.complete&&T0(r.complete,l)}):s=r}return n.destination=new R1(s),n}return e})(en);function Pt(t){nt.useDeprecatedSynchronousErrorHandling?E1(t):p1(t)}function w1(t){throw t}function I0(t,e){var r=nt.onStoppedNotification;r&&c0.setTimeout(function(){return r(t,e)})}var v1={closed:!0,next:pi,error:w1,complete:pi},D1=(function(){return typeof Symbol=="function"&&Symbol.observable||"@@observable"})();function C1(t){return t}function b1(t){return t.length===0?C1:t.length===1?t[0]:function(r){return t.reduce(function(i,o){return o(i)},r)}}var yr=(function(){function t(e){e&&(this._subscribe=e)}return t.prototype.lift=function(e){var r=new t;return r.source=this,r.operator=e,r},t.prototype.subscribe=function(e,r,i){var o=this,n=N1(e)?e:new pr(e,r,i);return e0(function(){var s=o,l=s.operator,a=s.source;n.add(l?l.call(n,a):a?o._subscribe(n):o._trySubscribe(n))}),n},t.prototype._trySubscribe=function(e){try{return this._subscribe(e)}catch(r){e.error(r)}},t.prototype.forEach=function(e,r){var i=this;return r=yi(r),new r(function(o,n){var s=new pr({next:function(l){try{e(l)}catch(a){n(a),s.unsubscribe()}},error:n,complete:o});i.subscribe(s)})},t.prototype._subscribe=function(e){var r;return(r=this.source)===null||r===void 0?void 0:r.subscribe(e)},t.prototype[D1]=function(){return this},t.prototype.pipe=function(){for(var e=[],r=0;r<arguments.length;r++)e[r]=arguments[r];return b1(e)(this)},t.prototype.toPromise=function(e){var r=this;return e=yi(e),new e(function(i,o){var n;r.subscribe(function(s){return n=s},function(s){return o(s)},function(){return i(n)})})},t.create=function(e){return new t(e)},t})();function yi(t){var e;return(e=t??nt.Promise)!==null&&e!==void 0?e:Promise}function k1(t){return t&&Ge(t.next)&&Ge(t.error)&&Ge(t.complete)}function N1(t){return t&&t instanceof en||k1(t)&&Xo(t)}var x1=Zo(function(t){return function(){t(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"}}),Ye=(function(t){Mt(e,t);function e(){var r=t.call(this)||this;return r.closed=!1,r.currentObservers=null,r.observers=[],r.isStopped=!1,r.hasError=!1,r.thrownError=null,r}return e.prototype.lift=function(r){var i=new mi(this,this);return i.operator=r,i},e.prototype._throwIfClosed=function(){if(this.closed)throw new x1},e.prototype.next=function(r){var i=this;e0(function(){var o,n;if(i._throwIfClosed(),!i.isStopped){i.currentObservers||(i.currentObservers=Array.from(i.observers));try{for(var s=ur(i.currentObservers),l=s.next();!l.done;l=s.next()){var a=l.value;a.next(r)}}catch(d){o={error:d}}finally{try{l&&!l.done&&(n=s.return)&&n.call(s)}finally{if(o)throw o.error}}}})},e.prototype.error=function(r){var i=this;e0(function(){if(i._throwIfClosed(),!i.isStopped){i.hasError=i.isStopped=!0,i.thrownError=r;for(var o=i.observers;o.length;)o.shift().error(r)}})},e.prototype.complete=function(){var r=this;e0(function(){if(r._throwIfClosed(),!r.isStopped){r.isStopped=!0;for(var i=r.observers;i.length;)i.shift().complete()}})},e.prototype.unsubscribe=function(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null},Object.defineProperty(e.prototype,"observed",{get:function(){var r;return((r=this.observers)===null||r===void 0?void 0:r.length)>0},enumerable:!1,configurable:!0}),e.prototype._trySubscribe=function(r){return this._throwIfClosed(),t.prototype._trySubscribe.call(this,r)},e.prototype._subscribe=function(r){return this._throwIfClosed(),this._checkFinalizedStatuses(r),this._innerSubscribe(r)},e.prototype._innerSubscribe=function(r){var i=this,o=this,n=o.hasError,s=o.isStopped,l=o.observers;return n||s?Jo:(this.currentObservers=null,l.push(r),new C0(function(){i.currentObservers=null,hr(l,r)}))},e.prototype._checkFinalizedStatuses=function(r){var i=this,o=i.hasError,n=i.thrownError,s=i.isStopped;o?r.error(n):s&&r.complete()},e.prototype.asObservable=function(){var r=new yr;return r.source=this,r},e.create=function(r,i){return new mi(r,i)},e})(yr),mi=(function(t){Mt(e,t);function e(r,i){var o=t.call(this)||this;return o.destination=r,o.source=i,o}return e.prototype.next=function(r){var i,o;(o=(i=this.destination)===null||i===void 0?void 0:i.next)===null||o===void 0||o.call(i,r)},e.prototype.error=function(r){var i,o;(o=(i=this.destination)===null||i===void 0?void 0:i.error)===null||o===void 0||o.call(i,r)},e.prototype.complete=function(){var r,i;(i=(r=this.destination)===null||r===void 0?void 0:r.complete)===null||i===void 0||i.call(r)},e.prototype._subscribe=function(r){var i,o;return(o=(i=this.source)===null||i===void 0?void 0:i.subscribe(r))!==null&&o!==void 0?o:Jo},e})(Ye),tn={now:function(){return(tn.delegate||Date).now()},delegate:void 0},U0=(function(t){Mt(e,t);function e(r,i,o){r===void 0&&(r=1/0),i===void 0&&(i=1/0),o===void 0&&(o=tn);var n=t.call(this)||this;return n._bufferSize=r,n._windowTime=i,n._timestampProvider=o,n._buffer=[],n._infiniteTimeWindow=!0,n._infiniteTimeWindow=i===1/0,n._bufferSize=Math.max(1,r),n._windowTime=Math.max(1,i),n}return e.prototype.next=function(r){var i=this,o=i.isStopped,n=i._buffer,s=i._infiniteTimeWindow,l=i._timestampProvider,a=i._windowTime;o||(n.push(r),!s&&n.push(l.now()+a)),this._trimBuffer(),t.prototype.next.call(this,r)},e.prototype._subscribe=function(r){this._throwIfClosed(),this._trimBuffer();for(var i=this._innerSubscribe(r),o=this,n=o._infiniteTimeWindow,s=o._buffer,l=s.slice(),a=0;a<l.length&&!r.closed;a+=n?1:2)r.next(l[a]);return this._checkFinalizedStatuses(r),i},e.prototype._trimBuffer=function(){var r=this,i=r._bufferSize,o=r._timestampProvider,n=r._buffer,s=r._infiniteTimeWindow,l=(s?1:2)*i;if(i<1/0&&l<n.length&&n.splice(0,n.length-l),!s){for(var a=o.now(),d=0,u=1;u<n.length&&n[u]<=a;u+=2)d=u;d&&n.splice(0,d+1)}},e})(Ye),mr=class extends yr{constructor(){let r=new Ye,i=new Map,o=!1;super(n=>{let s=[...i.values()];if(o){for(let a of s)n.closed||n.next(a);n.complete();return}let l=r.subscribe(n);for(let a of s)n.closed||n.next(a);return l});L(this,"next");L(this,"complete");this.next=n=>{if(r.isStopped)return;let s=i.get(n.type);n.type==="device"&&s?.type==="device"&&(n={...s,...n,name:n.name??s.name,hardwareVersion:n.hardwareVersion??s.hardwareVersion,firmwareVersion:n.firmwareVersion??s.firmwareVersion,data:{...s.data,...n.data}}),i.set(n.type,n),r.next(n)},this.complete=()=>{o=!0,r.complete()}}},gr=class{constructor(){L(this,"tail",Promise.resolve())}enqueue(e){let r=this.tail.then(e);return this.tail=r.catch(()=>{}),r}};function b0(t,e,r,i={}){let o={state:new U0(1),moves:new Ye,info:new mr,orientation:new U0(1),connection:new U0(1),history:new Ye,diagnostics:new Ye,protocol:new Ye},n=!1,s,l=new gr,a=[],d=new Set,u=()=>{if(n||i.signal?.aborted)throw new Error("Cube connection is closed")},y=()=>{if(!n){n=!0;for(let c of a.splice(0))c();for(let c of d)c(new Error("Cube disconnected"));d.clear(),o.connection.next({type:"disconnected"}),Object.values(o).forEach(c=>{c.complete()})}};t.addEventListener("gattserverdisconnected",y),a.push(()=>t.removeEventListener("gattserverdisconnected",y));let m=async()=>{y(),t.gatt?.disconnect()},h=()=>{m()};i.signal?.addEventListener("abort",h,{once:!0}),a.push(()=>i.signal?.removeEventListener("abort",h));let f={device:t,protocol:e,capabilities:r,events:o,disconnect:m,check:u,get closed(){return n},cleanup:c=>{n?c():a.push(c)},diagnostic(c,E="error",D){o.diagnostics.next({type:E,message:c,missingMoves:D})},async operation(c){return u(),l.enqueue(async()=>{u();let E,D,k=new Promise((S,b)=>{D=b,d.add(D),E=setTimeout(()=>{b(new Error("Bluetooth operation timed out")),m()},i.timeoutMs??8e3)});try{let S=await Promise.race([c(),k]);return u(),S}finally{clearTimeout(E),D&&d.delete(D)}})},async write(c,E,D=!1){return f.operation(async()=>{let k=E.slice().buffer;D&&c.properties.write&&c.writeValueWithResponse?await c.writeValueWithResponse(k):c.properties.writeWithoutResponse?await c.writeValueWithoutResponse(k):c.writeValueWithResponse?await c.writeValueWithResponse(k):await c.writeValue(k)})},async notify(c,E){let D=()=>{if(!(n||!c.value))try{E(Co(c.value))}catch(k){f.diagnostic(k instanceof Error?k.message:String(k))}};c.addEventListener("characteristicvaluechanged",D),f.cleanup(()=>c.removeEventListener("characteristicvaluechanged",D)),await f.operation(()=>c.startNotifications())},state(c,E,D="status"){s=xr(c),o.state.next({type:D,facelets:c,pattern:s,step:E})},move(c,E=!0){if(!/^[URFDLBMES](2|')?$/.test(c.move))throw new Error("Invalid move received");s&&E&&(s=s.applyMove(c.move),o.state.next({type:"state",pattern:s,facelets:Nr(s),step:c.step})),o.moves.next(c)},orientation(c,E){let D=Math.hypot(c.x,c.y,c.z,c.w);if(!Number.isFinite(D)||D<.001)throw new Error("Invalid orientation quaternion");o.orientation.next({type:"orientation",quaternion:{x:c.x/D,y:c.y/D,z:c.z/D,w:c.w/D},angularVelocity:E,localTimestamp:performance.now()})},waitFor(c,E){return n||i.signal?.aborted?Promise.reject(new Error("Cube connection is closed")):new Promise((D,k)=>{let S=!1,b=W=>{S||(S=!0,clearTimeout(V),j.unsubscribe(),d.delete(U),W instanceof Error?k(W):D(W))},U=W=>b(W),j=o.protocol.subscribe(W=>{c(W)&&b(W)}),V=setTimeout(()=>b(new Error(E??`No valid response from ${t.name??"cube"}; check its MAC address and protocol.`)),i.timeoutMs??8e3);d.add(U)})}};return f}var Ft=Oi(wo(),1);function we(t){let e=t.trim().replace(/[:-]/g,"");if(!/^[0-9a-f]{12}$/i.test(e))throw new Error("A full Bluetooth MAC address is required (AA:BB:CC:DD:EE:FF).");return Array.from({length:6},(r,i)=>e.slice(i*2,i*2+2).toUpperCase()).join(":")}function rn(t){return we(t).split(":").map(e=>parseInt(e,16))}var yt=class{constructor(e,r,i,o=!1,n=!0){L(this,"ecb");L(this,"alignedCBC");L(this,"key");L(this,"iv");if(this.ecb=o,this.alignedCBC=n,e.length!==16||r.length!==16)throw new Error("Invalid AES key/IV");if(this.key=Uint8Array.from(e),this.iv=Uint8Array.from(r),i){let s=rn(i);for(let l=0;l<6;l++){let a=s[o?l:5-l];this.key[l]=(this.key[l]+a)%(o?256:255),this.iv[l]=(this.iv[l]+a)%(o?256:255)}}}block(e,r,i){let o=this.ecb?new Ft.ModeOfOperation.ecb(this.key):new Ft.ModeOfOperation.cbc(this.key,this.iv);e.set(i?o.encrypt(e.slice(r,r+16)):o.decrypt(e.slice(r,r+16)),r)}encrypt(e){if(e.length<16)throw new Error("Encrypted packets require at least 16 bytes");let r=e.slice();return this.block(r,0,!0),r.length>16&&this.block(r,r.length-16,!0),r}decrypt(e){if(e.length<16)throw new Error("Truncated encrypted packet");let r=e.slice();return this.alignedCBC&&r.length%16===0?(this.ecb?new Ft.ModeOfOperation.ecb(this.key):new Ft.ModeOfOperation.cbc(this.key,this.iv)).decrypt(r):(r.length>16&&this.block(r,r.length-16,!1),this.block(r,0,!1),r)}};function gi(t,e){let r=t.length<=5?t.replace(":",""):/_([0-9a-f]{4})$/i.exec(e??"")?.[1],i=t.length>5?[we(t)]:[];if(r&&/^[0-9a-f]{4}$/i.test(r)){let o=/^WCU_MY33_/i.test(e??"")?[2,1,0]:[1,0,2];i.push(...o.map(n=>we(`CF:30:16:0${n}:${r.slice(0,2)}:${r.slice(2)}`)))}return[...new Set(i)]}function L1(t,e,r){let i=pe(r);for(let o=0;o<65536;o++){i[18]=o>>8,i[19]=o&255;let n=t.encrypt(i);if(e.every(s=>s===t||s.decrypt(n)[0]<128))return n}throw new Error("Unable to construct a MoYu address probe")}async function A1(t,e,r={}){e.length>5&&(e=we(e)),await D0;let i=r.protocol==="moyu-v4"?4:5,o={battery:!0,state:!0,reset:!0,history:!0,orientation:!0,gyroControl:i===5,rename:i===5},n=r.macAddress?[we(e)]:gi(e,t.name),s=n.map(c=>new yt(Zr,Jr,c,!1,!1)),l=[...s,...gi(e,t.name).filter(c=>!n.includes(c)).map(c=>new yt(Zr,Jr,c,!1,!1))],a=b0(t,`moyu-v${i}`,o,r),d,u,y=c=>{if(!d)throw new Error("MoYu handshake is incomplete");return a.write(u,d.encrypt(c))},m=(c,E)=>{if(!Number.isInteger(c)||c<0||c>255||!Number.isInteger(E)||E<1||E>27)throw new Error("History requires step 0\u2013255 and count 1\u201327");return y(i===4?pe(168,E,c):pe(168,c))},h=h1(a,()=>i,{requestState:()=>y(pe(163)),requestHistory:m}),f={disconnect:a.disconnect,sync:async()=>{h.reset(),await y(fl(i)),await f.freshState()},freshState:()=>y(pe(163)),requestBattery:()=>y(pe(164)),requestInfo:()=>y(pe(161)),requestHistory:m};try{a.check();let c=await a.operation(async()=>{let V=await t.gatt?.connect();return a.closed&&t.gatt?.disconnect(),V});if(!c)throw new Error("Bluetooth GATT unavailable");let E=await a.operation(()=>c.getPrimaryService(R0)),D=await a.operation(()=>E.getCharacteristic(vo));u=await a.operation(()=>E.getCharacteristic(Do));let k=a.waitFor(V=>V.opcode===161,`No device information received from ${t.name??"MoYu"}. Wake the cube and close other cube apps; if it still fails, check its full MAC address.`);k.catch(()=>{});let S=u1(s,r.protocol?[i]:[5,4],(V,W)=>a.events.protocol.next({type:"protocol",protocol:a.protocol,opcode:161,data:{name:W.name},raw:V.raw}),V=>{d=V.cipher,i=V.version,a.protocol=`moyu-v${i}`,o.gyroControl=o.rename=i===5,h.processPacket(i0(V.raw,i),V.raw),h.processPacket(V.packet,V.stateRaw)});await a.notify(D,V=>{if(!d){S.receive(V);return}let W=d.decrypt(V);h.processPacket(i0(W,i),W)});let b=a.waitFor(V=>V.opcode===163,`No valid initial state received from ${t.name??"MoYu"}. Check the protocol selection and retry the connection.`);b.catch(()=>{}),r.onProgress?.("Initializing MoYu and checking its automatic address candidates\u2026");let U=Math.min(350,Math.max(1,(r.timeoutMs??8e3)/(s.length*4)));await ui(s,()=>S.identity!==void 0,V=>a.write(u,L1(V,l,161),!0),k,U),await k;let j=S.identity;if(!j)throw new Error("MoYu identity handshake is incomplete");return r.onProgress?.("MoYu identified; reading its initial cube state\u2026"),await ui([j.cipher],()=>S.ready!==void 0,V=>a.write(u,V.encrypt(pe(163)),!0),b,U),await b,i===4&&(f.requestMoveTimes=(V,W)=>{if(!Number.isInteger(W)||W<1||W>8)throw new Error("MoYu V4 returns at most 8 move durations");return y(pe(169,W,V))}),i===5&&(f.setGyro=async V=>{await y(pe(172,0,V?1:0)),h.gyroEnabled=V},f.calibrateGyro=()=>y(pe(172,1,h.gyroEnabled?1:0)),f.rename=V=>{if(!/^[\x20-\x7e]{1,18}$/.test(V))throw new Error("Cube name must contain 1\u201318 ASCII characters");return y(pe(173,V.length,...Array.from(V,W=>W.charCodeAt(0))))}),await y(pe(161)),await y(pe(164)),a.events.connection.next({type:"connected"}),{device:t,protocol:a.protocol,capabilities:o,events:a.events,commands:f,macAddress:n[s.indexOf(j.cipher)]}}catch(c){throw await a.disconnect(),c}}var tt={names:["WCU_MY3","WCU_MY00","WCU_MY01","WCU_MY02"],services:[R0],characteristics:[vo,Do],initCube:A1,getMacAddress:async t=>{let e=/_([\da-f]{4})$/i.exec(t.name??"");return e?`${e[1].slice(0,2)}:${e[1].slice(2)}`:null}},Er=[0,49345,49537,320,49921,960,640,49729,50689,1728,1920,51009,1280,50625,50305,1088,52225,3264,3456,52545,3840,53185,52865,3648,2560,51905,52097,2880,51457,2496,2176,51265,55297,6336,6528,55617,6912,56257,55937,6720,7680,57025,57217,8e3,56577,7616,7296,56385,5120,54465,54657,5440,55041,6080,5760,54849,53761,4800,4992,54081,4352,53697,53377,4160,61441,12480,12672,61761,13056,62401,62081,12864,13824,63169,63361,14144,62721,13760,13440,62529,15360,64705,64897,15680,65281,16320,16e3,65089,64001,15040,15232,64321,14592,63937,63617,14400,10240,59585,59777,10560,60161,11200,10880,59969,60929,11968,12160,61249,11520,60865,60545,11328,58369,9408,9600,58689,9984,59329,59009,9792,8704,58049,58241,9024,57601,8640,8320,57409,40961,24768,24960,41281,25344,41921,41601,25152,26112,42689,42881,26432,42241,26048,25728,42049,27648,44225,44417,27968,44801,28608,28288,44609,43521,27328,27520,43841,26880,43457,43137,26688,30720,47297,47489,31040,47873,31680,31360,47681,48641,32448,32640,48961,32e3,48577,48257,31808,46081,29888,30080,46401,30464,47041,46721,30272,29184,45761,45953,29504,45313,29120,28800,45121,20480,37057,37249,20800,37633,21440,21120,37441,38401,22208,22400,38721,21760,38337,38017,21568,39937,23744,23936,40257,24320,40897,40577,24128,23040,39617,39809,23360,39169,22976,22656,38977,34817,18624,18816,35137,19200,35777,35457,19008,19968,36545,36737,20288,36097,19904,19584,35905,17408,33985,34177,17728,34561,18368,18048,34369,33281,17088,17280,33601,16640,33217,32897,16448];typeof Int32Array<"u"&&(Er=new Int32Array(Er));var O1=t=>{let e=65535;for(let r=0;r<t.length;r++)e=(Er[(e^t[r])&255]^e>>8)&65535;return e},Ar=O1,_1=Oi(wo(),1),z1=new Uint8Array([87,177,249,171,205,90,232,167,156,185,140,231,87,140,81,8]),on=254,Or=new _1.ModeOfOperation.ecb(z1);function k0(t){let e=2+t.length+2,r=(16-e%16)%16,i=new Uint8Array(e+r);i.set([on,e],0),i.set(t,2);let o=Ar(i.slice(0,e-2));return i.set([o&255,o>>8&255],e-2),Or.encrypt(i)}function M1(t){let e=new Uint8Array(11+t.length);return e.set([0,107,1,0,0,34,6,0,2,8,0]),e.set(t.slice().reverse(),11),k0(e)}function G1(t){let e=t.slice(2,7);return k0(e)}function T1(){return k0(Uint8Array.from([5,5,5,5,5]))}function I1(t){let e=new Uint8Array(t.length+7);return e.set([4,23,136,139,29]),e.set(t,5),e.set([0,0],t.length+5),k0(e)}var Bt=t=>({raw:t,length:t[1],opcode:t[2],timestamp:new DataView(t.buffer,t.byteOffset,t.byteLength).getUint32(3,!1),battery:t[35],wholeData:t.slice(7,t.length-2)}),Ei={2:t=>({...Bt(t),needsAck:!0,initialState:t.slice(7,34),battery:t[35]}),3:t=>({...Bt(t),needsAck:t[91]===1,cubeState:t.slice(7,34),move:t[34],battery:t[35],previousMoves:t.slice(36,91)}),4:t=>({...Bt(t),needsAck:!1,cubeState:t.slice(7,34),battery:t[35]}),5:t=>({...Bt(t),needsAck:!1,cubeState:t.slice(7,34),battery:t[35]})};function U1(t){if(!t.length||t.length%16)throw new Error("Invalid QiYi encrypted packet length");let e=Or.decrypt(t),r=e[1];if(e[0]!==on)throw new Error("Invalid QiYi magic byte");if(r<9||r>e.length)throw new Error("Truncated QiYi packet");let i=e.slice(0,r);if(Ar(i)!==0)throw new Error("Invalid QiYi checksum");let o=i[2];if(!Ei[o])throw new Error(`Unknown QiYi opcode ${o}`);if(r<(o===3?94:38))throw new Error("Truncated QiYi state");if(i[35]>100)throw new Error("Invalid QiYi battery level");return Ei[o](i)}function P1(t){if(t.length!==16)return null;let e=Or.decrypt(t);if(e[0]!==204||e[1]!==16)return null;if(Ar(e)!==0)throw new Error("Invalid QiYi orientation checksum");let r=new DataView(e.buffer,e.byteOffset,e.byteLength),[i,o,n,s]=[6,8,10,12].map(l=>r.getInt16(l,!1)/1e3);return{raw:e,quaternion:{x:i,y:-n,z:o,w:s}}}function F1(){return typeof window<"u"&&typeof window.performance?.now=="function"?()=>Math.floor(window.performance.now()):typeof process<"u"&&typeof process.hrtime?.bigint=="function"?()=>Number(process.hrtime.bigint()/1000000n):()=>Date.now()}var B1=F1();var lt=4294967296,W1=1.6,K1={2:"hello",3:"state",4:"sync",5:"freshState"},P0={1:"L'",2:"L",3:"R'",4:"R",5:"D'",6:"D",7:"U'",8:"U",9:"F'",10:"F",11:"B'",12:"B"};function j1(t,e,r){let i,o,n=(l,a)=>{if(l.opcode!==3||!("previousMoves"in l))return;let d=new Map,u=l.previousMoves,y=new DataView(u.buffer,u.byteOffset,u.byteLength);for(let h=0;h+5<=u.length;h+=5){let f=y.getUint32(h,!1),c=u[h+4];P0[c]&&d.set(f,c)}P0[l.move]&&d.set(l.timestamp,l.move);let m=[...d].map(([h,f])=>({timestamp:h,code:f,delta:(h-a+lt)%lt})).filter(h=>h.delta>0&&h.delta<lt/2).sort((h,f)=>h.delta-f.delta);for(let h of m)e.next({move:P0[h.code],cubeTimestamp:h.timestamp/W1,localTimestamp:h.timestamp===l.timestamp?B1():void 0,recovered:h.timestamp!==l.timestamp})};return{processPacket:l=>{let a=ci("initialState"in l?l.initialState:l.cubeState);if(l.opcode===3&&l.needsAck&&(a=ci(Yo())),o!==void 0&&l.opcode!==4){if((l.timestamp-o+lt)%lt>=lt/2)return;n(l,o)}o=l.timestamp,i=a,t.next({type:K1[l.opcode],pattern:a,facelets:Nr(a)}),r.next({type:"battery",battery:l.battery})},currentState:()=>i}}var V1="QY-QYSC",nn=65520,sn=65526,$1="CC:A3:00:00",H1=new Map([["A","CC:A2:00:00"],["S",$1],["XMD","CC:A6:00:00"]]);async function Q1(t){let e=/^(QY-QYSC-([AS])|XMD-TornadoV4-i)-([0-9a-f]{4})\s*$/i.exec(t.name??"");if(!e)return null;let r=H1.get(e[2]?.toUpperCase()??"XMD");return r?we(`${r}:${e[3].slice(0,2)}:${e[3].slice(2)}`):null}async function q1(t,e,r={}){await D0;let i=b0(t,"qiyi",{battery:!0,state:!0,reset:!0,history:!1,orientation:!1,gyroControl:!1,rename:!1},r);try{let o=await i.operation(async()=>{let f=await t.gatt?.connect();return i.closed&&t.gatt?.disconnect(),f});if(!o)throw new Error("Bluetooth GATT unavailable");let n=await i.operation(()=>o.getPrimaryService(nn)),s=await i.operation(()=>n.getCharacteristic(sn)),l=j1(i.events.state,i.events.moves,i.events.info),a=()=>i.write(s,T1()),d,u=i.events.state.subscribe(f=>{f.type==="state"&&(clearTimeout(d),d=setTimeout(()=>{a().catch(c=>{i.closed||i.diagnostic(String(c))})},250))});i.cleanup(()=>{clearTimeout(d),u.unsubscribe()});let y=Promise.resolve();await i.notify(s,f=>{y=y.then(async()=>{i.check();let c=P1(f);if(c){i.capabilities.orientation=!0,i.orientation(c.quaternion);return}let E=U1(f);E.needsAck&&await i.write(s,G1(E.raw)),l.processPacket(E),i.events.protocol.next({type:"protocol",protocol:"qiyi",opcode:E.opcode,data:{...E},raw:E.raw})}).catch(c=>{i.closed||i.diagnostic(String(c))})});let m=i.waitFor(f=>f.opcode===2);m.catch(()=>{}),await i.write(s,M1(Uint8Array.from(rn(e)))),await m;let h={sync:()=>i.write(s,I1(Yo())),freshState:a,requestBattery:a,disconnect:i.disconnect};return i.events.connection.next({type:"connected"}),{device:t,protocol:i.protocol,capabilities:i.capabilities,events:i.events,commands:h}}catch(o){throw await i.disconnect(),o}}var N0={names:[V1,"XMD-TornadoV4-i"],services:[nn],characteristics:[sn],getMacAddress:Q1,initCube:q1};async function ln(t,e){return an(t,e,async r=>(await r.getPrimaryServices()).map(i=>i.uuid.toLowerCase()))}async function an(t,e,r){let i,o,n=!1,s=new Promise((l,a)=>{o=()=>{n=!0,t.gatt?.disconnect(),a(new Error("Service discovery cancelled"))},e.signal?.addEventListener("abort",o,{once:!0}),e.signal?.aborted&&o(),i=setTimeout(()=>{n=!0,t.gatt?.disconnect(),a(new Error("Bluetooth service discovery timed out"))},e.timeoutMs??8e3)});try{return await Promise.race([(async()=>{let l=await t.gatt?.connect();if(!l)throw new Error("Bluetooth GATT unavailable");if(n||e.signal?.aborted)throw l.disconnect(),new Error("Connection cancelled");return r(l)})(),s])}catch(l){throw n=!0,t.gatt?.disconnect(),l}finally{clearTimeout(i),o&&e.signal?.removeEventListener("abort",o)}}var fn=85,Rt=104,vt=128,cn=vt-2,Si=4294967296,d0=[1,2,3],Ae={1:{protocol:"gan-v1",service:"6e400001-b5a3-f393-e0a9-e50e24dc4179",write:"28be4a4a-cd67-11e9-a32f-2a2ae2dbcce4",notify:"28be4cb6-cd67-11e9-a32f-2a2ae2dbcce4",state:4,move:2,disconnect:13,counterModulus:256,commandLength:20},2:{protocol:"gan-v2",service:"8653000a-43e6-47b7-9cb0-5fc21d4ae340",write:"8653000c-43e6-47b7-9cb0-5fc21d4ae340",notify:"8653000b-43e6-47b7-9cb0-5fc21d4ae340",state:2,move:1,disconnect:17,counterModulus:256,commandLength:16},3:{protocol:"gan-v3",service:"00000010-0000-fff7-fff6-fff5fff4fff0",write:65525,notify:65526,state:237,move:1,disconnect:234,counterModulus:256,commandLength:20}},_r=d0.map(t=>Ae[t].service),Y1=d0.flatMap(t=>[Ae[t].write,Ae[t].notify]),Z1=[1,2,66,40,49,145,22,7,32,5,24,84,66,17,18,83],J1=[17,3,50,40,33,1,118,39,32,149,120,20,50,18,2,67],X1=[5,18,2,69,2,1,41,86,18,120,18,118,129,1,8,3],ea=[1,68,40,6,134,33,34,40,81,5,8,49,130,2,33,6],ta=[67,226,91,214,125,220,120,216,7,96,163,218,130,60,1,241],dn={1:{state:[4],info:[5],battery:[9],history:[7],timing:[6],reset:[10]},2:{state:[Rt,1],info:[Rt,4],battery:[Rt,7],history:[Rt,3],reset:[Rt,5]},3:{state:[221,4,0,237,0,0],info:[223,3,0,0,0],battery:[221,4,0,239,0,0],history:[209,4],reset:[210,13]}};function ra(t,e){return t===1?ia(e):oa(Ae[t].counterModulus,e)}function ia(t){let e=new xt(256,t.emit,t.recover);return{reset:()=>{e.step=void 0},state:r=>{e.step===void 0&&e.reset(r)},live:(r,i,o)=>e.accept(r,i,o),history:(r,i)=>{e.accept(r,i,[],void 0,!0),e.step===r&&t.cancelRecovery()}}}function oa(t,e){let r,i,o=0,n=new Map,s=(u,y)=>(u-y+t)%t,l=()=>{n.clear(),r=void 0},a=u=>{let y=u.cubeTimestamp;y!==void 0&&(i!==void 0&&i-y>Si/2&&(o+=Si),i=y,u={...u,cubeTimestamp:o+y}),e.emit(u)},d=()=>{for(;r!==void 0;){let u=(r+1)%t,y=n.get(u);if(!y)break;r=u,n.delete(u),a(y)}n.size||e.cancelRecovery()};return{reset:l,state:u=>{if(r===void 0){r=u;return}let y=s(u,r);y>0&&y<vt?e.recover((u+1)%t,y):y>=vt&&y<t/2&&(e.cancelRecovery(),n.clear(),r=u,e.discardGap(y))},live:(u,y,m,h)=>{if(r===void 0||h===void 0)return;let f=s(u,r),c=y[0];if(!(f===0||f>=t/2||!c)){if(n.set(u,{move:c,step:u,cubeTimestamp:h,localTimestamp:performance.now()}),n.size>vt){e.cancelRecovery(),l(),e.refreshState();return}d(),n.size&&f>1&&e.recover(u,f-1)}},history:(u,y)=>{if(r===void 0)return;let m=r;y.forEach((h,f)=>{let c=(u-f+t)%t,E=s(c,m);E>0&&E<vt&&!n.has(c)&&n.set(c,{move:h,step:c,recovered:!0})}),d()}}}function na(t,e,r){let i=Ae[e],o=i.counterModulus,n,s=!1,l,a=S=>{let b=n===void 0?1:(S.step-n+o)%o,U=b>0&&b<o/2;t.move(S,U),U&&(n=S.step)},d=S=>t.diagnostic(String(S)),u=()=>{r.requestState().catch(d)},y=()=>{clearTimeout(l),l=void 0},h=ra(e,{emit:a,recover:(S,b)=>{l||(t.diagnostic(`Missing ${b} ${b===1?"move":"moves"}; requesting history`,"gap",b),l=setTimeout(()=>{l=void 0,!t.closed&&(h.reset(),t.diagnostic("History recovery timed out; refreshing authoritative cube state","warning"),u())},1e3),r.requestHistory(S,Math.min(cn,b+1)).catch(d))},cancelRecovery:y,refreshState:u,discardGap:S=>t.diagnostic("Move gap exceeds the recoverable history; using authoritative state","gap",S)}),f=()=>{y(),h.reset(),n=void 0};t.cleanup(f);let c=(S,b)=>{S%=o;let U=n===void 0?0:(S-n+o)%o;n!==void 0&&U>=o/2||(t.state(b,S),s=!0,n=S,h.state(S))},E=S=>{S.step!==void 0&&(S.moves?(h.history(S.step,S.moves),t.events.history.next({type:"history",step:S.step,moves:S.moves})):S.durations&&t.events.history.next({type:"history",step:S.step,durations:S.durations}))},D=S=>{S.battery!==void 0&&t.events.info.next({type:"battery",battery:S.battery,charging:S.charging}),(S.name!==void 0||S.hardwareVersion!==void 0||S.firmwareVersion!==void 0)&&t.events.info.next({type:"device",name:S.name,hardwareVersion:S.hardwareVersion,firmwareVersion:S.firmwareVersion,protocol:t.protocol,data:S.data}),S.gyroEnabled!==void 0&&t.events.info.next({type:"gyro",gyroEnabled:S.gyroEnabled})};return{processPacket:(S,b)=>{S.facelets&&S.step!==void 0&&c(S.step,S.facelets),S.opcode===i.move&&S.moves&&S.step!==void 0?h.live(S.step%o,S.moves,S.durations,S.time):E(S),D(S),S.quaternion&&t.orientation(S.quaternion,S.angularVelocity),t.events.protocol.next({type:"protocol",protocol:t.protocol,opcode:S.opcode,data:S.data,raw:b}),S.opcode===i.disconnect&&t.disconnect()},reset:f,get hasInitialState(){return s}}}function zr(t,e){if(t<0||t>5||e>1)throw new Error("Invalid GAN move");return"URFDLB"[t]+(e?"'":"")}function Ri(t){return zr(t>>1,t&1)}function u0(t,e){return String.fromCharCode(...t.array(e,8)).replace(/\0+$/,"")}function Lt(t,e){return t.array(2,e).join(".")}function wi(t,e){return[...t,e-t.reduce((r,i)=>r+i,0)]}function vi(t,e){return[...t,(e-t.reduce((r,i)=>r+i,0)%e)%e]}function Mr(t,e,r){let i=t.read(e===1?8:16,e!==1),o=wi(t.array(7,3),28),n=vi(t.array(7,2),3),s=e===1?void 0:t.read(2),l=wi(t.array(11,4),66),a=vi(t.array(11,1),2),d=e===1?void 0:t.read(1),u={step:i,cornerBlockOrderList:o,cornerBlockDirectionList:n,edgeBlockOrderList:l,edgeBlockDirectionList:a};return e!==1&&Object.assign(u,{reservedCornerOrientation:s,reservedEdgeOrientation:d}),e===3&&(u.offset=t.read(3)),{opcode:r,step:i,data:u,facelets:bo(o,n,l,a)}}function un(t,e,r){let i=c=>{let E=t.read(1),D=t.read(c-1);return{sign:E,value:D}},o=Array.from({length:4},()=>i(16)),n=Array.from({length:3},()=>i(4)),s={dataFour1:o,angleSpeed1:n};r===1?(s.dataFour2=Array.from({length:4},()=>i(16)),s.angleSpeed2=Array.from({length:3},()=>i(4))):s.offset=t.read(4);let l=({sign:c,value:E})=>(c?-1:1)*E,[a,d,u,y]=o.map(c=>l(c)/32767),[m,h,f]=n.map(l);return{opcode:e,data:s,quaternion:{w:a,x:d,y,z:-u},angularVelocity:{x:m,y:f,z:-h}}}function Gr(t,e,r,i){if(e>100)throw new Error("Invalid GAN battery level");return{opcode:t,battery:e,charging:i,data:{...r,batteryPower:e}}}function hn(t,e){let r=t.read(32,!0),i=t.read(16,!0),o=t.read(2),n=[2,32,8,1,16,4].indexOf(t.read(6)),s=zr(n,o);return{opcode:e,step:i,time:r,moves:[s],durations:[],data:{time:r,step:i,formula:s}}}function pn(t,e){let r=t.read(8),i=Array.from({length:Math.floor(t.remaining/4)},()=>zr([1,5,3,0,4,2].indexOf(t.read(3)),t.read(1)));return{opcode:e,step:r,moves:i,data:{step:r,formulaHistory:i}}}function sa(t,e){switch(e){case 1:return un(t,e,1);case 2:{let r=t.read(8),i=t.array(7,5),o=t.array(7,16);return{opcode:e,step:r,moves:i.map(Ri),durations:o,data:{step:r,formula:i[0],formulaHistory:i.slice(1),duration:o[0],durationHistory:o.slice(1)}}}case 3:{let r=t.read(3),i=t.read(3),o=Array.from({length:i},()=>({pos:t.read(1),face1:t.read(3),angle1:t.read(9),face2:t.read(3),angle2:t.read(9)}));return{opcode:e,data:{step:r,count:i,array:o}}}case 4:return Mr(t,1,e);case 5:{let r=!!t.read(4),i=Lt(t,8),o=Lt(t,8),n=u0(t,8),s=!!t.read(1),l=!!t.read(1);return{opcode:e,name:n,hardwareVersion:i,firmwareVersion:o,gyroEnabled:s,data:{isRestartNoPower:r,deviceVersion:i,version:o,model:n,gyroscopeState:s,gyroscopeReady:l}}}case 6:{let r=t.read(8),i=t.read(4),o=t.array(i,16,!0);return{opcode:e,step:r,durations:o,data:{step:r,count:i,durationHistory:o}}}case 7:{let r=t.read(8),i=t.read(5),o=t.array(i,5);return{opcode:e,step:r,moves:o.map(Ri),data:{step:r,count:i,formulaHistory:o}}}case 9:{let r=t.read(4);return Gr(e,t.read(8),{chargingState:r},r===1)}case 13:return{opcode:e,data:{}};case 14:return{opcode:e,data:{result:t.read(32,!0)}};default:return{opcode:e,data:{}}}}function la(t,e){switch(e){case 1:return hn(t,e);case 2:return Mr(t,2,e);case 6:return pn(t,e);case 7:{if(t.remaining<64)throw new Error("Truncated GAN hardware information");let r=t.read(8),i=u0(t,5),o=Lt(t,4),n=Lt(t,4);return{opcode:e,name:i,hardwareVersion:n,firmwareVersion:o,data:{restartReson:r,model:i,version:o,deviceVersion:n}}}case 16:return Gr(e,t.read(8),{});case 17:return{opcode:e,data:{status:t.read(8)}};case 8:case 18:return{opcode:e,data:{result:!!t.read(8)}};case 9:return{opcode:e,data:{result:t.read(32,!0)}};case 20:return{opcode:e,data:{time:t.read(32,!0)}};case 15:return{opcode:e,data:{flag:t.read(8)}};default:return{opcode:e,data:{}}}}function aa(t,e){switch(e){case 1:return hn(t,e);case 237:return Mr(t,3,e);case 209:return pn(t,e);case 236:return un(t,e,3);case 239:{let r=t.read(8);return Gr(e,t.read(8),{index:r})}case 252:{let r=t.read(8),i=u0(t,Math.floor(t.remaining/8));return{opcode:e,name:i,data:{index:r,model:i}}}case 253:case 254:{let r=t.read(8),i=Lt(t,4);return e===253?{opcode:e,firmwareVersion:i,data:{index:r,version:i}}:{opcode:e,hardwareVersion:i,data:{index:r,deviceVersion:i}}}case 255:{let r=t.read(8),i=t.array(6,8).reverse().map(o=>o.toString(16).padStart(2,"0")).join(":");return{opcode:e,data:{index:r,macAddress:i}}}case 250:case 245:{let r=t.read(8),i=[t.read(16,!0),...t.array(e===250?2:4,8)].join(".");return{opcode:e,data:{index:r,[e===250?"productDate":"buildTime"]:i}}}case 246:return{opcode:e,data:{index:t.read(8),restartReason:t.read(16,!0)}};case 2:return{opcode:e,data:{time:t.read(32,!0)}};case 210:case 220:return{opcode:e,data:{result:t.read(32,!0)}};case 211:case 212:return{opcode:e,data:{result:t.read(8)}};case 234:return{opcode:e,data:{type:t.read(8)}};case 238:return{opcode:e,data:{tag:t.read(8),faceOld:t.read(8),faceCur:t.read(8),angleInit:t.read(16,!0),angleLast:t.read(16,!0),angleCur:t.read(16,!0),parallel:t.read(8)}};case 240:return{opcode:e,data:{index:t.read(8),content:u0(t,15)}};case 17:case 18:{let r={[e===17?"configStatus":"index"]:t.read(8)};for(let i of["whiteRaw","redRaw","greenRaw","yellowRaw","orangeRaw","blueRaw"])r[i]=t.read(8);return{opcode:e,data:r}}case 19:return{opcode:e,data:{index:t.read(8),FaceID:t.read(8),angleRaw:t.read(8)}};case 20:return{opcode:e,data:{index:t.read(8),FaceID_B:t.read(4),FaceID_A:t.read(4),angleRaw_A:t.read(8),angleRaw_B:t.read(8)}};case 26:return{opcode:e,data:{index:t.read(8),FaceID:t.read(8),startMS:t.read(32),durationMS:t.read(32)}};case 27:return{opcode:e,data:{faceID:t.read(3),valid:t.read(1),durationMS:t.read(12),lastStep:t.read(8),startMS:t.read(32,!0)}};case 4:return{opcode:e,data:{model:t.read(8)}};default:return{opcode:e,data:{}}}}var fa={1:sa,2:la,3:aa};function F0(t,e){let r=new We(t);if(e===2&&r.read(8)!==fn)throw new Error("Invalid GAN packet header");let i=r.read(e===1?4:8),o=t.length*8;if(e!==1){let s=r.read(8);o=r.offset+s*8}if(o>t.length*8)throw new Error("Truncated GAN packet");let n=new We(t,o);return n.offset=r.offset,fa[e](n,i)}function ca(t){for(let e=0;e<8;e++)t.write(3,e);for(let e=0;e<8;e++)t.write(2,0);for(let e=0;e<12;e++)t.write(4,e);for(let e=0;e<12;e++)t.write(1,0)}function ke(t,e,...r){let[i,o]=r;if(r.length!==(e==="history"||e==="timing"?2:0))throw new Error("Invalid GAN command parameters");let n=dn[t][e];if(!n)throw new Error(`Unsupported GAN V${t} command: ${e}`);let s=new ht;for(let l of n)s.write(8,l);if(e==="history"||e==="timing"){let l=t===1?8:16,a=2**l-1;if(!Number.isInteger(i)||i<0||i>a||!Number.isInteger(o)||o<1||o>a)throw new Error("Invalid GAN history range");s.write(l,i,t!==1).write(l,o,t!==1)}return s.bytes(Ae[t].commandLength)}function da(t){let e=new ht;for(let r of dn[t].reset)e.write(8,r);return ca(e),e.bytes(Ae[t].commandLength)}var ua=Js;function ha(t,e){if(e===1)return[{...F0(t,e),raw:t}];if(e===2){if(t.length<3||t[0]!==fn)throw new Error("Invalid GAN packet header");let n=t[2];if(!n||3+n>t.length)throw new Error(`Truncated GAN V2 event: opcode 0x${t[1].toString(16)}, declared ${n} payload bytes, received ${t.length-3}`);let s=t.slice(0,3+n);return[{...F0(s,e),raw:s}]}if(t.length<4||ua(t.slice(0,-2))!==(t[t.length-2]|t[t.length-1]<<8))throw new Error("Invalid GAN V3 checksum");let r=0,i=t.length-2,o=[];for(;r+2<=i&&t[r]!==0;){let n=t[r+1];if(!n||r+2+n>i)throw new Error("Truncated GAN record");let s=t.slice(r,r+2+n);o.push({...F0(s,e),raw:s}),r+=2+n}return o}function pa(t){if(t.length<18)throw new Error("Truncated legacy GAN state");let e=t.slice(0,18);for(let i=0;i<18;i+=2)[e[i],e[i+1]]=[e[i+1],e[i]];let r=new We(e);return Array.from({length:6},(i,o)=>{let n=r.array(8,3).map(s=>{if(s>5)throw new Error("Invalid legacy GAN color");return"URFDLB"[s]});return n.splice(4,0,"URFDLB"[o]),n.join("")}).join("")}function Di(t){if(!Number.isInteger(t)||t<0||t>17)throw new Error("Invalid legacy GAN move");return"URFDLB"[Math.floor(t/3)]+["","2","'"][t%3]}async function ya(t,e,r){let i=new yt(ta,new Uint8Array(16),e,!0),o=b0(t,"gan-legacy",{battery:!0,state:!0,reset:!0,history:!0,orientation:!0,gyroControl:!1,rename:!1},r),n=new Map,s,l=!1,a=new xt(256,c=>o.move(c),()=>{l||(l=!0,m.requestHistory().then(async()=>{l&&await m.freshState()}).catch(c=>o.diagnostic(String(c))).finally(()=>{l=!1}))});o.cleanup(()=>{s&&clearTimeout(s)});let d=c=>{let E=n.get(c);if(!E)throw new Error(`Missing legacy GAN characteristic: ${c}`);return E},u=async(c,E=!0)=>{let D=await o.operation(()=>d(c).readValue()),k=Co(D);return E?i.decrypt(k):k},y=(c,E,D)=>o.events.protocol.next({type:"protocol",protocol:o.protocol,opcode:c,raw:E,data:D}),m={disconnect:o.disconnect,freshState:async()=>{let c=await u(65522);if(c.length<19)throw new Error("Truncated legacy GAN state");o.state(pa(c),c[18]),c.length>18&&a.reset(c[18]),y(65522,c,{step:c[18]})},sync:async()=>{let c=new ht;for(let D=0;D<6;D++)for(let k=0;k<8;k++)c.write(3,D);let E=c.bytes();for(let D=0;D<E.length;D+=2)[E[D],E[D+1]]=[E[D+1],E[D]];await o.write(d(65522),E),await m.freshState()},requestBattery:async()=>{let c=await u(65527);if(c.length<10)throw new Error("Truncated legacy GAN battery");if(c[7]>100)throw new Error("Invalid legacy GAN battery");o.events.info.next({type:"battery",battery:c[7],charging:c[6]===1}),y(65527,c,{voltage:c[8]|c[9]<<8})},requestInfo:async()=>{let c=await u(65528,!1);o.events.info.next({type:"device",name:t.name,protocol:o.protocol,data:{bytes:[...c]}}),y(65528,c,{})},requestMoveTimes:async()=>{let c=await u(65526),E=new We(c);o.events.history.next({type:"history",step:E.read(8),durations:E.array(9,16,!0)}),y(65526,c,{})},requestHistory:async()=>{let c=await u(65523);if(c.length<19)throw new Error("Truncated legacy GAN history");let E=Array.from(c.slice(1,19)).reverse().map(Di);o.events.history.next({type:"history",step:c[0],moves:E}),a.accept(c[0],E,[],void 0,!0),a.step===c[0]&&(l=!1),y(65523,c,{step:c[0],moves:E})}},h=async c=>{let E=c[12];if(a.step===E)return;let D=await u(65526),k=new We(D),S=k.read(8),b=k.array(9,16,!0),U=Array.from(c.slice(13,19)).reverse().map(Di);a.accept(E,U,S===E?b:[])},f=async()=>{if(!o.closed){try{let c=await u(65525);if(c.length<19)throw new Error("Truncated legacy GAN motion packet");let E=c[12];await h(c);let D=new DataView(c.buffer,c.byteOffset,c.byteLength),[k,S,b]=[0,2,4].map(U=>D.getInt16(U,!0)/16384);o.orientation({x:k,y:S,z:b,w:Math.sqrt(Math.max(0,1-k*k-S*S-b*b))}),y(65525,c,{step:E,angles:[...c.slice(6,12)]})}catch(c){o.closed||o.diagnostic(String(c))}o.closed||(s=setTimeout(()=>{f()},30))}};try{o.check();let c=t.gatt;if(!c)throw new Error("Bluetooth GATT unavailable");let E=await o.operation(()=>c.getPrimaryService(65520));for(let D of[65522,65523,65525,65526,65527,65528])n.set(D,await o.operation(()=>E.getCharacteristic(D)));return await m.freshState(),await m.requestInfo(),await m.requestBattery(),o.events.connection.next({type:"connected"}),f(),{device:t,protocol:o.protocol,capabilities:o.capabilities,events:o.events,commands:m}}catch(c){throw await o.disconnect(),c}}async function ma(t,e,r={}){await D0;let i=await ln(t,r),o=r.protocol?d0.find(S=>Ae[S].protocol===r.protocol):d0.find(S=>i.includes(Ae[S].service));if(!o||r.protocol==="gan-legacy")return ya(t,e,r);let n=Ae[o],s=t.gatt;if(!s)throw new Error("Bluetooth GATT unavailable");let l=t.name?.startsWith("AiCube"),a=new yt(l?X1:Z1,l?ea:J1,e,!1,!1),d=b0(t,n.protocol,{battery:!0,state:!0,reset:!0,history:!0,orientation:o!==2,gyroControl:!1,rename:!1},r),u=0,y,m=0;r.onProgress?.(`GAN V${o} service selected; enabling notifications\u2026`);let h,f=S=>d.write(h,a.encrypt(S)),c=(S,b)=>{if(!Number.isInteger(S)||S<0||S>65535||!Number.isInteger(b)||b<1||b>cn)throw new Error("Invalid history range");if(o===1)return f(ke(o,"history",S&255,Math.min(b,28)));let U=S&255;return U&1||(U=U-1&255),f(ke(o,"history",U,Math.min(b+(b&1),U+1)))},E=na(d,o,{requestState:()=>f(ke(o,"state")),requestHistory:c}),D=d.events.diagnostics.subscribe(S=>{!E.hasInitialState&&S.type==="error"&&(y=S.message,m++<3&&r.onProgress?.(`GAN V${o} notification rejected: ${S.message}`))});d.cleanup(()=>D.unsubscribe());let k={disconnect:d.disconnect,freshState:()=>f(ke(o,"state")),requestInfo:()=>f(ke(o,"info")),requestBattery:()=>f(ke(o,"battery")),sync:async()=>{E.reset(),await f(da(o)),await f(ke(o,"state"))},requestHistory:c};o===1&&(k.requestMoveTimes=(S,b)=>{if(!Number.isInteger(S)||S<0||S>255||!Number.isInteger(b)||b<1||b>9)throw new Error("GAN V1 timing history requires step 0\u2013255 and count 1\u20139");return f(ke(o,"timing",S,b))});try{let S=await d.operation(()=>s.getPrimaryService(n.service));h=await d.operation(()=>S.getCharacteristic(n.write));let b=await d.operation(()=>S.getCharacteristic(n.notify));await d.notify(b,j=>{u++,u===1&&r.onProgress?.(`GAN notification received (${j.length} bytes); decoding\u2026`);for(let V of ha(a.decrypt(j),o))E.processPacket(V,V.raw)});let U=d.waitFor(j=>j.opcode===n.state);return U.catch(()=>{}),r.onProgress?.("Requesting GAN hardware information, state, and battery\u2026"),await f(ke(o,"info")),await f(ke(o,"state")),await f(ke(o,"battery")),await U,d.events.connection.next({type:"connected"}),{device:t,protocol:d.protocol,capabilities:d.capabilities,events:d.events,commands:k}}catch(S){if(await d.disconnect(),!E.hasInitialState&&!r.signal?.aborted){let b=ga(u,y);throw r.onProgress?.(b),new Error(`${S instanceof Error?S.message:String(S)} ${b}`)}throw S}}function ga(t,e){if(t===0)return"No Bluetooth notifications arrived after the startup requests.";let r=e?`last decoding error: ${e}`:"none supplied a valid initial state";return`${t} notification(s) arrived; ${r}.`}var Me={names:["GAN","MG","AiCube"],services:[..._r,65520,6154],characteristics:Y1,initCube:ma,getMacAddress:async()=>null};function yn(){return typeof navigator>"u"?{}:navigator.userAgentData??{}}function Ea(t=yn()){let e=t.brands?.some(({brand:r,version:i})=>/^(Chromium|Google Chrome)$/.test(r)&&Number.parseInt(i,10)<130);return Array.from({length:256},(r,i)=>[i<<8,i<<8|1]).flat().filter(r=>r!==0||!e)}function Sa(t){return t instanceof DataView?t.byteLength<2?[]:[[t.getUint16(0,!0),new DataView(t.buffer,t.byteOffset+2,t.byteLength-2)]]:t}var Ci={gan:1,moyu:0};function Ra(t,e){if(!t)return null;for(let[r,i]of Sa(t)){let o=r&255,n=e?Ci[e]:o;if(o!==n||o!==0&&o!==1)continue;let s=o===Ci.gan;if(i.byteLength<(s?6:9))continue;let l=s?Math.min(i.byteLength,9)-6:3,a=new Uint8Array(i.buffer,i.byteOffset+l,6);return Array.from(a).reverse().map(d=>d.toString(16).padStart(2,"0")).join(":")}return null}function wa(t,e){return t===0?"No Bluetooth advertisements arrived. Wake the cube, close other cube apps, and check advertisement support in this browser.":e===0?"Advertisements arrived without manufacturer data. Select the cube again to grant manufacturer-data access.":"Manufacturer data arrived, but no supported MAC payload was found."}async function mn(t,e,r={}){let i=r.onProgress??(()=>{}),o=r.platform??yn().platform;return e?.aborted?null:typeof t.watchAdvertisements!="function"||o==="Linux"||o==="Chrome OS"?(i(typeof t.watchAdvertisements!="function"?"This browser does not expose Bluetooth advertisements. In Chrome/Edge, enable Experimental Web Platform features and relaunch; in Bluefy, enable BLE Advertisements.":"This platform does not deliver Bluetooth advertisements. A saved or manually supplied full MAC is required for modern GAN cubes."),null):(i("Waiting for the cube\u2019s Bluetooth advertisement\u2026"),new Promise(n=>{let s=new AbortController,l=!1,a=f=>{l||(l=!0,clearTimeout(h),t.removeEventListener("advertisementreceived",m),e?.removeEventListener("abort",d),s.abort(),n(f))},d=()=>a(null),u=0,y=0,m=f=>{u++;let c=f.manufacturerData;y+=c instanceof DataView?1:c?.size??0;let E=Ra(c,r.family);E&&(i("Cube address received from its Bluetooth advertisement."),a(E))},h=setTimeout(()=>{i(wa(u,y)),a(null)},r.timeoutMs??1e4);t.addEventListener("advertisementreceived",m),e?.addEventListener("abort",d,{once:!0});try{t.watchAdvertisements({signal:s.signal}).catch(f=>{i(`The browser could not watch advertisements: ${f instanceof Error?f.message:String(f)}`),a(null)})}catch{i("The browser could not watch advertisements. Trying another address source."),a(null)}}))}var Sr=[tt,N0,Me],gn={"gan-legacy":Me,"gan-v1":Me,"gan-v2":Me,"gan-v3":Me,"moyu-v4":tt,"moyu-v5":tt,qiyi:N0};function rt(t){if(t.signal?.aborted)throw new Error("Connection cancelled")}function va(t){if(t===Me)return"gan";if(t===tt)return"moyu"}async function Da(t){if(t.device)return t.device;if(typeof navigator>"u"||!navigator.bluetooth)throw new Error("Web Bluetooth is unavailable. Use a supported browser in a secure context.");return navigator.bluetooth.requestDevice({filters:[...Sr.flatMap(e=>e.names.map(r=>({namePrefix:r}))),...[R0,..._r].map(e=>({services:[e]}))],optionalServices:[...new Set(Sr.flatMap(e=>e.services))],optionalManufacturerData:Ea()})}async function Ca(t,e){if(e.macAddress)return null;let r=await e.getSavedMacAddress?.(t);if(!r)return null;try{let i=we(r);return e.onProgress?.("Using the cube\u2019s saved Bluetooth address\u2026"),i}catch{return e.onProgress?.("Ignoring an invalid saved address; trying automatic discovery."),null}}async function ba(t,e){let r=await ln(t,e);if(r.includes(R0))return tt;if(r.some(i=>_r.includes(i)))return Me;throw new Error("No supported 3\xD73 protocol found; use an explicit protocol for a renamed legacy cube")}async function ka(t,e){let r=t.name??"";if(/^(GAN00(PYRA|SK)|GAN(IC251|251UI)|GAN(TI|RO))/i.test(r))throw new Error("This device is not a supported 3\xD73 cube");let i=e.protocol?gn[e.protocol]:Sr.find(d=>d.names.some(u=>r.toUpperCase().startsWith(u.toUpperCase()))),o=await Ca(t,e),n=i===tt&&/^WCU_MY3[23]_[0-9a-f]{4}$/i.test(r),l=!e.macAddress&&!o&&i!==N0&&!n?await mn(t,e.signal,{family:va(i),timeoutMs:e.advertisementTimeoutMs,onProgress:e.onProgress}):null;rt(e);let a=i??await ba(t,e);return{device:t,definition:a,savedMac:o,advertised:l}}async function Na(t,e){if(e.protocol==="gan-v2"||/^GANicV2S_/i.test(t.name??""))return null;try{let r=await an(t,{...e,timeoutMs:e.timeoutMs??3e3},async i=>(await(await i.getPrimaryService(6154)).getCharacteristic(10787)).readValue());return r?.byteLength!==6?null:Array.from(new Uint8Array(r.buffer,r.byteOffset,6)).map(i=>i.toString(16).padStart(2,"0")).join(":")}catch{return rt(e),null}}async function xa(t,e){let{device:r,definition:i,advertised:o,savedMac:n}=t,s=e.macAddress?we(e.macAddress):o??n;if(s??(s=await i.getMacAddress(r)),!s&&i===Me&&(s=await Na(r,e)),rt(e),s??(s=await e.requestMacAddress?.(r)??null),rt(e),!s)throw new Error("Cube MAC address is required. Supply macAddress or requestMacAddress.");return s.length>5?we(s):s}async function La(t,e,r){let{definition:i,device:o,savedMac:n}=t;if(n&&i===Me){r.onProgress?.("Saved cube address did not respond; rediscovering its advertisement\u2026");let s=await mn(o,r.signal,{family:"gan",timeoutMs:r.advertisementTimeoutMs,onProgress:r.onProgress});if(s&&we(s)!==n)return we(s)}if(i===N0&&/^QY-QYSC-S-/i.test(o.name??"")&&/^CC:A3:00:00:/i.test(e))return r.onProgress?.("Checking the cube\u2019s alternate QiYi hardware address\u2026"),e.replace(/CC:A3:00:00:/i,"CC:A3:00:01:");if(r.requestMacAddress&&(i===tt||n)){let s=await r.requestMacAddress(o);return s?we(s):null}return null}async function Aa(t,e){let r=await xa(t,e),{device:i,definition:o}=t;try{return await bi(o,i,r,e)}catch(n){if(e.signal?.aborted||e.macAddress)throw n;let s=await La(t,r,e);if(rt(e),!s)throw n;return bi(o,i,s,e)}}async function Oa(t={}){let e=typeof t=="function"?{requestMacAddress:t}:t;if(rt(e),e.protocol&&!gn[e.protocol])throw new Error("Unsupported cube protocol");let r=await Da(e),i=()=>r.gatt?.disconnect();e.signal?.addEventListener("abort",i,{once:!0});try{let o=await ka(r,e);return await D0,await Aa(o,e)}catch(o){throw r.gatt?.disconnect(),o}finally{e.signal?.removeEventListener("abort",i)}}async function bi(t,e,r,i){rt(i);let o=new AbortController,n=()=>o.abort();i.signal?.addEventListener("abort",n,{once:!0}),i.signal?.aborted&&o.abort();let s=()=>{i.signal?.removeEventListener("abort",n),e.removeEventListener("gattserverdisconnected",s)},l,a,d=new Promise((u,y)=>{a=()=>y(new Error("Connection cancelled")),o.signal.addEventListener("abort",a,{once:!0}),l=setTimeout(()=>{y(new Error("Cube connection timed out; check its MAC address and protocol.")),o.abort(),e.gatt?.disconnect()},i.timeoutMs??2e4)});try{let u=t.initCube(e,r,{...i,signal:o.signal});u.then(m=>{o.signal.aborted&&m.commands.disconnect()},()=>{});let y=await Promise.race([u,d]);return e.addEventListener("gattserverdisconnected",s),y.macAddress??(y.macAddress=r.length>5?we(r):void 0),y}catch(u){throw o.abort(),s(),u}finally{clearTimeout(l),a&&o.signal.removeEventListener("abort",a)}}export{Oa as connectSmartCube,Nr as patternToFacelets};
/*! MIT License. Copyright 2015-2018 Richard Moore <me@ricmoo.com>. See LICENSE.txt. */
