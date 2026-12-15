import 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'sakuga-button': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & { variant?: string; type?: string },
        HTMLElement
      >;
      'sakuga-toast': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & { duration?: string },
        HTMLElement
      >;
      'sakuga-progress': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & { label?: string },
        HTMLElement
      >;
    }
  }
}
