function createGreeting (firstName: string, lastName: string, timeOfDay: string): string {
    const formattedName = function formatName(firstName: string, lastName: string): string {
        const res = `${firstName} ${lastName}`;

        return res;
    }

    let greeting = function getGreeting(timeOfDay: string): string {
        let res = ""

        if (timeOfDay === "morning") {
            res = "Good morning";
        } else if (timeOfDay === "afternoon") {
            res = "Good afternoon"
        } else if (timeOfDay === "evening") {
            res = "Good evening" 
        } else {
            throw new Error("Must be a valid timeOfDay")
        }

        return res;
    }

    const finalGreeting = `${formattedName}, ${greeting}`;

    return finalGreeting;
}

console.log(createGreeting('Ava', 'Stone', 'morning'));
console.log(createGreeting('Noah', 'Kim', 'evening'));
console.log(createGreeting('Mina', 'Patel', 'afternoon'));