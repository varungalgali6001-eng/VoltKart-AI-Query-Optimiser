"""Local VoltKart server. Python standard library only; optional Ollama."""
import json, os, re, urllib.request
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from prompts import (POLICY, SHARED_INSTRUCTIONS, CLASSIFICATION_PROMPT, GENERATION_PROMPT, IMPROVEMENT_PROMPT, FOLLOWUP_PROMPT)
ROOT=Path(__file__).resolve().parent
MODEL=os.environ.get('VOLTKART_MODEL','qwen2.5:7b')
def ask(task, data, keys):
    body={'model':MODEL,'stream':False,'format':'json','options':{'temperature':0.2},'messages':[{'role':'system','content':POLICY+SHARED_INSTRUCTIONS+', '.join(keys)+'. '+task},{'role':'user','content':json.dumps(data,ensure_ascii=False)}]}
    for attempt in range(2):
        req=urllib.request.Request('http://127.0.0.1:11434/api/chat',data=json.dumps(body).encode(),headers={'Content-Type':'application/json'})
        with urllib.request.urlopen(req,timeout=120) as response: raw=json.load(response)
        try:
            result=json.loads(raw['message']['content'])
            if not isinstance(result,dict) or set(result)!=set(keys): raise ValueError('wrong keys')
            for k in keys:
                if k=='review':
                    if type(result[k]) is not bool: raise ValueError('review type')
                elif not isinstance(result[k],str) or not result[k].strip(): raise ValueError('empty field')
            if 'reply' in result and len(result['reply'].split())>120: raise ValueError('reply length')
            if 'draft' in result and len(result['draft'].split())>120: raise ValueError('draft length')
            if 'category' in result and (result['category'] not in ['Complaint','Product enquiry','Refund request','Delivery enquiry','Service request','Unclear request'] or result['urgency'] not in ['Low','Medium','High']): raise ValueError('invalid labels')
            return result
        except (ValueError,KeyError,TypeError):
            body['messages'].append({'role':'user','content':'Previous output invalid. Return exact required JSON fields and types; replies maximum 120 words.'})
    raise ValueError('Invalid model output')
def optimise(x):
    if not isinstance(x,dict) or not isinstance(x.get('query'),str) or not x['query'].strip() or len(x['query'])>4000: raise ValueError('Invalid query')
    a=ask(CLASSIFICATION_PROMPT,x,['category','urgency','sentiment','review'])
    if re.search(r'chargeback|disput|legal|privacy|overheat|smoke|fire|unsafe|fraud',x['query'],re.I): a.update(review=True,urgency='High')
    b=ask(GENERATION_PROMPT,{'input':x,'classification':a},['draft'])
    c=ask(IMPROVEMENT_PROMPT,{'input':x,'classification':a,'draft':b['draft']},['critique','reply'])
    return {**a,**b,**c,'mode':'Ollama / '+MODEL}
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs): super().__init__(*args,directory=str(ROOT),**kwargs)
    def do_POST(self):
        if self.path not in ('/api/optimise','/api/followup'): self.send_error(404);return
        try:
            n=int(self.headers.get('Content-Length',0))
            if not 0<n<30000: raise ValueError('Invalid request size')
            x=json.loads(self.rfile.read(n))
            if self.path=='/api/followup':
                result=ask(FOLLOWUP_PROMPT,x,['reply']);result['mode']='Ollama / '+MODEL
            else: result=optimise(x)
            status=200
        except Exception as e: result={'error':str(e)};status=503
        raw=json.dumps(result,ensure_ascii=False).encode();self.send_response(status);self.send_header('Content-Type','application/json; charset=utf-8');self.send_header('Content-Length',str(len(raw)));self.end_headers();self.wfile.write(raw)
if __name__=='__main__':
    print('VoltKart: http://127.0.0.1:8000 (Ctrl+C to stop)',flush=True)
    ThreadingHTTPServer(('127.0.0.1',8000),Handler).serve_forever()
