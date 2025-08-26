
// With a single integer as the input, generate the following until a = x [series of numbers as shown in below examples]
 
//   Output: (examples)
//     1) input a = 1, then output : 1
//     2) input a = 2, then output : 1
//     3) input a = 3, then output : 1, 3, 5
//     4) input a = 4, then output : 1, 3, 5


const a=6;

const series = (n)=>{

    n%2==0 ? n=n-1 : n=n ;
    for(let i =1; i<=n; i++){
        console.log(2*i-1);
    }
}

series(a);

