// problem 1
const multiplyValue = (value: number, multiplier?: number): number => {
  if (multiplier !== undefined) {
    return value * multiplier;
  } else {
    return value * 2;
  }
};

// problem 2
type ProcessInput = string | number | boolean;
const processInput = (value: ProcessInput): string | number => {
  if (typeof value === "string") {
    return value.trim().toLowerCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    if (value) {
      return "Active";
    } else {
      return "Inactive";
    }
  }
};

// problem 3
type Coordinate = readonly [number, number, string];
const formatCoordinate = (coordinate: Coordinate): string => {
  const [latitude, longitude, locationName] = coordinate;
  return `Location: ${locationName} (${latitude}, ${longitude})`;
};

// problem 4

const concatenateArrays = <T>(...arrays: T[][]) => {
  let newArray: T[] = [];
  arrays.forEach((arr) => {
    arr.forEach((item) => newArray.push(item));
  });
  return newArray;
};

// problem 5
interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}

const getPopularCourses = (
  courses: Course[],
  minStudents: number,
): Course[] => {
  const newArray = courses.filter(
    (item) => item.isPublished && item.students >= minStudents,
  );
  return newArray;
};

// problem 6
const pluckValues = <T, K extends keyof T>(item: T[], key: K): T[K][] => {
  return item.map((singleItem) => singleItem[key]);
};

// problem 7
class Employee {
  protected name: string;
  private baseSalary: number;

  constructor(name: string, baseSalary: number) {
    this.name = name;
    this.baseSalary = baseSalary;
  }

  getDetails(): string {
    return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;
  }
}

class Manager extends Employee {
  private department: string;

  constructor(name: string, baseSalary: number, department: string) {
    super(name, baseSalary);
    this.department = department;
  }
  getRoleInfo(): string {
    return `Manager of ${this.department}: ${this.name}`;
  }
}

// problem 8
const validateAgeAsync = async (age: number): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (age < 18) {
      reject(new Error("Access Denied: Must be 18 or older"));
    } else {
      setTimeout(() => {
        resolve("Access Granted");
      }, 1000);
    }
  });
};
