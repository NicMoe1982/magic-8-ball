//the user can input their username here
const username = "Bob";
//greet the user based on the input
if (username) {
    console.log(`Hello, ${username}!`);
} else {
    console.log("Hello!");
}
//String that is the question user wants to ask Magic 8 Ball
var userQuestion = "Will I be successful in my career?";
if (username){
    console.log(`${username}, you asked: ${userQuestion}`);
} else {
    console.log(`You asked: ${userQuestion}`);
}
//Generate a random number between 0 and 7
var randomNumber = Math.floor(Math.random() * 8);
//Determine the Magic 8-Ball's answer based on the random number
var eightBall = "";
switch (randomNumber) {
    case 0:
        eightBall = "It is certain";
        break;
    case 1:
        eightBall = "It is decidedly so";
        break;
    case 2:
        eightBall = "Reply hazy try again";
        break;
    case 3:
        eightBall = "Cannot predict now";
        break;
    case 4:
        eightBall = "Do not count on it";
        break;
    case 5:
        eightBall = "My sources say no";
        break;
    case 6:
        eightBall = "Outlook not so good";
        break;
    case 7:
        eightBall = "Signs point to yes";
        break;
}
console.log(`The Magic 8-Ball's answer is clear: ${eightBall}`);
