//Declarations
const name = "Nino";
const birthYear = 1987;
let isActive = true;
let rank = "Assistant";
let questQnt = 10;
const currentYear = 2026;
let age = currentYear - birthYear

//Card
console.log(`Name: ${name}`);
console.log(`Birth Year: ${birthYear}`);
console.log(`Status: ${isActive}`);
console.log(`Rank: ${rank}`);
console.log(`Quests: ${questQnt}`);
console.log(`Current Year: ${currentYear}`);
console.log(`Age: ${age}`);

console.log("------------")

//Showing types
console.log(`${name} - type is: ${typeof name}`);
console.log(`${birthYear} - type is: ${typeof birthYear}`);
console.log(`${isActive} - type is: ${typeof isActive}`);
console.log(`${rank} - type is: ${typeof rank}`);
console.log(`${questQnt} - type is: ${typeof questQnt}`);

console.log("------------")

//Single Line statement
console.log(` ${name} * ${rank} * ${questQnt} Quests * Status: ${isActive}`)

//Updated declarations
rank = "Supervisor"
questQnt = 28
console.log("------------")

//Card - Modified
console.log(`Name: ${name}`);
console.log(`Birth Year: ${birthYear}`);
console.log(`Status: ${isActive}`);
console.log(`Rank: ${rank}`);
console.log(`Quests: ${questQnt}`);
console.log(`Current Year: ${currentYear}`);
console.log(`Age: ${age}`);

console.log("------------")
//Updated single statement print
console.log(` ${name} * ${rank} * ${questQnt} Quests * Status: ${isActive}`)
