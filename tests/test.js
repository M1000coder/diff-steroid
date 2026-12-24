const fs=require("fs"),path=require("path"),assert=require("assert");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const code=html.split("// LOGIC START")[1].split("// LOGIC END")[0];
const m={exports:{}}; new Function("module","exports",code)(m,m.exports); const L=m.exports;
let n=0; function eq(a,b,msg){assert.deepStrictEqual(a,b,msg);n++;} function ok(v,msg){assert.ok(v,msg);n++;}

eq(L.diffStats(L.diffLines("a\nb","a\nc")),{added:1,deleted:1,same:1,changed:2});
eq(L.diffLines("x","x"),[{type:"same",text:"x"}]);
ok(L.diffWords("the quick fox","the red fox").some(d=>d.type==="add"&&d.text==="red"));
ok(L.unifiedDiff("a","b","old","new").startsWith("--- old\n+++ new"));
ok(L.unifiedDiff("a","a\nb").includes("+b"));
eq(L.diffStats(L.diffLines("","a")).added,1);
console.log("diff-steroid: "+n+" tests passed");
