// function greet(){
//   console.log("good morning")
// }
// console.log("Hi");
// console.log("how are you")
// greet();

function add(a,b){
  console.log(a+b)
  return(a+b);
}
let result = add(5,6);
console.log(result)

function isEven(num){
  if(num%2===0){
    console.log("Even");
  }
    else{
      console.log("odd")
    }
  }

  isEven(6);



  function sqr(num){
    console.log(num*num)
  }

 sqr(6)

 const addition = (a,b) => 
 {
  console.log(a+b);
 }
addition(10,10)

const welcome = () => {console.log("Welcome to our website");}
welcome();