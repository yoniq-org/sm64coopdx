declare module '*.mjs'{
  const create:(opts?:Record<string,unknown>)=>Promise<import('./game').Core>
  export default create
}
