#!/usr/bin/env python3
"""Run the generated CalcShelf-Solver.lua under Lua 5.1 (lupa) with a mock of the Nspire API.
Checks that every closed form compiles, then solves a few worked examples.  pip install lupa"""
import sys, os, math
from lupa import lua51

HERE = os.path.dirname(os.path.abspath(__file__))
# another build: SOLVER_LUA=path/to/X-Solver.lua SOLVER_EXAMPLES=path/to/examples.py python3 test_solver.py
SRC = open(os.environ.get('SOLVER_LUA') or os.path.join(HERE, 'out', 'CalcShelf-Solver.lua'), encoding='utf-8').read()
EXAMPLES = os.environ.get('SOLVER_EXAMPLES') or os.path.join(HERE, 'test_examples.py')

MOCK = r'''
platform = { apiLevel = '2.4', window = { invalidate = function() end, width = function() return 318 end, height = function() return 212 end } }
on = {}
toolpalette = { register = function(m) MENU = m end }
math.eval = function(s) local f = loadstring('return ' .. s:gsub('pi', 'math.pi')); return f and f() end
GC = {}
local font = 10
function GC:setFont(a, b, s) font = s end
function GC:getStringWidth(s) return #s * font * 0.55 end
for _, n in ipairs({ 'drawString', 'fillRect', 'drawRect', 'setColorRGB', 'drawLine' }) do GC[n] = function() end end
'''

L = lua51.LuaRuntime(unpack_returned_tuples=True)
L.execute(MOCK)
L.execute(SRC)
G = L.globals()
fails = 0

def check(name, ok, info=''):
    global fails
    print(('OK   ' if ok else 'FAIL ') + name + (' ' + str(info) if info else ''))
    if not ok: fails += 1

# every closed form and residual compiles
bad = L.execute(r'''
local bad, n = {}, 0
for fi, f in ipairs(F) do
  for k, s in ipairs(f[7]) do
    if type(s) == 'table' then for _, c in ipairs(s) do n = n + 1
      if not loadstring('return function(a) return ' .. c[1] .. ' end') then bad[#bad+1] = f[1] .. ': ' .. c[1] end end end
  end
  if f[8] and not loadstring('return function(a) return ' .. f[8] .. ' end') then bad[#bad+1] = f[1] .. ' resid' end
  if f[10] and not loadstring('return function(a) return ' .. f[10] .. ' end') then bad[#bad+1] = f[1] .. ' when' end
end
return table.concat(bad, '\n'), n, #F, #Q
''')
check('all expressions compile (%d closed forms, %d formulas, %d quantities)' % (bad[1], bad[2], bad[3]), bad[0] == '', bad[0][:2000])

L.execute(r'''
function findQ(base, sub, word)
  for i, q in ipairs(Q) do if q[1] == base and q[2] == (sub or '') and (not word or string.find(string.lower(q[3]), word, 1, true)) then return i end end
end
function set(i, v) _G.__user = _G.__user end
''')
findQ = G.findQ

def run(title, inputs, expect):
    L.execute('resetForTest()')
    user = {}
    for (b, s, w), v in inputs.items():
        qi = findQ(b, s, w)
        if not qi:
            check(title + ': input %s_%s (%s) exists' % (b, s, w), False); return
        user[str(qi)] = v
    L.globals().__u = L.table_from(user)
    L.execute('on.restore({user=__u})')
    known = L.eval('solve()')
    for (b, s, w), want in expect.items():
        qi = findQ(b, s, w)
        k = known[qi] if qi else None
        got = k['v'] if k else None
        ok = got is not None and abs(got - want) <= 2e-3 * abs(want)
        how = ''
        if k and k['f']: how = ' via ' + L.eval('F')[k['f']][1]
        check('%s: %s_%s = %s (want %g)%s' % (title, b, s, got, want, how), ok)

# list the quantities so examples can be written against them
if '--list' in sys.argv:
    Q = L.eval('Q')
    for i in range(1, len(Q) + 1):
        q = Q[i]; print(i, q[1], q[2], '|', q[3], '|', q[6])
    sys.exit(0)

exec(open(EXAMPLES).read()) if os.path.exists(EXAMPLES) else None

# keys and menus: nothing clears a value by accident; search finds Greek letters by name; a picked formula shows its variables
r = L.execute(r'''
local function find(t) for i, x in ipairs(MENU) do if x[1] == t then return x end end end
local function item(menu, label) for i = 2, #menu do if string.find(menu[i][1], label, 1, true) then return menu[i][2] end end end
local V, S = find('Values'), find('Show')
resetForTest(); on.escapeKey(); on.escapeKey()
-- search by Greek name: kappa / lambda / lamda
local out = {}
for _, w in ipairs({ 'kappa', 'lambda', 'lamda', 'tau p', 'extinction' }) do
  for c in w:gmatch('.') do on.charIn(c) end
  local _, _, _, rows = stateForTest(); local n = 0; for _, r in ipairs(rows) do if r.qi then n = n + 1 end end
  out[#out + 1] = w .. '=' .. n
  on.clearKey()
end
-- set a value, then try to lose it: del, an empty enter, esc in the entry box
local _, _, _, rows = stateForTest(); local qi; for _, r in ipairs(rows) do if r.qi then qi = r.qi; break end end
on.charIn('5'); on.enterKey()
local u = stateForTest(); for k in pairs(u) do qi = k end; local had = u[qi]
on.backspaceKey(); u = stateForTest(); local afterDel = u[qi]
on.enterKey(); on.clearKey(); on.enterKey(); u = stateForTest(); local afterEmpty = u[qi]
on.enterKey(); on.charIn('9'); on.escapeKey(); u = stateForTest(); local afterEsc = u[qi]
-- reset asks twice; undo brings the values back
item(V, 'Reset')(); u = stateForTest(); local afterReset1 = u[qi]
item(V, 'Reset')(); u = stateForTest(); local afterReset2 = u[qi]
item(V, 'Undo')(); u = stateForTest(); local afterUndo = u[qi]
-- pick a formula: its variables only
item(S, 'Pick a formula')(); for c in (PICK_WORD or 'snell'):gmatch('.') do on.charIn(c) end
local _, m1, _, _, _, fp = stateForTest(); local picked = #fp.list
on.enterKey(); local _, m2, _, rows2, focus = stateForTest(); local nv = 0; for _, r in ipairs(rows2) do if r.qi then nv = nv + 1 end end
on.escapeKey(); local _, _, _, _, focus2 = stateForTest()
return table.concat(out, ', '), tostring(had ~= nil and afterDel == had and afterEmpty == had and afterEsc == had) .. ' ' .. tostring(had) .. ' ' .. tostring(afterDel) .. ' ' .. tostring(afterEmpty) .. ' ' .. tostring(afterEsc),
  tostring(afterReset1 == had and afterReset2 == nil and afterUndo == had), m1 .. '/' .. picked .. '/' .. m2 .. '/' .. nv .. '/' .. tostring(focus ~= nil and focus2 == nil)
''')
print('search counts:', r[0])
check('Greek names find κ, λ (both spellings), several words, descriptions', all(int(x.split('=')[1]) > 0 for x in r[0].split(', ')), r[0])
check('del, an empty enter and esc keep a value', r[1].startswith('true'), r[1])
check('reset asks twice; undo brings values back', r[2] == 'true')
check('pick a formula shows only its variables, esc leaves it', r[3].startswith('pick/') and r[3].endswith('/true') and r[3].split('/')[2] == 'list', r[3])

# a name match is listed before a match only in a description
r = L.execute(r'''
resetForTest(); on.escapeKey(); on.escapeKey()
for c in ('intrinsic'):gmatch('.') do on.charIn(c) end
local _, _, _, rows = stateForTest(); local first; for _, r in ipairs(rows) do if r.qi then first = r.qi; break end end
on.clearKey()
return Q[first][3]
''')
check('search lists name matches first ("intrinsic" → %s)' % r, 'ntrinsic' in r)

# the UI paints in every mode without errors
L.execute(r'''
buildRows(); on.paint(GC)
on.charIn('n'); on.paint(GC); on.escapeKey()
on.arrowDown(); on.enterKey(); on.paint(GC); on.charIn('2'); on.enterKey(); on.paint(GC)
on.arrowRight(); on.paint(GC)
MENU[2][2][2](); on.paint(GC); on.charIn('l'); on.paint(GC); on.enterKey(); on.paint(GC); on.escapeKey()
MENU[2][6][2](); on.paint(GC); on.escapeKey()
MENU[2][3][2](); on.paint(GC); on.escapeKey()
MENU[3][2][2](); on.paint(GC); MENU[3][#MENU[3]][2]()
local s = on.save(); on.restore(s); on.paint(GC)
''')
check('UI paints in list, search, edit, detail, help and menu states', True)
print('\n%d failure(s)' % fails)
sys.exit(1 if fails else 0)
