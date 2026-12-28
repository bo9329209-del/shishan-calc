const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ctx={module:{}};
vm.runInNewContext(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0],ctx);
const calc=ctx.module.exports;
for(let a=0;a<10;a++)for(let b=0;b<10;b++)for(let c=0;c<2;c++){
 const [d,e]=ctx.查表(a,b,c);assert.equal(d+10*e,a+b+c)
}
for(let a=-11;a<=11;a++)for(let b=-11;b<=11;b++){
 for(const [op,v] of [['+',a+b],['-',a-b],['*',a*b]])assert.equal(calc(a,op,b).结果,String(v))
}
for(let [a,op,b,v] of [['0.1','+','0.2','0.3'],['-0.5','*','0.03','-0.015'],[1,'/',3,'≈ 0.333333333333'],[-2,'/',3,'≈ -0.666666666667'],[3,'/',2,'1.5'],['999999999999999999','+',1,'1000000000000000000']])assert.equal(calc(a,op,b).结果,v)
assert.throws(()=>calc(1,'/',0));assert.throws(()=>calc('x','+',2));assert.equal(calc(1,'+',1).章.length,20);console.log('1796 checks passed');
