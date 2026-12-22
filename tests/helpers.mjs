import { build } from "esbuild";
import { mkdir, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";
let index = 0;
export async function bundle(file, extra = {}) {
 const mocks = {
  "server-only": "export {};", // Next resolves this boundary in its server compiler. Tests run directly in Node.
  "@/components/premium/MaintenanceReference": "export function MaintenanceReference(){return null}",
  "@/components/navigation/Breadcrumbs": "export function Breadcrumbs(){return null};export function ContextualNavigation(){return null}",
  "@/lib/prisma": "export const prisma = globalThis.__bmTest.prisma;",
  "next/headers": "export async function cookies(){ return {get(){return globalThis.__bmTest.token ? {value:globalThis.__bmTest.token}:undefined},set(){},delete(){}}; }",
  "next/cache": "export function revalidatePath(){}; export const unstable_cache=fn=>fn; export function updateTag(){}",
  "next/server": "export function after(callback){globalThis.__bmTest.after(callback)}",
  "next/navigation": "export function redirect(url){throw new Error('REDIRECT:'+url)}",
  "next/link": "import React from 'react'; export default function Link({children,...props}){return React.createElement('a',props,children)}",
  ...extra,
 };
 // Node loads the native CommonJS boundaries used by Lucide and pg.
 const result = await build({entryPoints:[file],bundle:true,write:false,loader:{".css":"empty"},platform:"node",format:"esm",jsx:"automatic",external:["react","react/*","react-dom","react-dom/*","lucide-react","pg"],plugins:[{name:"test-boundaries",setup(build){
  build.onResolve({filter:/.*/},args=>Object.hasOwn(mocks,args.path)?{path:args.path,namespace:"mock"}:undefined);
  build.onLoad({filter:/.*/,namespace:"mock"},args=>({contents:mocks[args.path],loader:"js"}));
 }}]});
 await mkdir(".test-cache",{recursive:true});
 const target = path.resolve(".test-cache/"+process.pid+"-"+index+++".mjs");
 await writeFile(target,result.outputFiles[0].text);
 return import(pathToFileURL(target).href);
}
export function form(values) { const data=new FormData(); for(const [key,value] of Object.entries(values))data.set(key,String(value));return data; }
