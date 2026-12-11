f=require('fs'),[a]=f.globSync('/i*/*')
f.writeFileSync(a.replace(/in/g,'out'),(''+f.readFileSync(a)).replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
