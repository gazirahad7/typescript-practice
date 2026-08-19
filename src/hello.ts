const name: string = "TypeScript Learner";
const topicNumber: number = 1;
const strictModeEnabled: boolean = true;

function createMessage(studentName: string, topic: number): string {
  return `Hello, ${studentName}! You are practicing topic #${topic}: TypeScript setup.`;
}

console.log(createMessage(name, topicNumber));
console.log(`Strict mode enabled: ${strictModeEnabled}`);
