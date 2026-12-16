s=open('../functions/api/coach.js').read()
bt = chr(96)
def grab(name):
    key = 'const ' + name + ' = ' + bt
    i=s.index(key)+len(key)
    j=s.index(bt + ';', i)
    return s[i:j]
for n in ['COACH_SYSTEM','SUMMARY_SYSTEM']:
    t=grab(n); print(n, len(t), 'chars', len(t.split()), 'words')
