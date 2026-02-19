//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//--------------------------------- 129. Introducing Conditional Types

//---0
// type StringArray = string[];
// type ElementType = StringArray[number];

//---1
// type StringArray = string[];
// type ElementType<T extends any[]> = T[number];

// type example1 = ElementType<StringArray>;

// let text = 'hello';
// // type example2 = ElementType<typeof text>; //Type 'string' does not satisfy the constraint 'any[]'.

//---2

// // type GetElementType<T> = T extends any[] ? T[number] : T;
// // type GetElementType<T> = T extends any[] ? T : never;
// type GetElementType<T> = T extends any[] ? T[number] : never;

// type StringArray = string[];
// type example1 = GetElementType<StringArray>;

// let text1 = 0;
// type example2 = GetElementType<typeof text1>;

// let text2 = 'some text';
// type example3 = GetElementType<typeof text2>;

//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//--------------------------------- 130. Conditional Types Another Example

//---1
// type FullNamePerson = { firstName: string; lastName: string };

// function getFullName<T extends object>(person: T): T extends FullNamePerson ? string : never {
//   if ('firstName' in person && 'lastName' in person && person.firstName && person.lastName) {
//     return `${person.firstName} ${person.lastName}` as T extends FullNamePerson ? string : never;
//   }
//   throw new Error('No first name and/or last name found.');
// }

//---2
type FullNamePerson = { firstName: string; lastName: string };
type FullNameOrNothing<T> = T extends FullNamePerson ? string : never;

function getFullName<T extends object>(person: T): T extends FullNamePerson ? string : never {
  if ('firstName' in person && 'lastName' in person && person.firstName && person.lastName) {
    return `${person.firstName} ${person.lastName}` as FullNameOrNothing<T>;
  }
  throw new Error('No first name and/or last name found.');
}

const name1 = getFullName({});
const name2 = getFullName({ firstName: 'John' });
const name3 = getFullName({ firstName: 'John', lastName: 'Locke' });
