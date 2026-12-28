from pathlib import Path
s=['// 严禁手改。请先手改生成器。','function 查表(a,b,c){']
for a in range(10):
 for b in range(10):
  for c in range(2):
   s.extend([f'  // 第 {100*a+10*b+c:03} 号红头文件',f'  if(a === {a} && b === {b} && c === {c}) {{',f'    return [{(a+b+c)%10},{(a+b+c)//10}];','  }'])
s.append('  throw Error("此数字尚未落户");\n}')
js='\n'.join(s)+'\n'+Path('bureaucracy.js').read_text(encoding='utf8')
Path('index.html').write_text(Path('form.html').read_text(encoding='utf8').replace('/*插队*/',js),encoding='utf8')
