import {it,expect} from 'vitest';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,writeFileSync,copyFileSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,isAbsolute,basename} from 'node:path';
it('qualifies actual packed auth bindings and transport in independent ESM/CJS consumers',()=>{
 const npm=process.env.npm_execpath;if(!npm||!isAbsolute(npm)||basename(npm)!=='npm-cli.js')throw Error('Run packed qualification through npm.');
 const directory=mkdtempSync(join(tmpdir(),'auth-binding-consumer-'));let stage='pack';
 const env=Object.fromEntries(Object.entries(process.env).filter(([key])=>!key.toLowerCase().startsWith('npm_')&&key.toLowerCase()!=='node_auth_token'));
 for(const name of ['user.npmrc','global.npmrc'])writeFileSync(join(directory,name),'');
 Object.assign(env,{NPM_CONFIG_USERCONFIG:join(directory,'user.npmrc'),NPM_CONFIG_GLOBALCONFIG:join(directory,'global.npmrc'),NPM_CONFIG_REGISTRY:'https://registry.npmjs.org'});
 const options={encoding:'utf8' as const,timeout:60000,maxBuffer:1024*1024,env};
 try{
  const archive=JSON.parse(execFileSync(process.execPath,[npm,'pack','--ignore-scripts','--json','--pack-destination',directory],{...options,cwd:process.cwd()})) as {filename:string}[];
  const filename=archive[0]?.filename;if(!filename||!/^[a-z0-9][a-z0-9._-]*\.tgz$/u.test(filename))throw Error('Invalid archive metadata');copyFileSync(join(directory,filename),join(directory,'adapter.tgz'));
  for(const file of ['consumer.test.mjs','consumer.mts'])copyFileSync(join(process.cwd(),'fixtures/request-binding',file),join(directory,file));
  writeFileSync(join(directory,'package.json'),readFileSync(join(process.cwd(),'fixtures/request-binding/package.template.json')));
  for(const [name,args]of [['install',[npm,'install','--ignore-scripts','--no-audit','--no-fund']],['audit',[npm,'audit','--audit-level=low']],['runtime',['--test','consumer.test.mjs']],['types',[join(process.cwd(),'node_modules/typescript/bin/tsc'),'--noEmit','--strict','--module','nodenext','--target','es2022','consumer.mts']]] as const){
   stage=name;execFileSync(process.execPath,args,{...options,cwd:directory});
   if(name==='install'){
    stage='installed-bytes';
    for(const entry of ['index','request-binding'])for(const extension of ['js','cjs','d.ts','d.cts']){
     const file=entry+'.'+extension;
     expect(readFileSync(join(directory,'node_modules/@plasius/auth/dist',file))).toEqual(readFileSync(join(process.cwd(),'dist',file)));
    }
   }
  }
  expect(stage).toBe('types');
 }catch{throw Error('Packed auth consumer failed at '+stage+'.');}finally{rmSync(directory,{recursive:true,force:true});}
},180000);
