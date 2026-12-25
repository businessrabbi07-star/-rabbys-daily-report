export const DEFECTS = [
 ['A','Skip Stitch','#d94b4b'],['B','Broken Stitch','#3186d8'],['C','Open Stitch','#159b78'],['D','Pleat','#9254c8'],['E','Up-Down','#d97706'],['F','Puckering','#c04487'],['G','Level Mistake','#5576c7'],['H','Uncut Thread','#758b32'],['I','Needle Mark','#009c9c'],['J','Dirty/Oil Mark','#a66a3f'],['K','Uneven Stitch','#6875b5'],['L','Rib Height Uneven','#d14f8b'],['M','Run Off Stitch','#5b8c45'],['N','Fabric Fault','#b98518'],['O','Slanted','#68717c']
] as const;
export function parseDefects(input:string){
 const out:{code:string,count:number,raw:string}[]=[];
 const re=/\b([A-O])\s*[-:]?\s*(I{1,3}|IV|V|VI{0,3}|IX|X|\d+)\b/gi; let m:RegExpExecArray|null;
 const roman=(s:string)=>{if(/^\d+$/.test(s))return Number(s);const v:any={I:1,V:5,X:10};let n=0,p=0;for(const c of s.toUpperCase().split('').reverse()){const x=v[c]||0;n+=x<p?-x:x;p=x;}return n;};
 while((m=re.exec(input))!==null) out.push({code:m[1].toUpperCase(),count:roman(m[2]),raw:m[0]});
 return out;
}
