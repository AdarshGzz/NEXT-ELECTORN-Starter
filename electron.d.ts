export {};

declare global {
  interface Window {
    electron: {
      sendQuery: (prompt: string) => Promise<any>;
      onUpdateChat: (callback: (data: any) => void) => void;
      copyToClipboard: (text: string) => Promise<void>;
      hideSearch: () => void;
    };
  }
}
