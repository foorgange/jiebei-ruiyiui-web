export function toText(value, fallback = '') {
  return value === undefined || value === null ? fallback : String(value)
}

export function toArray(value) {
  const list = Array.isArray(value)
    ? value
    : typeof value === 'string'
      ? value.split(',')
      : []
  return list
    .filter(item => item !== undefined && item !== null && item !== '')
    .map(item => String(item))
}

export function toCsv(value) {
  return toArray(value).join(',')
}

export function normalizeAchievement(data) {
  const source = data && typeof data === 'object' && !Array.isArray(data) ? data : {}
  return {
    ...source,
    achievementid: source.achievementid == null ? null : source.achievementid,
    achievementname: toText(source.achievementname),
    field: toArray(source.field),
    college: toText(source.college),
    way: toArray(source.way),
    typesresults: toArray(source.typesresults),
    technologylevel: toText(source.technologylevel),
    advancementleve: toText(source.advancementleve),
    introduction: toText(source.introduction),
    intellectualproperty: toText(source.intellectualproperty),
    contactname: toText(source.contactname),
    staffid: toText(source.staffid),
    email: toText(source.email),
    phone: toText(source.phone),
    address: toText(source.address),
    award: toText(source.award),
    benefit: toText(source.benefit),
    background: toText(source.background),
    piId: source.piId == null ? null : source.piId,
    teamId: source.teamId == null ? null : source.teamId,
    topicId: source.topicId == null ? null : source.topicId,
    status: source.status == null ? '' : source.status,
    dept_id: source.dept_id == null ? '' : source.dept_id,
    introductionImg: Array.isArray(source.introductionImg)
      ? source.introductionImg.join(',')
      : toText(source.introductionImg),
    tecTeamList: Array.isArray(source.tecTeamList)
      ? source.tecTeamList.filter(item => item && typeof item === 'object')
      : [],
    tecVerticaltopicList: Array.isArray(source.tecVerticaltopicList)
      ? source.tecVerticaltopicList.filter(item => item && typeof item === 'object')
      : []
  }
}

export function getImageUrls(value, baseUrl = '') {
  const prefix = String(baseUrl || '').replace(/\/$/, '')
  return toArray(value).map(item => {
    if (/^(?:https?:)?\/\//i.test(item) || /^data:/i.test(item)) {
      return item
    }
    return `${prefix}/profile/${item.replace(/^\/+/, '')}`
  })
}

export function parseAchievementCache(raw) {
  if (typeof raw !== 'string' || !raw.trim()) {
    return null
  }
  try {
    const data = JSON.parse(raw)
    return data && typeof data === 'object' && !Array.isArray(data) ? data : null
  } catch (error) {
    return null
  }
}

export function getAchievementId(route, storage, allowCache = true) {
  const query = route && route.query ? route.query : {}
  const queryId = Array.isArray(query.achievementid) ? query.achievementid[0] : query.achievementid
  if (queryId !== undefined && queryId !== null && queryId !== '') {
    return queryId
  }
  if (!allowCache) {
    return null
  }

  let raw = null
  try {
    raw = storage
      ? storage.getItem('csData')
      : typeof localStorage !== 'undefined'
        ? localStorage.getItem('csData')
        : null
  } catch (error) {
    raw = null
  }
  const cached = parseAchievementCache(raw)
  return cached && cached.achievementid !== undefined && cached.achievementid !== null && cached.achievementid !== ''
    ? cached.achievementid
    : null
}
