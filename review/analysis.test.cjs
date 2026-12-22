const assert=require('node:assert/strict')
const analyze=require('./analysis.js')
const sample=[
  {
    "clip": "Take A",
    "frames": 300,
    "fps": 30,
    "audio": 10
  },
  {
    "clip": "Take B",
    "frames": 302,
    "fps": 30,
    "audio": 10
  },
  {
    "clip": "Take C",
    "frames": 240,
    "fps": 24,
    "audio": 10.3
  }
]
assert.ok(analyze(sample).flat().includes('Within tolerance'))
assert.throws(()=>analyze([]))
assert.throws(()=>analyze([{}]))
assert.throws(()=>analyze(Array(501).fill(sample[0])))
assert.equal(analyze([{...sample[0],frames:301}])[0][3],'Within tolerance')
