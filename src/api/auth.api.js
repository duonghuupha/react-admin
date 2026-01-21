import {httpPost} from './http'

export function loginApi(payload){
    return httpPost("auth/login", payload);
}