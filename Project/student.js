class Student {
  constructor(id, name, age, course) {
    this.id = id;
    this.name = name;
    this.age = age;
    this.course = course;
  }

  introduce() {
    return `Hi, my name is ${this.name}, I am ${this.age} years old, and I am enrolled in ${this.course}.`;
  }
}

class Instructor {
  constructor(id, name, subject) {
    this.id = id;
    this.name = name;
    this.subject = subject;
  }

  teach() {
    return `I am ${this.name} and I teach ${this.subject}.`;
  }
}


function fetchDataWithPromises() {
  fetch("students.json")
    .then(res => res.json())
    .then(data => console.log("Using Promises:", data))
    .catch(err => console.error(err));
}


async function fetchDataWithAsync() {
  try {
    const res = await fetch("students.json");
    const data = await res.json();
    console.log("Using Async/Await:", data);
  } catch (err) {
    console.error(err);
  }
}


async function displayData() {
  const res = await fetch("students.json");
  const data = await res.json();

  const outputDiv = document.getElementById("output");
  outputDiv.innerHTML = "<h2>Expected Output</h2>";

 
  outputDiv.innerHTML += "<h3>Students:</h3>";
  data.students.forEach(s => {
    let studentText = `- ${s.name} (${s.age}) - ${s.course}`;
    if (s.age > 21) {
      studentText = `<span class="highlight">${studentText} *</span>`;
    }
    outputDiv.innerHTML += `<p>${studentText}</p>`;
  });

  
  outputDiv.innerHTML += "<h3>Courses:</h3>";
  data.courses.forEach(c => {
    outputDiv.innerHTML += `<p>- ${c.title}: ${c.description}</p>`;
  });

  
  outputDiv.innerHTML += "<h3>Instructors:</h3>";
  data.instructors.forEach(i => {
    outputDiv.innerHTML += `<p>- ${i.name} - ${i.subject}</p>`;
  });
}


async function showRelationships() {
  const res = await fetch("students.json");
  const data = await res.json();

  const outputDiv = document.getElementById("output");
  outputDiv.innerHTML += "<h3>Data Relationships:</h3>";

  
  data.students.forEach(s => {
    const course = data.courses.find(c => c.title === s.course);
    outputDiv.innerHTML += `<p>${s.name} → ${s.course} → ${course.description}</p>`;
  });

  
  data.courses.forEach(c => {
    const instr = data.instructors.find(i => i.subject.toLowerCase().includes(c.title.toLowerCase()));
    if (instr) {
      outputDiv.innerHTML += `<p>${c.title} → Taught by ${instr.name}</p>`;
    }
  });
}


fetchDataWithPromises();
fetchDataWithAsync();
displayData().then(showRelationships);
