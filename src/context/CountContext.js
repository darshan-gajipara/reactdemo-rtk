import React, { createContext, useState } from "react";

const CountContext = createContext();

// use for single feature

function CountProvider({ children }) {
    const [count , setCount] = useState(0);

    return (
        <CountContext.Provider value={{count , setCount}}>
            {children}
        </CountContext.Provider>
    )
}

export {CountProvider,CountContext}

