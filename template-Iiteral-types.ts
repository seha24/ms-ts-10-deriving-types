//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
//--------------------------------- 128. Exploring Template Literal Types

//---0
// const userName = 'john';

// // const greeting = 'Hello there, ' + userName;
// const greeting = `Hello there, ${userName}`;

//---1
// type ReadPermissions = 'no-read' | 'read';
// type WritePermissions = 'no-write' | 'write';
// type FilePermissions = 'no-read-write' | 'read-no-write' | 'no-read-no-write' | 'read—write';

//---2
// const userName = 'john';

// // const greeting = 'Hello there, ' + userName;
// const greeting = `Hello there, ${userName}`;

// type ReadPermissions = 'no-read' | 'read';
// type WritePermissions = 'no-write' | 'write';
// type FilePermissions = `${ReadPermissions}-${WritePermissions}`;

//---3

type ReadPermissions = 'no-read' | 'read';
type WritePermissions = 'no-write' | 'write';
type FilePermissions = `${ReadPermissions}-${WritePermissions}`;

type DataFile = {
  data: string;
  permissions: FilePermissions;
};

type DataFileEventsNames = `${keyof DataFile}Changed`;

type DataFileEvents = {
  [key in DataFileEventsNames]: () => void;
};
