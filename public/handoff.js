'use strict';
(function (root) {
 const FORMAT = 'dual-video-workbench';
 const MAX_MEDIA = 80 * 1024 * 1024;
 const MAX_FILE = Math.ceil(MAX_MEDIA * 4 / 3) + 1024 * 1024;
 const ratioList = ['16:9', '9:16', '1:1', '4:5', '3:4'];
 const safeType = /^(image\/(png|jpeg|webp|gif)|video\/(mp4|webm|quicktime|x-m4v|ogg))$/;
 const safeId = value => typeof value === 'string' && /^[A-Za-z0-9][A-Za-z0-9:._-]{0,119}$/.test(value);
 const object = value => value && typeof value === 'object' && !Array.isArray(value);
 const text = (value, max) => typeof value === 'string' ? value.slice(0, max) : '';

 function recipes(body, taxonomy, analysis) {
  if (body.schema !== 1 || !Array.isArray(body.recipes) || body.recipes.length < 1 || body.recipes.length > 64) {
   throw Error('需要 schema=1 的配方清单，单次 1–64 条');
  }
  const numbers = new Set();
  return body.recipes.map(row => {
   if (!object(row) || !/^[A-Z0-9][A-Z0-9._-]{2,41}$/.test(row.number) || numbers.has(row.number)) {
    throw Error('配方编号无效或重复');
   }
   if (!Object.hasOwn(taxonomy.entries, row.tax) || !Number.isFinite(row.start) || !Number.isFinite(row.end)
       || row.start < 0 || row.end - row.start < .10 - 1e-8) {
    throw Error('分类或时间区间无效：' + row.number);
   }
   const title = text(row.title, 180).trim();
   if (!title || !object(row.fields)) throw Error('缺少名称或配方内容：' + row.number);
   const fields = {};
   for (const [key] of analysis.sections) {
    if (row.fields[key] != null && typeof row.fields[key] !== 'string') throw Error('配方字段必须使用文本');
    fields[key] = text(row.fields[key], key === 'prompt' ? 5000 : 1600);
   }
   if (!Object.values(fields).some(value => value.trim())) throw Error('配方内容不可为空');
   numbers.add(row.number);
   return {
    number: row.number, title, tax: taxonomy.leaf({tax:row.tax, key:row.number}),
    start: row.start, end: row.end, sourceTitle: text(row.sourceTitle, 180),
    version: text(String(row.version ?? '1'), 36), observation: text(row.observation, 1600),
    refs: Array.isArray(row.refs) ? row.refs.filter(ref => typeof ref === 'string' && safeId(ref)).slice(0, 20) : [],
    fields, ...(typeof row.sourceId === 'string' && safeId(row.sourceId) ? {sourceId:row.sourceId} : {})
   };
  });
 }

 function project(body, catalog, legacy) {
  const item = body.project;
  if (!object(item) || !safeId(item.id) || !text(item.name, 80).trim() || !ratioList.includes(item.ratio)
      || !Array.isArray(item.clips) || item.clips.length < 1 || item.clips.length > 24) {
   throw Error('项目名称、画幅或片段清单无效');
  }
  const clips = item.clips.map(clip => {
   if (!object(clip)) throw Error('片段无效');
   const source = clip.engine === 'motion' ? catalog.lookup.get('m:' + clip.template) : catalog.lookup.get('s:blur-slide');
   if (!source?.executable || !['motion', 'shot'].includes(clip.engine)
       || (clip.engine === 'shot' && !source.styles.some(style => style.key === clip.template))
       || !safeId(clip.key) || !Number.isFinite(clip.duration) || clip.duration < .59 || clip.duration > 25
       || !Array.isArray(clip.assets) || clip.assets.length > 16 || clip.assets.some(id => !safeId(id))
       || !object(clip.params) || !text(clip.version, 160)) throw Error('不支持的片段或参数：' + String(clip.template));
   const baselines = catalog.makeClip(source, clip.template).params;
   const params = {};
   for (const [key, base] of Object.entries(baselines)) {
    const value = Object.hasOwn(clip.params, key) ? clip.params[key] : base;
    if (typeof base === 'number' && Number.isFinite(value) && Math.abs(value) <= 100000) params[key] = value;
    else if (typeof base === 'string' && typeof value === 'string' && value.length <= 100) params[key] = value;
    else if (typeof base === 'boolean' && typeof value === 'boolean') params[key] = value;
    else if (object(base) && object(value) && Number.isFinite(value.x) && Number.isFinite(value.y)
         && Math.abs(value.x) <= 100000 && Math.abs(value.y) <= 100000) params[key] = {x:value.x, y:value.y};
    else throw Error('片段参数无效：' + key);
   }
   const cleanColor = (value, fallback) => /^#[a-f0-9]{6}$/i.test(value) ? value : fallback;
   return {
    engine:clip.engine, template:clip.template, key:clip.key, title:text(clip.title, 180) || source.title,
    version:clip.version.slice(0,160), duration:clip.duration, params, assets:legacy ? [] : clip.assets.slice(),
    text:text(clip.text, 160), subtitle:text(clip.subtitle, 160), fit:clip.fit === 'cover' ? 'cover' : 'contain',
    background:cleanColor(clip.background, '#edf1fc'), ink:cleanColor(clip.ink, '#172a52')
   };
  });
  const references = Array.isArray(item.references) ? item.references.filter(ref => object(ref) && safeId(ref.id)).slice(0,64)
   .map(ref => ({id:ref.id, style:text(ref.style,120), recipe:text(ref.recipe,18000)})) : [];
  return {id:item.id, name:item.name.slice(0, 80), ratio:item.ratio, clips, references};
 }

 function attachments(items) {
  if (!Array.isArray(items) || items.length > 128) throw Error('附件清单无效');
  const found = new Map();
  let total = 0;
  for (const item of items) {
   if (!object(item) || !safeId(item.id) || found.has(item.id) || !safeType.test(item.type)
       || !text(item.name, 180) || typeof item.data !== 'string' || item.data.length % 4 !== 0
       || /[^A-Za-z0-9+/=]/.test(item.data) || /=/.test(item.data.slice(0,-2))) throw Error('附件格式无效');
   const size = item.data.length / 4 * 3 - (item.data.endsWith('==') ? 2 : item.data.endsWith('=') ? 1 : 0);
   total += size;
   if (size < 1 || size !== item.size || total > MAX_MEDIA) throw Error('附件字节数无效或超过 80 MiB');
   found.set(item.id, {...item, name:item.name.slice(0,180)});
  }
  return found;
 }

 function parse(body, taxonomy, analysis, catalog) {
  if (!object(body) || body.schema !== 1) throw Error('不支持的交接版本');
  const legacy = !Object.hasOwn(body,'format');
  if (!legacy && (body.format !== FORMAT || body.formatVersion !== 1 || !['project','recipe'].includes(body.kind))) {
   throw Error('不支持的交接格式');
  }
  const kind = legacy ? (body.project ? 'project' : 'recipe') : body.kind;
  const assets = attachments(legacy ? [] : body.attachments);
  if (kind === 'project') {
   const value = project(body, catalog, legacy);
   if (value.clips.some(clip => clip.assets.some(id => !assets.has(id)))) throw Error('缺少项目绑定的附件，请用完整交接包');
   const missingLegacy = legacy && body.project.clips.some(clip => clip.assets.length > 0);
   return {kind, project:value, assets, missingLegacy};
  }
  const rows = recipes(body, taxonomy, analysis);
  if (!legacy && rows.some(row => !row.sourceId || !assets.get(row.sourceId)?.type.startsWith('video/'))) {
   throw Error('完整配方交接包需要附上原片');
  }
  const sources = new Map();
  if (!legacy) for (const row of rows) {
   const value = object(body.sources) && Object.hasOwn(body.sources,row.sourceId) ? body.sources[row.sourceId] : null;
   if (!object(value) || !Number.isFinite(value.duration) || value.duration < row.end - .04) {
    throw Error('配方时段超出原片或缺少原片时长：' + row.number);
   }
   sources.set(row.sourceId,{duration:value.duration,ratio:ratioList.includes(value.ratio)?value.ratio:''});
  }
  return {kind, recipes:rows, sources, assets, legacy};
 }
 function envelope(kind, data, assets) {
  return {format:FORMAT, formatVersion:1, schema:1, kind, ...data, attachments:assets};
 }
 root.RecipeHandoff = {MAX_FILE, MAX_MEDIA, parse, recipes, envelope, safeType};
})(globalThis);
