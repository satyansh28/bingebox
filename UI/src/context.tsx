import { createContext } from 'react';

const userContext= createContext<userDataType>({"loggedIn":false});

export interface userDataType {
    email?:string,
    token?:string,
    loggedIn:boolean
}

export default userContext;