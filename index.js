// Function to decode reversed messages
function decodeMessage(message) {
  return message.split('').reverse().join('');
}

// Task 1: Decode messages

let msg1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let msg2 = "!ecitcarp htiw retteb teg ll'uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let msg3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
let msg4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";

console.log(decodeMessage(msg1));
console.log(decodeMessage(msg2));
console.log(decodeMessage(msg3));
console.log(decodeMessage(msg4));


// Task 2: Your own messages

let myMessage1 = "You got this";
let myMessage2 = "Keep going";

let reversed1 = myMessage1.split('').reverse().join('');
let reversed2 = myMessage2.split('').reverse().join('');

console.log("Original:", myMessage1);
console.log("Reversed:", reversed1);

console.log("Original:", myMessage2);
console.log("Reversed:", reversed2);