declare module "*.css" {
  const content: Record<string, string>;
  export default content;
}

interface ImportMetaEnv {}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
