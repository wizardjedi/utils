import { useEffect, useState } from "react";

export interface ExampleGroup {
    command: string;
    items: { name: string; description: string; hex: string }[];
}

/** The examples are about 60 KB, so they are loaded when the page needs them. */
export function useExamples(): ExampleGroup[] {
    const [examples, setExamples] = useState<ExampleGroup[]>([]);

    useEffect(() => {
        void import("../examples.json").then((module) => setExamples(module.default));
    }, []);

    return examples;
}
