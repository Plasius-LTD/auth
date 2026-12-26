import {derivePrincipalBindings,matchesPrincipalRequestBinding,type PrincipalBindingOptions,type PrincipalBindings} from '@plasius/auth/request-binding';
import common = require('@plasius/auth/request-binding');
import type {AuthContextType} from '@plasius/auth';
const legacy:AuthContextType={userId:null,setUserId:()=>{},validateSession:async()=>{}};
const options:PrincipalBindingOptions={timeoutMs:1000,signal:new AbortController().signal};
const principal={actor:{accountId:'account_one',accountType:'user'},subject:{accountId:'account_one',accountType:'user'},principalType:'self',authenticatedAt:'2025-12-31T23:00:00.000Z'};
const esm:PrincipalBindings=await derivePrincipalBindings(principal,'workshop-save',options),cjs:PrincipalBindings=await common.derivePrincipalBindings(principal,'workshop-save',options);
const valid:boolean=matchesPrincipalRequestBinding(esm.session,cjs.session);void valid;void legacy;
