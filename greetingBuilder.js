"use strict";
function createGreeting(firstName, lastName, timeOfDay) {
    function formatName(firstName, lastName) {
        const res = `${firstName} ${lastName}`;
        return res;
    }
    function getGreeting(timeOfDay) {
        let res = "";
        if (timeOfDay === "morning") {
            res = "Good morning";
        }
        else if (timeOfDay === "afternoon") {
            res = "Good afternoon";
        }
        else if (timeOfDay === "evening") {
            res = "Good evening";
        }
        else {
            throw new Error("Must be a valid timeOfDay");
        }
        return res;
    }
    const finalGreeting = `${formatName(firstName, lastName)}, ${getGreeting(timeOfDay)}`;
    return finalGreeting;
}
console.log(createGreeting('Ava', 'Stone', 'morning'));
console.log(createGreeting('Noah', 'Kim', 'evening'));
console.log(createGreeting('Mina', 'Patel', 'afternoon'));
