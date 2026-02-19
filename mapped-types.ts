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
// type Operations = {
//   add: (a: number, b: number) => number;
//   subtract: (a: number, b: number) => number;
// };

// type Results<T> = {
//   [key in keyof T]: number; //mapped type
// };

// let mathOperations: Operations = {
//   add(a: number, b: number) {
//     return a + b;
//   },

//   subtract(a: number, b: number) {
//     return a - b;
//   },
// };

// let mathResults: Results<Operations> = {
//   add: mathOperations.add(1, 2),
//   subtract: mathOperations.subtract(1, 2),
// };

//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//--------------------------------- 127. Readonly Types & Optional Mapping

//--------1
// type Operations = {
//   add: (a: number, b: number) => number;
//   subtract: (a: number, b: number) => number;
// };

// type Results<T> = {
//   [key in keyof T]?: number; // optional
// };

// let mathOperations: Operations = {
//   add(a: number, b: number) {
//     return a + b;
//   },

//   subtract(a: number, b: number) {
//     return a - b;
//   },
// };

// let mathResults: Results<Operations> = {
//   add: mathOperations.add(1, 2),
//   // subtract: mathOperations.subtract(1, 2), // ? optional
// };

//--------2
// type Operations = {
//   add?: (a: number, b: number) => number;
//   subtract?: (a: number, b: number) => number;
// };

// type Results<T> = {
//   [key in keyof T]-?: number; // optional
// };

// let mathOperations: Operations = {
//   add(a: number, b: number) {
//     return a + b;
//   },

//   subtract(a: number, b: number) {
//     return a - b;
//   },
// };

// let mathResults: Results<Operations> = {
//   add: mathOperations.add(1, 2),
//   subtract: mathOperations.subtract(1, 2), // ? optional
// };

//--------3
// type Operations = {
//   add: (a: number, b: number) => number;
//   subtract: (a: number, b: number) => number;
// };

// type Results<T> = {
//   readonly [key in keyof T]?: number; // optional
// };

// let mathOperations: Operations = {
//   add(a: number, b: number) {
//     return a + b;
//   },

//   subtract(a: number, b: number) {
//     return a - b;
//   },
// };

// let mathResults: Results<Operations> = {
//   add: mathOperations.add(1, 2),
//   // subtract: mathOperations.subtract(1, 2), // ? optional
// };

// // mathResults.add = 10; //ERROR Cannot assign to 'add' because it is a read-only property.

//--------4
type Operations = {
  readonly add: (a: number, b: number) => number;
  readonly subtract: (a: number, b: number) => number;
};

type Results<T> = {
  -readonly [key in keyof T]?: number; // optional  (-readonly)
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
  // subtract: mathOperations.subtract(1, 2), // ? optional
};

mathResults.add = 10; //ERROR Cannot assign to 'add' because it is a read-only property.
