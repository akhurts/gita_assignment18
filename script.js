let user;
console.log(user ?? "Anonymous");
let users='new_user';
console.log(users ?? "Anonymous");
let firstName = null;
let lastName = null;
let nickName = "Supercoder";
//პირველ ნამდვილ მნიშვნელობას  აჩვენებს.
console.log(firstName || lastName || nickName || "Anonymous");
let height = 0;
console.log(height || 100);
console.log(height ?? 100); 
//loops
let f=0;
while (f<3){
    console.log(i)
    f++;
}
let got = 0;
do {
  alert( g );
  g++;
} while (g < 3);
//ჯერ  bodyს   ამოწმებს  და შემდეგ  პირობას თუ მართალია კიდევერთხელ გაუშვებს
let sum = 0;
while (true) {
  let value = +prompt("Enter a number", '');
  if (!value) break; 
  sum += value;
}
console.log( 'Sum: ' + sum );
//
for (let i=0; i<10 ; i++){
    if (i%2==0)continue
    console.log(i)
}
let a = 2 + 2;

switch (a) {
  case 3:
    console.log( 'Too small' );
    break;
  case 4:
    console.log( 'Exactly!' );
    break;
  case 5:
    console.log( 'Too big' );
    break;
  default:
    console.log( "I don't know such values" );
}
switch (browser) {
  case 'Edge':
    console.log( "You've got the Edge!" );
    break;

  case 'Chrome':
  case 'Firefox':
  case 'Safari':
  case 'Opera':
    console.log( 'Okay we support these browsers too' );
    break;

  default:
    console.log( 'We hope that this page looks ok!' );
}
//functions
function message(){
    console.log("hello world!")
}
message()
message()
let username='peter'
function printMessaage(){
    let  message='hello' + username
    console.log(message)
}
printMessaage()
function checkAge(age) {
  if (age >= 18) {
    return true;
  } else {
    return confirm('Do you have permission from your parents?');
  }
}

let age = prompt('How old are you?', 18);

if ( checkAge(age) ) {
  alert( 'Access granted' );
} else {
  alert( 'Access denied' );
}
//
function showPrimes(n) {

  for (let k = 2; k< n; k++) {
    if (primeNums(k)) continue;

    alert(i);
  }
}

function primeNums(n) {
  for (let k = 2; k < n; k++) {
    if ( n % k== 0) return false;
  }
  return true;
}

