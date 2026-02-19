"use strict";
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//--------------------------------- 124. Understanding Indexed Access Types
Object.defineProperty(exports, "__esModule", { value: true });
//---1
// const appUser = {
//   name: 'John',
//   age: 50,
//   permissions: [{ id: 'p1', title: 'admin', description: 'Access admin granted' }],
// };
// type AppUser = typeof appUser;
//---2
// type AppUser = {
//   name: string;
//   age: number;
//   permissions: {
//     id: string;
//     title: string;
//     description: string;
//   }[]; //an array of objects
// };
// type Perms = AppUser['permissions'];
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//--------------------------------- 125. Accessing Array Elements with Indexed Access Types
// type AppUser = {
//   name: string;
//   age: number;
//   permissions: {
//     id: string;
//     title: string;
//     description: string;
//   }[]; //an array of objects
// };
// type Perms = AppUser['permissions'];
// type Perm = Perms[number]; //the inside type of the array
// type Names = string[];
// type name = Names[number];
//# sourceMappingURL=indexed-access-types.js.map