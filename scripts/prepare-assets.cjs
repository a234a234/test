const fs=require('node:fs'),path=require('node:path');
const assets=require('../lib/asset-data.json');
const destination=path.join(__dirname,'../public/assets');
fs.mkdirSync(destination,{recursive:true});
for(const [id,data] of Object.entries(assets)){if(!/^[a-z-]+$/.test(id))throw Error('Invalid asset ID');fs.writeFileSync(path.join(destination,id+'.jpg'),Buffer.from(data,'base64'))}
console.log('Prepared '+Object.keys(assets).length+' product photos');
