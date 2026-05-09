export {};

declare global {
  interface Window {
    chrome?: typeof chrome;
  }

  const chrome: {
    runtime: {
      sendMessage: (
        extensionId: string,
        message: unknown,
        callback?: (response: any) => void
      ) => void;
    };
  };
}