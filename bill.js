// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;

// თითოეული მეგობრის მთელი წილი
const share = (bill - leftover) / friends;

// ლუწია თუ არა მეგობრების რაოდენობა (მხოლოდ ===-ით)
const isEvenFriends = friends % 2 === 0;

// ორი პირობის გაერთიანება &&-ით
const canCoverShare = bill > 0 && wallet >= share;

// Number("ten") აბრუნებს NaN-ს, რადგან სტრიქონი "ten" რიცხვად ვერ გარდაიქმნება
const invalidNumber = Number("ten");

console.log("Bill:", bill);
console.log("Share per friend:", share);
console.log("Leftover:", leftover);
console.log("Even friends count:", isEvenFriends);
console.log("Can cover share:", canCoverShare);
console.log('Number("ten"):', invalidNumber);