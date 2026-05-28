// p-1
function filterEvenNumbers(numbers: number[]): number[] {
    const evenNum: number[] = numbers.filter((num) => num % 2 === 0);
  return evenNum;
}

// p-2
function reverseString(str: string): string {
  let reversedStr: string = "";
  for (let i = str.length-1; i>=0; --i) {
    reversedStr += str[i];
  }
  return reversedStr;
}

// p-3
type StringOrNumber = string | number;

function checkType(val: StringOrNumber){
  return (typeof val==="string") ? "String":"Number"; 
}

// p-4
function getProperty<T>(obj: T, key: keyof T) {
  return obj[key];
}

// p-5
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}
 
function toggleReadStatus(book: Book): Book & {isRead: boolean}{
  return {...book,isRead:true};
}

// p-6
class Person{
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}
 
class Student extends Person{
  grade: string;
  constructor(name: string, age: number, grade: string){
    super(name, age);
    this.grade = grade;
  }
  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

// p-7
type NumArr = number[];

function getIntersection(arr1: NumArr, arr2: NumArr):NumArr{
  const res: NumArr = [];
  for (let i=0; i<arr1.length; ++i) {
    const val = arr1[i];
    if (arr2.includes(val) && !res.includes(val))
      res.push(val);
  }
  return res;
}