import {chromium} from 'playwright-core';
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url),entry=readFileSync(join(dirname(require.resolve('@plasius/auth/request-binding')),'request-binding.js'));
const requests=[],server=createServer((request,response)=>{requests.push(request.url);response.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'self'; connect-src 'none'; base-uri 'none'; frame-ancestors 'none'");if(request.method!=='GET'){response.writeHead(405).end();return;}if(request.url==='/'){response.setHeader('Content-Type','text/html');response.end('<!doctype html><title>Native binding qualification</title><script type="module" src="/fixture.mjs"></script>');}else if(request.url==='/fixture.mjs'){response.setHeader('Content-Type','text/javascript');response.end("import * as api from '/request-binding.js';globalThis.bindingApi=api;");}else if(request.url==='/request-binding.js'){response.setHeader('Content-Type','text/javascript');response.end(entry);}else response.writeHead(404).end();});
server.maxConnections=4;server.requestTimeout=5000;server.headersTimeout=5000;
let browser;
try{
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 browser=await chromium.launch({executablePath:process.env.CHROMIUM??(process.platform==='darwin'?'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome':'/usr/bin/chromium'),headless:true});
 const page=await browser.newPage();await page.goto('http://127.0.0.1:'+server.address().port);await page.waitForFunction(()=>Boolean(globalThis.bindingApi),{},{timeout:10000});
 const result=await page.evaluate(async()=>{const principal={actor:{accountId:'account_one',accountType:'user'},subject:{accountId:'account_one',accountType:'user'},principalType:'self',authenticatedAt:'2025-12-31T23:00:00.000Z'};const binding=await globalThis.bindingApi.derivePrincipalBindings(principal,'workshop-save',{timeoutMs:1000,nowMs:Date.parse('2026-01-01T00:00:00Z')});return {secure:globalThis.isSecureContext,binding,match:globalThis.bindingApi.matchesPrincipalRequestBinding(binding.session,binding.session)};});
 const fields=['workshop-save','self','user','account_one','user','account_one',null,null],hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');assert.equal(result.secure,true);assert.equal(result.match,true);assert.deepEqual(result.binding,{account:'pa1_'+hash(['plasius-principal-binding-v1','account',...fields]),session:'ps1_'+hash(['plasius-principal-binding-v1','session',...fields,'2025-12-31T23:00:00.000Z'])});assert(requests.every(path=>['/','/fixture.mjs','/request-binding.js','/favicon.ico'].includes(path)));
 console.log(JSON.stringify({browser:'Chromium',secureContext:true,nativeSha256Parity:'passed',entryBytes:entry.length,externalModuleRequests:0,fixtureOnly:true}));
}finally{await browser?.close();server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
