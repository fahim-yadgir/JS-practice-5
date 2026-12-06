let student = [
    {name:"Fahim",marks:40},
    {name:"ashraf",marks:85},
    {name:"zishon",marks:75}
]

student.forEach(student=>{
    console.log(student.name,student.marks)
})

let highest = student[0];

student.forEach(student=>{
    if (student.marks > highest.marks){
        highest=student
    }
})

console.log(highest,highest.name,highest.marks)