interface ImportMetaEnv {
  readonly BEAM_TOKEN?: string;
  // more env variables...
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
