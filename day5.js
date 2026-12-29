// Understand the concept of fetch in console

async function test() {
    console.log("This is asynchronous");

    const response = await fetch("./student.json");
    const student = await response.json();

    console.log(student);
    console.log("Finally data fetched");
}

test().then(() => {
    console.log("Task completed");
});
