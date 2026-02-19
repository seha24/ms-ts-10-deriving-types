//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//--------------------------------- 124. Understanding Indexed Access Types

//---1
// const appUser = {
//   name: 'John',
//   age: 50,
//   permissions: [{ id: 'p1', title: 'admin', description: 'Access admin granted' }],
// };

// type AppUser = typeof appUser;

//---2
type AppUser = {
  name: string;
  age: number;
  permissions: {
    id: string;
    title: string;
    description: string;
  }[]; //an array of objects
};

type Perms = AppUser['permissions'];
