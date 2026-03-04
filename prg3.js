const Student ={
name: "John Doe",
grade: 10,
subjects: ["Math'", "Science", "English"]
};
Student.displayInfo = function() {
console.log("Student Name:", this.name);
consde.log("Grade", this.grade);
console.log ("Subjects:", this.subjects, join(","));
};
student. displayInfo ();