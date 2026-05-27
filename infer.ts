//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//--------------------------------- 131. Making Sense of the infer Keyword

// function add(a: number, b: number) {
//   return a + b;
// }

// type AddFn = typeof add;
// // type ReturnValueType<T> = T extends (...args: any[]) => infer RV ? RV : T;
// type ReturnValueType<T> = T extends (...args: any[]) => infer RV ? RV : never;

// type AddFnReturnValueType = ReturnValueType<AddFn>;

//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//--------------------------------- TypeScript's Got You Covered Built in Utility Types

function add(a: number, b: number) {
  return a + b;
}

type AddFn = typeof add;
// type ReturnValueType<T> = T extends (...args: any[]) => infer RV ? RV : T;
type ReturnValueType<T> = T extends (...args: any[]) => infer RV ? RV : never;

// type AddFnReturnValueType = ReturnValueType<AddFn>;
type AddFnReturnValueType = ReturnType<AddFn>; //utility type build by typescript
