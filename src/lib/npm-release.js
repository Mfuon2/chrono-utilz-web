import {ref} from 'vue';
import release from '../generated/release.json';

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

const repo='https://github.com/Mfuon2/chrono-utilz';
export const trustBadges=[
  {label:'npm version',src:`https://img.shields.io/npm/v/${packageName}`,href:npmUrl},
  {label:'Bundle size of all functions, minified and gzipped, measured in CI',src:'https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FMfuon2%2Fchrono-utilz%2Fmain%2Fdocs%2Fbundle-sizes.json&query=%24.metrics.complete.gzip&label=bundle%20size&suffix=%20B%20gzip',href:`${repo}/blob/main/docs/bundle-sizes.json`},
  {label:'License',src:`https://img.shields.io/npm/l/${packageName}`,href:`${repo}/blob/main/LICENSE.md`},
  {label:'OpenSSF Scorecard',src:'https://api.scorecard.dev/projects/github.com/Mfuon2/chrono-utilz/badge',href:'https://scorecard.dev/viewer/?uri=github.com/Mfuon2/chrono-utilz'},
  {label:'Socket supply-chain score',src:`https://badge.socket.dev/npm/package/${packageName}`,href:`https://socket.dev/npm/package/${packageName}`},
];
