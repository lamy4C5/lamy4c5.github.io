/// <reference types="astro/client" />

// Tell TypeScript that .astro files are valid modules
declare module "*.astro" {
    import { AstroComponentFactory } from "astro/dist/runtime/server";
    const Component: AstroComponentFactory;
    export default Component;
  }
  
declare namespace JSX {
  interface IntrinsicElements {
    // Allow any props on any HTML element
    [elemName: string]: any;
  }

  interface HTMLAttributes<T> {
    class?: string;
    className?: string;
    "is:inline"?: boolean;
    style?: string | Record<string, string | number>;
  }
  
  interface SVGAttributes<T> {
    class?: string;
    className?: string;
    fill?: string;
    stroke?: string;
    "stroke-width"?: string;
    "stroke-linecap"?: string;
    "stroke-linejoin"?: string;
    xmlns?: string;
    viewBox?: string;
    "aria-hidden"?: string;
  }
  
  interface AnchorHTMLAttributes<T> extends HTMLAttributes<T> {
    rel?: string;
    target?: string;
    href?: string;
  }
  
  interface ImgHTMLAttributes<T> extends HTMLAttributes<T> {
    src?: string;
    alt?: string;
  }
  
  interface MetaHTMLAttributes<T> extends HTMLAttributes<T> {
    charset?: string;
    charSet?: string;
    content?: string;
    httpEquiv?: string;
    name?: string;
  }
  
  interface ScriptHTMLAttributes<T> extends HTMLAttributes<T> {
    "is:inline"?: boolean;
  }
  
  interface BodyHTMLAttributes<T> extends HTMLAttributes<T> {
    class?: string;
  }
}

// Declare missing variables in your components
interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
} 