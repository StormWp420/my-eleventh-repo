
const multilineString = `
    This is a multiline string
    using template literals.
    It preserves line breaks!
`;
const generateHTML = (title, content) => `
    <div class="container">
        <h1>${title}</h1>
        <p>${content}</p>
    </div>
`;
const add = (a, b) => a + b;
const greet = (name) => `Hello, ${name}!`;
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
const evens = numbers.filter(n => n % 2 === 0);
const sum = numbers.reduce((acc, n) => acc + n, 0);
console.log(multilineString);
console.log(generateHTML("My Title", "This is the content of the container."));
console.log(add(5, 3));
console.log(greet("Alice"));
console.log("Doubled:", doubled);
console.log("Evens:", evens);
console.log("Sum:", sum);