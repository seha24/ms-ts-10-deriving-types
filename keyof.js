"use strict";
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//--------------------------------- 122. Extracting Keys with keyof
Object.defineProperty(exports, "__esModule", { value: true });
// type User = { name: string; age: number };
// type UserKeys = keyof User;
// let validKey: UserKeys;
// validKey = 'age';
// validKey = 'name';
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//--------------------------------- 123. keyof & A More Useful Example
// function getProp<T extends object, U extends keyof T>(obj: T, key: U) {
//   const val = obj[key];
//   if (val === undefined && val === null) {
//     throw new Error('Accessing undefined or null value.');
//   }
//   return val;
// }
// const user1 = { name: 'John', age: 36 };
// const val1 = getProp(user1, 'name');
// const val2 = getProp(user1, 'age');
// console.log(val1, val2);
// const data = { id: 1, isStored: true, values: [1, 23, 45, 6] };
// const val3 = getProp(data, 'id');
// const val4 = getProp(data, 'isStored');
// const val5 = getProp(data, 'values');
// console.log(val3, val4, val5);
//# sourceMappingURL=keyof.js.map