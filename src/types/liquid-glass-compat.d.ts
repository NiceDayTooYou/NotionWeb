import 'react';

declare module 'react' {
  interface StyleHTMLAttributes<T> extends HTMLAttributes<T> {
    href?: string;
    precedence?: string;
  }
}

declare global {
  interface Navigator {
    userActivation?: {
      hasBeenActive: boolean;
      isActive: boolean;
    };
  }

  interface CSSStyleDeclaration {
    boxDecorationBreak: string;
  }
}

export {};
