// ===== 1. LOOPS =====

// FOR LOOP - Repeat something a specific number of times
function forLoopExample() {
  let result = '';
  for (let i = 1; i <= 5; i++) {
    result += `Number ${i}\n`;
  }
  document.getElementById('forOutput').textContent = result;
}

// WHILE LOOP - Repeat while condition is true
function whileLoopExample() {
  let result = '';
  let count = 5;
  while (count > 0) {
    result += `Countdown: ${count}\n`;
    count--;
  }
  document.getElementById('whileOutput').textContent = result;
}

// FOREACH LOOP - Loop through each item in an array
function forEachExample() {
  const colors = ['Red', 'Blue', 'Green', 'Yellow', 'Purple'];
  let result = '';
  colors.forEach(function(color, index) {
    result += `${index + 1}. ${color}\n`;
  });
  document.getElementById('forEachOutput').textContent = result;
}

// ===== 2. CONDITIONALS =====

// IF/ELSE - Check a condition
function checkAge() {
  const age = document.getElementById('ageInput').value;
  let result = '';
  
  if (age < 13) {
    result = '❌ You are too young!';
  } else if (age < 18) {
    result = '⚠️ You are a teenager!';
  } else if (age < 65) {
    result = '✅ You are an adult!';
  } else {
    result = '👴 You are a senior!';
  }
  
  document.getElementById('ageOutput').textContent = result;
}

// IF/ELSE IF/ELSE - Grade calculator
function checkGrade() {
  const score = document.getElementById('scoreInput').value;
  let result = '';
  
  if (score >= 90) {
    result = `Score: ${score}\nGrade: A+ (Excellent!)`;
  } else if (score >= 80) {
    result = `Score: ${score}\nGrade: A (Very Good!)`;
  } else if (score >= 70) {
    result = `Score: ${score}\nGrade: B (Good)`;
  } else if (score >= 60) {
    result = `Score: ${score}\nGrade: C (Pass)`;
  } else {
    result = `Score: ${score}\nGrade: F (Fail)`;
  }
  
  document.getElementById('gradeOutput').textContent = result;
}

// SWITCH STATEMENT - Multiple choices
function getDayName() {
  const day = document.getElementById('dayInput').value;
  let result = '';
  
  switch(day) {
    case '1':
      result = 'Monday';
      break;
    case '2':
      result = 'Tuesday';
      break;
    case '3':
      result = 'Wednesday';
      break;
    case '4':
      result = 'Thursday';
      break;
    case '5':
      result = 'Friday';
      break;
    case '6':
      result = 'Saturday';
      break;
    case '7':
      result = 'Sunday';
      break;
    default:
      result = 'Invalid day! (Enter 1-7)';
  }
  
  document.getElementById('dayOutput').textContent = result;
}

// ===== 3. ARRAYS =====

// ARRAY BASICS - Create and access arrays
function arrayBasics() {
  const fruits = ['Apple', 'Banana', 'Orange', 'Mango', 'Grapes'];
  
  let result = '';
  result += `Array: ${fruits.join(', ')}\n\n`;
  result += `First fruit: ${fruits[0]}\n`;
  result += `Last fruit: ${fruits[fruits.length - 1]}\n`;
  result += `Total fruits: ${fruits.length}\n`;
  
  document.getElementById('arrayOutput').textContent = result;
}

// ARRAY METHODS - Map, Filter, Reduce
function arrayMethods() {
  const numbers = [1, 2, 3, 4, 5];
  
  // MAP - Transform each item
  const doubled = numbers.map(function(n) {
    return n * 2;
  });
  
  // FILTER - Keep only items that match
  const evens = numbers.filter(function(n) {
    return n % 2 === 0;
  });
  
  // REDUCE - Combine all into one value (sum)
  const sum = numbers.reduce(function(total, n) {
    return total + n;
  }, 0);
  
  let result = '';
  result += `Original: ${numbers.join(', ')}\n`;
  result += `Doubled (map): ${doubled.join(', ')}\n`;
  result += `Even numbers (filter): ${evens.join(', ')}\n`;
  result += `Sum (reduce): ${sum}\n`;
  
  document.getElementById('methodsOutput').textContent = result;
}

// SEARCH in ARRAY
function searchArray() {
  const fruits = ['Apple', 'Banana', 'Orange', 'Mango', 'Grapes'];
  const search = document.getElementById('searchInput').value.toLowerCase();
  
  const found = fruits.find(function(fruit) {
    return fruit.toLowerCase() === search;
  });
  
  let result = '';
  if (found) {
    result = `✅ Found: ${found}`;
  } else {
    result = `❌ "${search}" not found in array\nAvailable: ${fruits.join(', ')}`;
  }
  
  document.getElementById('searchOutput').textContent = result;
}

// ===== 4. OBJECTS =====

// OBJECT BASICS - Create and access properties
function objectBasics() {
  const person = {
    name: 'Varsha',
    age: 18,
    city: 'India',
    hobby: 'Coding'
  };
  
  let result = '';
  result += `Name: ${person.name}\n`;
  result += `Age: ${person.age}\n`;
  result += `City: ${person.city}\n`;
  result += `Hobby: ${person.hobby}\n\n`;
  result += `Full Info:\n${JSON.stringify(person, null, 2)}`;
  
  document.getElementById('objectOutput').textContent = result;
}

// OBJECT with METHODS
function objectMethods() {
  const calculator = {
    add: function(a, b) {
      return a + b;
    },
    subtract: function(a, b) {
      return a - b;
    },
    multiply: function(a, b) {
      return a * b;
    },
    divide: function(a, b) {
      return a / b;
    }
  };
  
  let result = '';
  result += `10 + 5 = ${calculator.add(10, 5)}\n`;
  result += `10 - 5 = ${calculator.subtract(10, 5)}\n`;
  result += `10 × 5 = ${calculator.multiply(10, 5)}\n`;
  result += `10 ÷ 5 = ${calculator.divide(10, 5)}\n`;
  
  document.getElementById('calcOutput').textContent = result;
}

// ARRAY OF OBJECTS - Multiple objects in one array
function arrayOfObjects() {
  const students = [
    { name: 'Varsha', grade: 'A+', score: 95 },
    { name: 'Abhijith', grade: 'A', score: 90 },
    { name: 'Priya', grade: 'A+', score: 92 }
  ];
  
  let result = '';
  result += 'STUDENTS LIST:\n\n';
  students.forEach(function(student, index) {
    result += `${index + 1}. ${student.name}\n`;
    result += `   Grade: ${student.grade}\n`;
    result += `   Score: ${student.score}\n\n`;
  });
  
  document.getElementById('studentsOutput').textContent = result;
}