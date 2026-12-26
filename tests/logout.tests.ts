import {describe,it,expect,vi,afterEach} from 'vitest';
const mocks=vi.hoisted(()=>({fetch:vi.fn()}));
vi.mock('../src/lib/authorizedFetch.js',()=>({useAuthorizedFetch:()=>mocks.fetch}));
import {useLogout} from '../src/lib/logout.js';
afterEach(()=>{vi.unstubAllGlobals();vi.restoreAllMocks();mocks.fetch.mockReset();});
describe('privacy-safe logout',()=>{
 it.each(['success','rejected-response','transport-error'])('preserves navigation and never logs raw values on %s',async outcome=>{const location={href:'/before'};vi.stubGlobal('window',{location});const log=vi.spyOn(console,'error').mockImplementation(()=>{}),body=vi.fn(async()=> 'synthetic private response');if(outcome==='transport-error')mocks.fetch.mockRejectedValueOnce(Error('synthetic private exception'));else mocks.fetch.mockResolvedValueOnce({ok:outcome==='success',text:body});await useLogout()();expect(location.href).toBe('/');expect(mocks.fetch).toHaveBeenCalledExactlyOnceWith('/oauth/logout',{method:'POST',credentials:'include'});expect(log).not.toHaveBeenCalled();expect(body).not.toHaveBeenCalled();});
});
