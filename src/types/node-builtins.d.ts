/**
 * 极简 Node 内置模块类型声明（仅用于构建期静态数据加载，零新增 npm 依赖）
 */
declare namespace NodeJS {
  interface ProcessEnv {
    [key: string]: string | undefined;
  }
}

declare const process: {
  env: NodeJS.ProcessEnv;
};

declare module 'node:fs' {
  export function statSync(path: string, options: { throwIfNoEntry: false }): { isFile(): boolean } | undefined;
}

declare module 'node:fs/promises' {
  export interface Dirent {
    name: string;
    isDirectory(): boolean;
    isFile(): boolean;
  }
  export function readdir(path: string): Promise<string[]>;
  export function readdir(
    path: string,
    options: { withFileTypes: true },
  ): Promise<Dirent[]>;
  export function readFile(path: string, encoding: 'utf-8'): Promise<string>;
  export function stat(path: string): Promise<{ isDirectory(): boolean; isFile(): boolean }>;
}

declare module 'node:path' {
  const path: {
    join(...paths: string[]): string;
    resolve(...paths: string[]): string;
    relative(from: string, to: string): string;
    extname(p: string): string;
  };
  export default path;
}

declare module 'node:url' {
  export function fileURLToPath(url: string | URL): string;
}
