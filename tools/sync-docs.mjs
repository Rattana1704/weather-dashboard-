import {mkdir,copyFile} from 'node:fs/promises';
const target=new URL('../dist/docs/',import.meta.url);
await mkdir(target,{recursive:true});
for(const name of ['PROJECT_REPORT.md','VIDEO_SCRIPT.md','GITHUB_GUIDE.md','VERIFICATION.md'])await copyFile(new URL('../docs/'+name,import.meta.url),new URL(name,target));
console.log('Public documentation downloads synchronized.');
