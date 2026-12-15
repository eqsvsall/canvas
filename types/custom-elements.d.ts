import type { DetailedHTMLProps, HTMLAttributes } from 'react';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'sakuga-button': DetailedHTMLProps<
        HTMLAttributes<HTMLElement> & { variant?: string; type?: string },
        HTMLElement
      >;
      'sakuga-toast': DetailedHTMLProps<
        HTMLAttributes<HTMLElement> & { duration?: string },
        HTMLElement
      >;
      'sakuga-progress': DetailedHTMLProps<
        HTMLAttributes<HTMLElement> & { label?: string },
        HTMLElement
      >;
    }
  }
}
