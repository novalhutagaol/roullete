const btn = document.getElementsByTagName('button')[0];
const spinOne = document.getElementsByTagName('img')[0];
const spinTwo = document.getElementsByTagName('img')[1];
const spinThree = document.getElementsByTagName('img')[2];
const information = document.querySelector('.container .roullete-container .result');

// find random value section 1
const one = function(){
    let i = Math.random();
        if (i < .05) return 'apple';
        if (i < .1) return 'grape';
        return 'banana';
}

// find random value section 2
const two = function(){
    let i = Math.random();
        if (i < .05) return 'apple';
        if (i < .1) return 'grape';
        return 'banana';
}

// find random value section 3
const three = function(){
    let i = Math.random();
        if (i < .05) return 'apple';
        if (i < .1) return 'grape';
        return 'banana';
}

console.log(one());

btn.addEventListener('click', function(){
    const imgOne = one();
    const imgTwo = two();
    const imgThree = three();    
    const rules = function() {
        if (imgOne == imgTwo && imgTwo == imgThree) {
            return 'You WIN !!!';
        } else {return 'You LOSE';}
    }

    btn.classList.toggle('click');
    spinOne.setAttribute('src', 'img/' + imgOne + '.png');
    spinTwo.setAttribute('src', 'img/' + imgTwo + '.png');
    spinThree.setAttribute('src', 'img/' + imgThree + '.png');
    information.innerHTML = rules();

    setTimeout(function(){
        btn.classList.toggle('click');
    }, 500)
});














// btn.addEventListener('click', function(){
//     let number1 = Math.random();
//     if (number1 < 0.35) {
//         number1 = 'apple';
//     } else if (number1 < 0.55) {
//         number1 = 'grape';
//     } else { number1 = 'banana'; }

//     let number2 = Math.random();
//     if (number2 < 0.35) {
//         number2 = 'apple';
//     } else if (number2 < 0.55) {
//         number2 = 'grape';
//     } else { number2 = 'banana';}

//     let number3 = Math.random();
//     if (number3 < 0.35) {
//         number3 = 'apple';
//     } else if (number3 < 0.55) {
//         number3 = 'grape';
//     } else { number3 = 'banana'; }

//     const rules = function() {
//         if (number1 == number2 && number2 == number3) {
//             return 'You WIN !!!'
//         } else {return 'You LOSE'}
//     }

//     btn.classList.toggle('click');
//     spinOne.setAttribute('src', 'img/' + number1 + '.png');
//     spinTwo.setAttribute('src', 'img/' + number2 + '.png');
//     spinThree.setAttribute('src', 'img/' + number3 + '.png');
//     result.innerHTML = rules();

//     const buttonTimeout = setTimeout(function(){
//         btn.classList.toggle('click');
//     }, 500)
// });