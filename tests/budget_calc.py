import json
IN, OUT, CPT = 26668, 204805, 2
def est(chars, nmsg, maxout):
    c = chars + 16 * nmsg + 16
    return -(-(-(-c // CPT)) * IN // 10**6) and None
import math
def est(chars, nmsg, maxout):
    c = chars + 16 * nmsg + 16
    intok = math.ceil(c / CPT)
    return math.ceil((intok * IN + maxout * OUT) / 1e6)

s = open('../functions/api/coach.js').read()
bt = chr(96)
def grab(name):
    key = 'const ' + name + ' = ' + bt
    i = s.index(key) + len(key)
    return s[i:s.index(bt + ';', i)]
coach_sys = len(grab('COACH_SYSTEM')) + 120
sum_sys = len(grab('SUMMARY_SYSTEM'))

# Replay real sessions: coach turn inputs and summary input
for f in ['s1-out.txt', 's2-out.txt']:
    lines = open(f).read().split('\n')
    msgs = []  # (role, text)
    coach_total = 0; turns = 0
    for ln in lines:
        if ln.startswith('PERSON: '):
            msgs.append(('u', ln[8:]))
            turns += 1
            chars = coach_sys + sum(len(t) for _, t in msgs)
            coach_total += est(chars, len(msgs) + 1, 300)
        elif ln.startswith('COACH') and ':' in ln:
            msgs.append(('a', ln.split(': ', 1)[1]))
    convo = sum(len(t) + 10 for _, t in msgs)
    summ = est(sum_sys + convo + 100, 2, 1200)
    print(f, 'coach turns', turns - 1, 'coach neurons reserved', coach_total, 'summary reserved (1 attempt)', summ, 'session total', coach_total + summ)

# Worst case allowed by our limits: 24,000 chars of conversation
worst_coach = est(coach_sys + 24000, 34, 300)
worst_sum = est(sum_sys + 24000 + 400, 2, 1200)
print('worst-case coach call', worst_coach, 'worst-case summary attempt', worst_sum, 'worst summary request (2 attempts)', 2 * worst_sum)
print('first-turn coach call', est(coach_sys + 100, 2, 300))

# split test
