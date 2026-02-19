"use strict";
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//--------------------------------- 129. Introducing Conditional Types
Object.defineProperty(exports, "__esModule", { value: true });
function getFullName(person) {
    if ('firstName' in person && 'lastName' in person && person.firstName && person.lastName) {
        return `${person.firstName} ${person.lastName}`;
    }
    throw new Error('No first name and/or last name found.');
}
const name1 = getFullName({});
const name2 = getFullName({ firstName: 'John' });
const name3 = getFullName({ firstName: 'John', lastName: 'Locke' });
//# sourceMappingURL=conditional.js.map