import { createContext, useContext } from 'react';

const LayoutContext = createContext({});

export const LayoutProvider = LayoutContext.Provider;

export function useLayoutFields() {
    return useContext(LayoutContext);
}
