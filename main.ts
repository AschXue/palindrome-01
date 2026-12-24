// Longest palindromic substring length per stdin line (empty line: 0).
// Manacher O(n): sentinels 0/1/2 pad separators so even/odd centres unify;
// radius p[i] at a separator centre equals the palindrome length.
let a=(''+require('fs').readFileSync(0)).split(/\r\n?|\n/);a.at(-1)||a.pop();a.length&&console.log(a.map(x=>{let t=[0,1];for(let c of x)t.push(c,1);t.push(2);let p=Array(t.length).fill(0),c=0,r=0,best=0;for(let i=1;i<t.length-1;i++){p[i]=i<r?Math.min(r-i,p[2*c-i]):0;while(t[i-p[i]-1]===t[i+p[i]+1])p[i]++;if(i+p[i]>r){c=i;r=i+p[i]}if(p[i]>best)best=p[i]}return best}).join('\n'))
