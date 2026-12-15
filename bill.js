//bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
// work out each share here 
const share =(bill - leftover) / friends;
console.log("bill:", bill);
console.log("leftover", leftover);
console.log("Each share:", share);
const isFriendsEven = friends % 2 ===0;
console.log("Friends count is even", isFriendsEven);
const canPay = wallet >= share && bill > 0;
console.log("Can pay:", canPay);
console.log(Number("ten")); //აჩვენებს NaN-ს (Not-a-Number), რადგან ტექსტი "ten" რიცხვად ვერ გარდაიქმნება