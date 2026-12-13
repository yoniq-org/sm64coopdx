export const host=process.env.HOST||'0.0.0.0'
export const port=Number(process.env.PORT||3006)
export const localURL='http://'+(host==='0.0.0.0'?'127.0.0.1':host)+':'+port+'/'
