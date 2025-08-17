const fs=require('fs');
//SYNCHRONOUS
//const textin=fs.readFileSync('.//starter//txt//input.txt','utf-8');
//console.log(textin);
//console.log("file reading");
//const textout=`the new text added is : ${textin} and was added on ${Date.now()}`;
//fs.writeFileSync("./starter/txt/output.txt",textout);
//console.log("file written");

//ASYNCHRONOUS
/*fs.readFile('./starter/txt/start.txt','utf-8',(err,data)=>{
    fs.readFile(`./starter/txt/${data}.txt`,'utf-8',(err,data1)=>{
        if(err) return console.log("ERROR !");
        console.log(data1);
    });
});
console.log("reading file please wait");*/
const http=require('http');
const url=require('url');
const replacetemplate=(temp,product)=>{
    let output=temp.replace(/{%productname%}/g,product.productName);
     output=output.replace(/{%image%}/g,product.image);
     output=output.replace(/{%price%}/g,product.price);
     output=output.replace(/{%place%}/g,product.from);
     output=output.replace(/{%quantity%}/g,product.quantity);
     output=output.replace(/{%nutrients%}/g,product.nutrients);
     output=output.replace(/{%description%}/g,product.description);
     output=output.replace(/{%id%}/g,product.id);
     if(!product.organic){
        output=output.replace(/{%not_organic%}/g,'not-organic');
        
     }else {
        output = output.replace(/{%not_organic%}/g, '');
    }

    return output;
}
const tempoverview=fs.readFileSync('./starter/templates/overview.html','utf-8');
const tempcard=fs.readFileSync('./starter/templates/template_cards.html','utf-8');
const tempproduct=fs.readFileSync('./starter/templates/templateproduct.html','utf-8');
const data=fs.readFileSync('./starter/dev-data/data.json','utf-8');
const dataobj=JSON.parse(data);
const server=http.createServer((req,res)=>{

    const {query,pathname}=url.parse(req.url,true);
    if(pathname=='/' || pathname=='/overview'){
         res.writeHead(200,{
            'Content-Type':'text/html'
        });
        const cardshtml=dataobj.map(el => replacetemplate(tempcard,el)).join('');
//console.log(cardshtml);
       const output =tempoverview.replace('{%product-cards%}',cardshtml);
        
       res.end(output);
    }
    else if(pathname=='/products'){
    const product = dataobj[query.id];
    if(!product){
        res.writeHead(404, { 'Content-Type': 'text/html' });
        return res.end('<h1>Productp not found</h1>');
    }
    res.writeHead(200, { 'Content-Type': 'text/html' });
    const output = replacetemplate(tempproduct, product);
    res.end(output);
}
    else{
        res.writeHead(404,{
            'Content-Type':'text/html'

        });
        res.end('<h1>page not found</h1>');
    }
});
server.listen(8000,`127.0.0.1`,()=>{
    console.log("running th server");
});
