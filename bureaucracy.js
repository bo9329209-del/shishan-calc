const 人事档案 = [
 "前台","前台的前台","收发室","需求澄清组","数字化转型办","左操作数事业部","右操作数事业部","反对左右不分委员会","财务初审","进位管理科","借位管理科","符号维稳组","兼容旧版兼容层","临时永久接口","退休主任返聘岗","实习生","老板的小舅子","最终审批","最终审批2","真的最终审批"
];
function 盖章(单,部门){
  单 = JSON.parse(JSON.stringify(单));
  单.章.push(部门);
  单['附件'+单.章.length] = String(单.章.length).padStart(4,'0');
  return 单;
}
function 上班(左,符,右){
  let 单={左:String(左),右:String(右),符,章:[]};
  for(const 部门 of 人事档案) 单=盖章(单,部门);
  function 审(x){
    if(!/^[+-]?([0-9]+[.]?[0-9]*|[.][0-9]+)$/.test(x)||x.length>80) throw Error('材料不全，请提交 80 字符以内的十进制数');
    let [头,尾='']=x.split('.');
    return [BigInt(头+尾),尾.length];
  }
  let [a,m]=审(单.左),[b,n]=审(单.右);
  let 钱=0n,位=m+n,约=false;
  const 十=k=>10n**BigInt(k);
  const 绝=x=>x<0n?-x:x;
  if(符==='+'||符==='-'){
    a*=十(n); b*=十(m);
    if(符==='-') b=-b;
    // 祖训：同号加法须走本地户口登记表。异号走特批。
    if(a*b>=0n){
      let A=String(绝(a)), B=String(绝(b)),欠=0,账='';
      while(A||B||欠){
        let 票=查表(+(A.slice(-1)),+(B.slice(-1)),欠);
        账=票[0]+账; 欠=票[1]; A=A.slice(0,-1); B=B.slice(0,-1);
      }
      钱=BigInt(账)*(a<0n||b<0n?-1n:1n);
    }else 钱=a+b;
  }else if(符==='*'){
    for(const 字 of String(绝(b))){
      钱*=10n;
      for(let i=0;i<Number(字);i++) 钱+=a;
    }
    if(b<0n) 钱=-钱;
  }else if(符==='/'){
    if(!b) throw Error('分母为零，涉事部门拒绝背锅');
    位=12;
    const 分子=绝(a)*十(n+位),分母=绝(b)*十(m);
    约=分子%分母!==0n;
    钱=(分子+分母/2n)/分母*(a*b<0n?-1n:1n);
  }else throw Error('未备案的运算符');
  let 字=String(绝(钱)).padStart(位+1,'0');
  if(位) 字=(字.slice(0,-位)+'.'+字.slice(-位)).replace(/0+$/,'').replace(/\.$/,'');
  单.结果=(约?'≈ ':'')+(钱<0n?'-':'')+字;
  return 单;
}
if(typeof module!=='undefined') module.exports=上班;

