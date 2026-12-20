// From the repository root: npx ts-node src/seeds/seedProducts.ts [--dry-run|--apply|--verify]
import fs from 'fs';
import assert from 'assert/strict';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { v5 } from 'uuid';
import { createServer } from 'http';
import express from 'express';
import { AddressInfo } from 'net';
import Product from '../schema/Product.model';
import { ProductInput } from '../libs/types/product';
import { ProductStatus } from '../libs/enums/product.enums';
import { illustrate } from './illustrations';

const mode = process.argv[2] ?? '--dry-run';
let stage = 'catalog validation';
const fields = ['productBrand','productName','productColor','productStorage'];
async function run() {
    assert(['--dry-run','--apply','--verify'].includes(mode));
    const rows: any[] = JSON.parse(fs.readFileSync('src/seeds/product-sources.json','utf8'));
    const keys = new Set<string>();
    const catalog = rows.map(({brand,name,color,collection,gb,usd,stock,description,source}) => {
        const key = { productBrand:brand, productName:name, productColor:color, productStorage:gb ?? null };
        const id = JSON.stringify(key);
        assert(!keys.has(id) && source.startsWith('https://'));
        keys.add(id);
        const file = 'uploads/products/'+v5('caravan/products/'+id,v5.URL)+'.svg';
        const svg = illustrate(name,color);
        const input: ProductInput = {
            ...key, productStorage:gb, productCollection:collection, productPrice:usd,
            productLeftCount:stock, productDesc:description, productStatus:ProductStatus.PROCESS,
            productImages:[file], productViews:0
        };
        const error = new Product(input).validateSync();
        if(error) throw error;
        if(fs.existsSync(file)) assert.equal(fs.readFileSync(file,'utf8'),svg);
        return {key,file,svg,input};
    });
    assert.equal(keys.size,30);
    stage = 'connection';
    const uri = dotenv.parse(fs.readFileSync('.env')).MONGO_URL;
    assert.equal(new URL(uri).pathname,'/Caravan');
    await mongoose.connect(uri,{autoIndex:false,autoCreate:false,serverSelectionTimeoutMS:8000});
    assert.equal(mongoose.connection.db.databaseName,'Caravan');
    stage = 'unique index check';
    const indexes = await Product.collection.indexes();
    assert(indexes.some(i=>i.unique && !i.partialFilterExpression && JSON.stringify(i.key)===JSON.stringify(Object.fromEntries(fields.map(f=>[f,1])))));
    const before = await Product.countDocuments();
    const missing = [];
    for(const item of catalog) {
        if(await Product.exists(item.key)) console.log('Existing',item.key.productName);
        else missing.push(item);
    }
    console.log('Caravan', {before,missing:missing.length});
    if(mode==='--dry-run') return;
    if(mode==='--apply') {
        stage = 'image preparation';
        fs.mkdirSync('uploads/products',{recursive:true});
        for(const {file,svg} of catalog) {
            if(!fs.existsSync(file)) fs.writeFileSync(file,svg,{flag:'wx'});
        }
        stage = 'insert';
        for(const {input} of missing) {
            const doc = await Product.create(input);
            console.log('Inserted',doc.id,input.productName);
        }
    }
    stage = 'verification';
    const app = express();
    app.use('/uploads',express.static('./uploads'));
    const server = createServer(app);
    await new Promise<void>((resolve,reject)=>server.once('error',reject).listen(0,'127.0.0.1',resolve));
    const counts:Record<string,number> = {};
    try {
        for(const {key,file,svg,input} of catalog) {
            const doc = await Product.findOne(key).lean();
            if(!doc || doc.productImages[0]!==file) {
                console.log('Skipped or missing',key.productName);
                continue;
            }
            stage = 'verification of '+key.productName;
            for(const [field,value] of Object.entries(input)) {
                if(field!=='productViews') assert.deepEqual((doc as any)[field],value);
            }
            assert.equal(fs.readFileSync(file,'utf8'),svg);
            const response = await fetch('http://127.0.0.1:'+(server.address() as AddressInfo).port+'/'+file);
            assert(response.ok && response.headers.get('content-type')?.startsWith('image/svg+xml'));
            assert.equal(await response.text(),svg);
            counts[input.productCollection]=(counts[input.productCollection]||0)+1;
        }
        console.log('Verified PROCESS and HTTP images',counts,'Total database products',await Product.countDocuments());
        assert.equal(Object.values(counts).reduce((a,b)=>a+b,0),30);
    } finally {server.close();}
}
run().catch(e=>{
    console.error('Seed failed during',stage,e.name,e.code);
    process.exitCode=1;
}).finally(()=>mongoose.disconnect());
