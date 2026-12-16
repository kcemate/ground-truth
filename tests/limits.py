import json,urllib.request,urllib.error
B='https://ground-truth-coach.pages.dev/api/coach'
def post(p):
    req=urllib.request.Request(B,data=json.dumps(p).encode(),headers={'content-type':'application/json','user-agent':'ground-truth-test/1.0'})
    try:
        with urllib.request.urlopen(req,timeout=90) as r: return r.status, r.read()[:200]
    except urllib.error.HTTPError as e: return e.code, e.read()[:200]
print('long msg', post({'messages':[{'role':'user','content':'x'*1300}]}))
print('bad role', post({'messages':[{'role':'system','content':'hi'}]}))
print('too many', post({'messages':[{'role':'user','content':'p'}]+[{'role':'assistant','content':'q'},{'role':'user','content':'a'}]*17}))
