declare global {
  namespace JSX {
    interface IntrinsicElements {
      div: any;
      h1: any;
      span: any;
      p: any;
      button: any;
      input: any;
      // Add more if needed
      [elemName: string]: any;
    }
  }
}

export {};
