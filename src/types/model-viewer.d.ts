/// <reference types="react" />

// Augment React's JSX namespace for the Google Model Viewer custom element
declare namespace React.JSX {
  interface IntrinsicElements {
    "model-viewer": React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        src?: string;
        alt?: string;
        ar?: string;
        "ar-modes"?: string;
        "camera-controls"?: string;
        "auto-rotate"?: string;
        "shadow-intensity"?: string;
        "shadow-softness"?: string;
        exposure?: string;
        "tone-mapping"?: string;
        "environment-image"?: string;
        "minimum-render-scale"?: string;
        "ar-scale"?: string;
        poster?: string;
        loading?: string;
        reveal?: string;
        slot?: string;
        style?: React.CSSProperties;
        id?: string;
      },
      HTMLElement
    >;
  }
}
