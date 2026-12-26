import {parseActorSubjectPrincipal} from '../components/principals.js';
/** A public request precondition, never a credential or owner selector. */
export const PRINCIPAL_BINDING_HEADER='X-Plasius-Principal-Binding';
export interface PrincipalBindings {readonly account:string;readonly session:string}
export interface PrincipalBindingOptions {readonly timeoutMs:number;readonly nowMs?:number;readonly signal?:AbortSignal}
export class PrincipalBindingInputError extends TypeError {readonly code='INVALID_PRINCIPAL_BINDING_INPUT';constructor(){super('Invalid principal binding input.');this.name='PrincipalBindingInputError';}}
export class PrincipalBindingUnavailableError extends Error {readonly code='PRINCIPAL_BINDING_UNAVAILABLE';constructor(){super('Principal binding unavailable.');this.name='PrincipalBindingUnavailableError';}}
const invalid=():never=>{throw new PrincipalBindingInputError();};
const validBinding=(value:unknown):value is string=>typeof value==='string'&&/^ps1_[a-f0-9]{64}$/u.test(value);
/** Compare only public canonical session bindings; authentication remains host-owned. */
export function matchesPrincipalRequestBinding(value:unknown,expected:unknown):boolean {return validBinding(value)&&validBinding(expected)&&value===expected;}
/** Stable account recovery scope and login-specific request fence over native SHA-256. */
export async function derivePrincipalBindings(raw:unknown,purpose:string,options:PrincipalBindingOptions):Promise<PrincipalBindings> {
  let timeoutMs:number,signal:AbortSignal|undefined,account:Uint8Array<ArrayBuffer>,session:Uint8Array<ArrayBuffer>;
  try{
    if(typeof purpose!=='string'||!/^[a-z][a-z0-9.-]{0,63}$/u.test(purpose)||options===null||typeof options!=='object')return invalid();
    const prototype=Object.getPrototypeOf(options),descriptors=Object.getOwnPropertyDescriptors(options);
    if(prototype!==Object.prototype&&prototype!==null||Reflect.ownKeys(descriptors).some(key=>typeof key!=='string'||!['timeoutMs','nowMs','signal'].includes(key)||!('value'in descriptors[key]!)))return invalid();
    timeoutMs=options.timeoutMs;signal=options.signal;
    if(!Number.isSafeInteger(timeoutMs)||timeoutMs<1||timeoutMs>5000||signal!==undefined&&(!(signal instanceof AbortSignal)))return invalid();
    const nowMs=options.nowMs;if(nowMs!==undefined&&(!Number.isSafeInteger(nowMs)||nowMs<0||nowMs>8640000000000000))return invalid();
    const principal=parseActorSubjectPrincipal(raw,nowMs??Date.now());if(!principal)return invalid();
    const fields=[purpose,principal.principalType,principal.actor.accountType,principal.actor.accountId,principal.subject.accountType,principal.subject.accountId,principal.relationshipId??null,principal.authorizationVersion??null];
    const encoder=new TextEncoder();account=encoder.encode(JSON.stringify(['plasius-principal-binding-v1','account',...fields]));session=encoder.encode(JSON.stringify(['plasius-principal-binding-v1','session',...fields,new Date(principal.authenticatedAt).toISOString()]));
    if(account.byteLength>8192||session.byteLength>8192)return invalid();
  }catch{return invalid();}
  return await new Promise<PrincipalBindings>((resolve,reject)=>{
    let finished=false;const deadline=performance.now()+timeoutMs;
    const finish=(value?:PrincipalBindings)=>{if(finished)return;finished=true;clearTimeout(timer);signal?.removeEventListener('abort',abort);if(value&&!signal?.aborted&&performance.now()<deadline)resolve(value);else reject(new PrincipalBindingUnavailableError());};
    const abort=()=>finish(),timer=setTimeout(abort,timeoutMs);
    signal?.addEventListener('abort',abort,{once:true});if(signal?.aborted){abort();return;}
    Promise.resolve().then(async()=>{
      if(finished)return;if(performance.now()>=deadline){abort();return;}
      const native=globalThis.crypto?.subtle;if(!native)throw new PrincipalBindingUnavailableError();
      const results=await Promise.all([native.digest('SHA-256',account),native.digest('SHA-256',session)]);
      const hex=(bytes:ArrayBuffer)=>{if(!(bytes instanceof ArrayBuffer)||bytes.byteLength!==32)throw new PrincipalBindingUnavailableError();return Array.from(new Uint8Array(bytes),byte=>byte.toString(16).padStart(2,'0')).join('');};
      return Object.freeze({account:'pa1_'+hex(results[0]),session:'ps1_'+hex(results[1])});
    }).then(value=>finish(value),()=>finish());
  });
}
