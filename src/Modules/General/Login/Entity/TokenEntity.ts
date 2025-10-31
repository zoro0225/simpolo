export type TokenEntity = {
    grant_type:string,
    username:string,
    password:string,
    scope:string,
   refresh_token?:string
}