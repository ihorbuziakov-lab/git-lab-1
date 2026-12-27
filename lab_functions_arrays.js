const grades = [10, 8, 12, 7, 9, 11];

for (let i = 0; i < grades.length; i++) {
  console.log(grades[i]);
}
console.log("Кількість оцінок: " + grades.length);

function calculateAverage(grades) {
  let sum = 0;
  for (let i = 0; i < grades.length; i++) {
    sum += grades[i];
  }
  return sum / grades.length;
}

function findMaxGrade(grades) {
  let max = 0;
  for (let i = 0; i < grades.length; i++) {
    if (grades[i] > max) {
      max = grades[i];
    }
  }
  return max;
}

function countHighGrades(grades) {
  let count = 0;
  for (let i = 0; i < grades.length; i++) {
    if (grades[i] >= 10) {
      count++;
    }
  }
  return count;
}

console.log("Середній бал: " + calculateAverage(grades));
console.log("Найвища оцінка: " + findMaxGrade(grades));
console.log("Кількість високих оцінок: " + countHighGrades(grades));
