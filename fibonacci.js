function fibonacci(n,memo={}){
    // In fibonacci we have to find the sum of two prev numbers which could be done using recursion 
    // return fibonacci(n-1)+fibonacci(n-2) //But this will cause an error for big numbers as the time complexity becomes 2^n for this type of the answer 
    //to solve this we can use the concept of memoization where we create a memo to store the value of calucated function calls 
    if (n in memo) return memo[n];
    //memo is the object which store the keys 
    if (n ===1 ) return 1;
    if (n === 2) return 1;

    memo[n]= fibonacci(n-1,memo)+fibonacci(n-2,memo) ;
    // console.log(memo[n]);

    return memo[n];
}


console.log(fibonacci(4));
//when we run this we get the memo keys as follows 
//2
//3
//5
//8
