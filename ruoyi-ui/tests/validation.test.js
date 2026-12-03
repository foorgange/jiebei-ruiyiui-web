const assert = require('node:assert/strict')
const test = require('node:test')
const {
  getFileExtension,
  isAllowedExtension,
  parseRegExp
} = require('../src/utils/validate')
const {
  getAchievementId,
  getImageUrls,
  normalizeAchievement,
  parseAchievementCache,
  toCsv
} = require('../src/utils/achievement')

test('上传扩展名必须精确匹配', () => {
  assert.equal(getFileExtension('photo.PNG'), 'png')
  assert.equal(isAllowedExtension('photo.png', ['png', 'jpg']), true)
  assert.equal(isAllowedExtension('photo.jpeg', ['.jpeg']), true)
  assert.equal(isAllowedExtension('png.exe', ['png', 'jpg']), false)
  assert.equal(isAllowedExtension('photo', ['png']), false)
  assert.equal(isAllowedExtension('photo.png', []), false)
})

test('正则解析支持纯源码和 /source/flags，且拒绝非法正则', () => {
  const plain = parseRegExp('^[a-z]+$')
  assert.equal(plain.source, '^[a-z]+$')
  assert.equal(plain.flags, '')
  assert.equal(plain.regexp.test('abc'), true)

  const literal = parseRegExp('/^[a-z]+$/i')
  assert.equal(literal.source, '^[a-z]+$')
  assert.equal(literal.flags, 'i')
  assert.equal(literal.regexp.test('ABC'), true)

  assert.throws(() => parseRegExp('['))
  assert.throws(() => parseRegExp('/abc/gg'))
  assert.throws(() => parseRegExp(''))
})

test('成果空值归一化不会破坏数组或产生 null 字段异常', () => {
  const empty = normalizeAchievement(null)
  assert.deepEqual(empty.field, [])
  assert.deepEqual(empty.way, [])
  assert.deepEqual(empty.typesresults, [])
  assert.deepEqual(empty.tecTeamList, [])
  assert.deepEqual(empty.tecVerticaltopicList, [])
  assert.equal(empty.achievementname, '')
  assert.equal(empty.introductionImg, '')

  const values = ['1', '2']
  assert.equal(toCsv(values), '1,2')
  assert.deepEqual(values, ['1', '2'])

  const normalized = normalizeAchievement({
    field: '1,2',
    way: null,
    introductionImg: null,
    tecTeamList: null
  })
  assert.deepEqual(normalized.field, ['1', '2'])
  assert.deepEqual(normalized.way, [])
  assert.equal(normalized.introductionImg, '')
  assert.deepEqual(normalized.tecTeamList, [])
})

test('成果图片和缓存读取容忍空值与损坏 JSON', () => {
  assert.deepEqual(getImageUrls('a.png,b.png', '/api'), [
    '/api/profile/a.png',
    '/api/profile/b.png'
  ])
  assert.deepEqual(getImageUrls('https://example.com/a.png', '/api'), [
    'https://example.com/a.png'
  ])
  assert.deepEqual(getImageUrls(null, '/api'), [])
  assert.equal(parseAchievementCache('{bad json'), null)
  assert.equal(parseAchievementCache('null'), null)
  assert.equal(parseAchievementCache(''), null)
})

test('审核编号优先取路由，损坏缓存不会阻止路由编号', () => {
  const storage = {
    getItem() {
      throw new Error('storage unavailable')
    }
  }
  assert.equal(getAchievementId({ query: { achievementid: '8' }}, storage), '8')
  assert.equal(getAchievementId({ query: {}}, { getItem: () => '{bad json' }), null)
  assert.equal(
    getAchievementId({ query: {}}, { getItem: () => JSON.stringify({ achievementid: 7 }) }),
    7
  )
  assert.equal(
    getAchievementId({ query: {}}, { getItem: () => JSON.stringify({ achievementid: 7 }) }, false),
    null
  )
})
