import { mkdir, cp } from "node:fs/promises";
import { join } from "node:path";

const runtime = join("public","runtime");
const python = join(runtime,"pyodide");
await mkdir(python,{recursive:true});
for (const file of ["pyodide.js","pyodide.asm.js","pyodide.asm.wasm","python_stdlib.zip","pyodide-lock.json"]) {
  await cp(join("node_modules","pyodide",file),join(python,file));
}
await cp(join("node_modules","monaco-editor","min","vs"),join(runtime,"monaco"),{recursive:true});