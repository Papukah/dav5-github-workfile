
let salaryA = 1000;

let salaryB = 2000;

if (salaryA < salaryB) {
    console.log( salaryA );
}
else {
    console.log( salaryB )
}



let ageA = 15;

let ageB = 16;

if (ageA > ageB) {
    console.log('First is older');
}

else if (ageA < ageB) {
    console.log('Second is older');
}

else if ( ageA === ageB ) {
    console.log('same age');
}


let stringA = 'string'

let stringB = 'string'

if ( stringA === stringB ) {
    console.log( 'stringA and stringB are the ' + 'same' );
}

else if ( stringA > stringB ) {
    console.log('stringA and stringB are different');
}

else if ( stringA < stringB ) {
    console.log('stringA and stringB are different');
}


let temperature = -25;

if (temperature >= -30) {
    console.log( 'too hot');
}

else if (temperature >= -20) {
    console.log( 'perfect');
}

else if (temperature >= -10) {
    console.log( 'A bit chilly');
}

else if (temperature <= -10) {
    console.log( 'too cold');
}


let login = 'admin'

let password = 'admin'

if ( login === 'admin' ) {
    console.log( 'type password' );
}

else if ( password === 'admin' ) {
    console.log( 'enter' );
}


let money =1000;

while ( money <= 1005 ) {
    console.log(money)

    money++;
}

let sevensix = 4;

let sixseven;

let something;

console.log(something|| sevensix || sixseven || "Anonymous");

let tdg =9;


console.log(tdg);