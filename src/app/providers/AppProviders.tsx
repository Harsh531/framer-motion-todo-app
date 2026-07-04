import type { PropsWithChildren } from "react";
import { Toaster } from "sonner"

export default function AppProviders({ children }: PropsWithChildren) {
    return (
        <>
            {children}
            <Toaster
                richColors
                position="top-right"
            />
        </>
    );
}