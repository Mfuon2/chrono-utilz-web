import {ref} from 'vue';
import release from '../generated/release.json';
import bundleSizes from '../generated/bundle-sizes.json';

export const packageName='@mfuon2/chrono-utilz';
export const npmUrl=`https://www.npmjs.com/package/${packageName}`;
// The version the documentation and playground were built from.
export const docsVersion=release.version;
// The version currently tagged "latest" on npm, read live from the registry.
export const latestVersion=ref(null);

let request;
export function loadLatestVersion(){
  request ||= fetch(`https://registry.npmjs.org/${packageName}/latest`,{headers:{accept:'application/json'}})
    .then(response=>response.ok?response.json():null)
    .then(manifest=>{if(typeof manifest?.version==='string'&&/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(manifest.version))latestVersion.value=manifest.version;})
    .catch(()=>{});
  return request;
}

// Bundle size of the whole library, minified and gzipped, as bundlephobia reports it (1 kB = 1,024 bytes).
// Fetched by the visitor's browser, so it is not subject to the shared rate limit badge services hit.
// Until it loads, or if bundlephobia is unavailable, the size measured in CI for the documented version is shown.
const kilobytes=bytes=>`${(bytes/1024).toFixed(1)} kB`;
export const bundlephobiaUrl=`https://bundlephobia.com/package/${packageName}`;
export const bundleSize=ref({source:'ci',version:docsVersion,text:kilobytes(bundleSizes.metrics.complete.gzip)});
let sizeRequest;
export function loadBundleSize(){
  sizeRequest ||= fetch(`https://bundlephobia.com/api/size?package=${packageName}`,{headers:{accept:'application/json'}})
    .then(response=>response.ok?response.json():null)
    .then(result=>{if(Number.isInteger(result?.gzip)&&result.gzip>0&&typeof result.version==='string')bundleSize.value={source:'bundlephobia',version:result.version,text:kilobytes(result.gzip)};})
    .catch(()=>{});
  return sizeRequest;
}

const repo='https://github.com/Mfuon2/chrono-utilz';
export const trustBadges=[
  {label:'npm version',src:`https://img.shields.io/npm/v/${packageName}`,href:npmUrl},
  {label:'License',src:`https://img.shields.io/npm/l/${packageName}`,href:`${repo}/blob/main/LICENSE.md`},
  {label:'OpenSSF Scorecard',src:'https://api.scorecard.dev/projects/github.com/Mfuon2/chrono-utilz/badge',href:'https://scorecard.dev/viewer/?uri=github.com/Mfuon2/chrono-utilz'},
  {label:'Socket supply-chain score',src:`https://badge.socket.dev/npm/package/${packageName}`,href:`https://socket.dev/npm/package/${packageName}`},
];
