"use strict";
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//--------------------------------- 126. Introducing Mapped Types
Object.defineProperty(exports, "__esModule", { value: true });
let mathOperations = {
    add(a, b) {
        return a + b;
    },
    subtract(a, b) {
        return a - b;
    },
};
let mathResults = {
    add: mathOperations.add(1, 2),
    subtract: mathOperations.subtract(1, 2),
};
//# sourceMappingURL=mapped-types.js.map