const products = [
  "  mobile phone ",
  " laptop computer  ",
  "Headphones",
  "  smartwatch",
];
// Your code here
//1
const formatted = products.map (element =>{

   const nospace = element.trim();
   const lower = nospace.toLowerCase();
   const normal = lower.charAt(0).toUpperCase() + lower.slice(1);

   return normal;
  })
console.log(formatted);

//2 

