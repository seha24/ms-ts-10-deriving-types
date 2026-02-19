//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//--------------------------------- 126. Introducing Mapped Types

// //---1
// type Operations = {
//   add: (a: number, b: number) => number;
//   subtract: (a: number, b: number) => number;
// };

// type Results = {
//   add: number;
//   subtract: number;
// };

// let mathOperations: Operations = {
//   add(a: number, b: number) {
//     return a + b;
//   },

//   subtract(a: number, b: number) {
//     return a - b;
//   },
// };

// let mathResults: Results = {
//   add: mathOperations.add(1, 2),
//   subtract: mathOperations.subtract(1, 2),
// };

//---2
type Operations = {
  add: (a: number, b: number) => number;
  subtract: (a: number, b: number) => number;
};

type Results<T> = {
  [key in keyof T]: number; //mapped type
};

let mathOperations: Operations = {
  add(a: number, b: number) {
    return a + b;
  },

  subtract(a: number, b: number) {
    return a - b;
  },
};

let mathResults: Results<Operations> = {
  add: mathOperations.add(1, 2),
  subtract: mathOperations.subtract(1, 2),
};
