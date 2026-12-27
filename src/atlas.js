
    const atlasData = __ATLAS_DATA__;
    const portraitIndex = __PORTRAITS__;
    const researchData = __RESEARCH_DATA__;
    const normalizedPeriods = (atlasData.periods || []).map(period => ({ ...period, label: period.labelZh || period.label || '', labelEn: period.labelEn || period.label_en || '', range: period.range || `${period.startYear || period.start_year}—${period.endYear || period.end_year}`, start: period.start || period.startYear || period.start_year, end: period.end || period.endYear || period.end_year }));
    const periods = [{ id: 'all', label: '全时期', labelEn: 'All periods', range: '1840—2026', start: 1840, end: 2026 }, ...normalizedPeriods];
    const sourceCatalog = atlasData.sources || [];
    const sourceById = new Map(sourceCatalog.map(source => [source.source_id || source.id, source]));
    const placeDefs = {
      xianxiang: { name: '湖南湘乡', x: 505, y: 350 }, shaoshan: { name: '湖南韶山', x: 515, y: 367 }, guangan: { name: '四川广安', x: 445, y: 363 }, huizhou: { name: '广东惠州', x: 615, y: 405 },
      xiangshan: { name: '广东香山 / 中山', x: 604, y: 427 }, fenghua: { name: '浙江奉化', x: 695, y: 318 }, yangzhou: { name: '江苏扬州', x: 676, y: 257 },
      beijing: { name: '北京', x: 650, y: 144 }, yanan: { name: '延安', x: 492, y: 200 }, xian: { name: '西安', x: 500, y: 249 },
      huaian: { name: '江苏淮安', x: 660, y: 238 }, shanghai: { name: '上海', x: 710, y: 292 }, nanjing: { name: '南京', x: 672, y: 284 }, wuhan: { name: '武汉', x: 585, y: 316 },
      chongqing: { name: '重庆', x: 475, y: 338 }, guangzhou: { name: '广州', x: 601, y: 419 }, hongkong: { name: '香港', x: 629, y: 454 },
      macau: { name: '澳门', x: 615, y: 459 }, taipei: { name: '台北', x: 744, y: 413 }, qingdao: { name: '青岛', x: 691, y: 218 },
      paris: { name: '巴黎', x: 116, y: 177 }, france: { name: '法国', x: 150, y: 235 }, baise: { name: '广西百色', x: 505, y: 405 }, tokyo: { name: '东京', x: 827, y: 238 }, honolulu: { name: '檀香山', x: 96, y: 386 },
      haicheng: { name: '海城', x: 727, y: 169 }, shenyang: { name: '奉天 / 沈阳', x: 735, y: 145 }, tianjin: { name: '天津', x: 666, y: 190 },
      changsha: { name: '长沙', x: 530, y: 355 }, fuzhou: { name: '福州', x: 670, y: 395 }, nanchang: { name: '南昌', x: 615, y: 365 },
      kunming: { name: '昆明', x: 395, y: 430 }, hangzhou: { name: '杭州', x: 700, y: 330 }, jilin: { name: '吉林', x: 760, y: 115 },
      lanzhou: { name: '兰州', x: 440, y: 250 }, urumqi: { name: '乌鲁木齐', x: 310, y: 210 }, dali: { name: '大理', x: 370, y: 455 },
      '苏联': { name: '苏联', x: 210, y: 220 }, '美国': { name: '美国', x: 70, y: 260 }, '英国': { name: '英国', x: 95, y: 210 },
      '伊犁': { name: '伊犁', x: 280, y: 245 }, '新疆': { name: '新疆', x: 330, y: 240 }, '西藏': { name: '西藏', x: 355, y: 330 },
      sanzhi: { name: '三芝', x: 744, y: 396 }, taiwan_region: { name: '台湾（区域）', x: 735, y: 440 },
      shuangfeng: { name: '湘乡县（今双峰）', x: 510, y: 380 }, huiyang: { name: '归善（今惠阳）', x: 623, y: 416 },
      canada: { name: '加拿大', x: 48, y: 340 }, york_university: { name: '约克大学', x: 115, y: 350 },
      cornell: { name: '康奈尔大学', x: 70, y: 305 }, london: { name: '伦敦', x: 115, y: 285 }, liverpool: { name: '利物浦', x: 90, y: 235 },
    };
    Object.assign(placeDefs, atlasData.schematicPlaces || {});
    const places = placeDefs;
    // Presentation only: keys, coordinates and historical event records remain unchanged.
    const placeDisplay = __PLACE_DISPLAY__;
    const placeReferences = __PLACE_REFERENCES__;
    const roleEn = {
      '革命': 'Revolutionary', '政党': 'Party leadership', '政治': 'Political leadership', '军事': 'Military', '改革': 'Reform', '思想': 'Political thought',
      '外交': 'Diplomacy', '行政': 'Public administration', '安全治理': 'Security governance', '组织': 'Organization', '司法': 'Judiciary', '港澳治理': 'Hong Kong & Macao governance',
      '宫廷政治': 'Court politics', '统一战线': 'United front', '经济治理': 'Economic governance', '民主化': 'Democratization', '产业政策': 'Industrial policy', '工程治理': 'Engineering governance',
      '地方军阀': 'Regional power', '地方政权': 'Regional power', '经济改革': 'Economic reform', '争议政治力量': 'Contested political actor'
    };
    const typeEn = { career: 'Career', birth: 'Birth / birth date', ancestral: 'Ancestral origin', upbringing: 'Upbringing', education: 'Education', political_activity: 'Political activity', activity: 'Political activity', office: 'Public office', appointment: 'Public office', war: 'War / theatre', regional_base: 'Regional base', death: 'Death / event', key: 'Key place', unknown: 'Place lead' };
    const typeZh = { career: '职业经历', birth: '出生 / 日期', ancestral: '籍贯 / 祖籍', upbringing: '成长地', education: '教育', political_activity: '政治活动', activity: '政治活动', office: '任职', appointment: '任职', war: '战争 / 战区', regional_base: '区域基地', death: '死亡 / 事件', key: '地点线索', unknown: '地点线索' };
    const eventLayers = [
      {id:'birth',types:['birth'],marker:'birth',en:'Birthplace',zh:'出生地'},
      {id:'ancestral',types:['ancestral'],marker:'ancestral',en:'Ancestral origin',zh:'籍贯 / 祖籍'},
      {id:'upbringing',types:['upbringing'],marker:'ancestral',en:'Upbringing / residence',zh:'成长 / 居住'},
      {id:'education',types:['education'],marker:'education',en:'Education',zh:'教育'},
      {id:'political_activity',types:['political_activity','activity'],marker:'activity',en:'Political activity',zh:'政治活动'},
      {id:'office',types:['office','appointment'],marker:'appointment',en:'Public office',zh:'任职'},
      {id:'career',types:['career'],marker:'key',en:'Career',zh:'职业经历'},
      {id:'key',types:['key','unknown','war','regional_base','death'],marker:'key',en:'Other records',zh:'其他记录'}
    ];
    const eventLayerById = new Map(eventLayers.map(layer=>[layer.id,layer]));
    const eventLayerByType = new Map(eventLayers.flatMap(layer=>layer.types.map(type=>[type,layer])));
    const eventLayer = type => eventLayerByType.get(type) || eventLayerById.get('key');
    typeEn.upbringing='Upbringing / residence';typeZh.upbringing='成长 / 居住';
    const state = { frame:'east', period: 'all', layer: 'all', mode: 'guided', search: '', verifiedOnly: false, timeScope: 'period', placeKey: null, selectedId: atlasData.people?.find(person => person.nameZh === '孙中山')?.id || atlasData.people?.[0]?.id || null, lang: 'en' };
    const periodList = document.getElementById('periodList');
    const layerList = document.getElementById('layerList');
    const miniList = document.getElementById('miniList');
    const personSearch = document.getElementById('personSearch');
    const dossier = document.getElementById('dossier');
    const routeLayer = document.getElementById('routeLayer');
    const placeLayer = document.getElementById('placeLayer');
    const labelLayer = document.getElementById('labelLayer');
    const coverageFilter = document.getElementById('coverageFilter');
    const roleGuide = document.getElementById('roleGuide');
    const tiers = researchData.method.sections.find(section=>section.id==='tiers');

    function escapeHTML(value) { return String(value ?? '').replace(/[&<>'"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch])); }
    function rawToKey(raw) {
      const text = String(raw || '');
      const pairs = [['北京','beijing'],['上海','shanghai'],['南京','nanjing'],['广州','guangzhou'],['重庆','chongqing'],['西安','xian'],['延安','yanan'],['淮安','huaian'],['武汉','wuhan'],['香港','hongkong'],['澳门','macau'],['台北','taipei'],['台湾','taiwan_region'],['巴黎','paris'],['法国','france'],['百色','baise'],['惠州','huizhou'],['东京','tokyo'],['檀香山','honolulu'],['湘乡','xianxiang'],['韶山','shaoshan'],['广安','guangan'],['香山','xiangshan'],['奉化','fenghua'],['扬州','yangzhou'],['海城','haicheng'],['奉天','shenyang'],['沈阳','shenyang'],['天津','tianjin'],['长沙','changsha'],['福州','fuzhou'],['南昌','nanchang'],['昆明','kunming'],['杭州','hangzhou'],['吉林','jilin'],['兰州','lanzhou'],['乌鲁木齐','urumqi'],['大理','dali'],['苏联','苏联'],['美国','美国'],['英国','英国'],['伊犁','伊犁'],['新疆','新疆'],['西藏','西藏']];
      return pairs.find(([needle]) => text.includes(needle))?.[1] || null;
    }
    function sourceRecord(ref) {
      if (!ref) return null;
      if (typeof ref === 'string') ref = { sourceId: ref };
      const raw = sourceById.get(ref.sourceId || ref.id) || ref;
      return { ...raw, ...ref, source_id: raw.source_id || raw.id || ref.sourceId || ref.id, title: ref.title || raw.title || raw.titles?.[0] || raw.url || 'Source', tier: raw.tier || raw.tiers?.[0] || ref.tier || '', scope: raw.scope || raw.scopes?.[0] || ref.scope || '', url: ref.url || raw.url || '' };
    }
    function normalizeEvent(event, index) {
      const raw = event.raw_zh || event.rawZh || event.raw || event.placeText || event.place || '';
      const type = event.type || 'unknown';
      const key = event.mapKey || event.placeKey || (event.status === 'verified' ? null : (places[event.place] ? event.place : rawToKey(raw))); // Verified locations require an explicit reviewed map key.
      const pending = event.pending !== false && event.status !== 'verified';
      return { ...event, id: event.id || `lead-${index}`, raw, type, place: key, pending, status: event.status || (pending ? 'unstructured_lead' : 'broad_region'), label: event.label || typeZh[type] || '地点线索', note: event.note || event.qualifier || '', pendingReasons: event.pendingReasons || (pending ? ['Event-level place and coordinate verification pending.'] : []) };
    }
    function normalizePerson(person) {
      const nameZh = person.nameZh || person.name || '';
      const editorial = person.editorial || {};
      const nameEn = editorial.name_en || person.nameEn || person.name_en || person.roman || nameZh;
      const roleCodes = person.roleTags || person.roles || [];
      const roleLabelsZh = person.roleLabelsZh || roleCodes;
      const roleLabelsEn = editorial.roles_en || person.roleLabelsEn || roleCodes.map(role => roleEn[role] || role);
      const sourceRefs = person.sourceRefs || [];
      const placeLeads = (person.placeLeads || person.events || person.path || []).map(normalizeEvent);
      const claims = person.claims || [{ id: `${person.id}-claim`, textZh: person.claimZh || person.officeImpactZh || person.notesZh || '', textEn: person.claim || person.claimEn || '', status: 'editorial', sourceRefs: [], origin: 'merged record' }];
      const noteItems = Array.isArray(person.notes) ? person.notes.map(note => typeof note === 'string' ? note : note?.text || '').filter(Boolean) : [person.notes || person.notesZh || ''].filter(Boolean);
      return { ...person, editorial, id: person.id || person.person_id, name: nameZh, nameZh, nameEn, roman: nameEn.toUpperCase(), periods: person.periodIds || person.periods || [], roles: roleLabelsZh, roleCodes, roleTags: roleCodes, roleLabelsZh, rolesEn: roleLabelsEn, layer: person.layer || '—', status: person.recordStatus || person.status || 'candidate', candidateStatus: person.candidateStatus || '', evidenceLevel: person.evidenceLevel || person.sourceGrades?.[0] || person.sourceGrade || 'Pending', entities: person.entities || [], coverage: person.rawCoverage || person.coverage_scope || '', claims, placeLeads, path: placeLeads, sourceRefs, notes: noteItems.join(' · '), notesZh: person.notesZh || noteItems.join(' · '), uncertainty: person.uncertainty || person.uncertaintyFlags || '', officeImpactZh: person.officeImpactZh || '', officeImpactEn: editorial.office_impact_en || person.officeImpactEn || '', inclusionBasisEn: editorial.inclusion_en || person.inclusionBasisEn || '', notesEn: person.notesEn || editorial.notes_en || '', claim: editorial.summary_en || claims[0]?.textEn || person.claim || '', claimZh: claims[0]?.textZh || person.claimZh || '' };
    }
    const people = (atlasData.people || []).map(normalizePerson);
    const peopleById = new Map(people.map(person => [person.id, person]));
    const quality = {
      people: people.length,
      peopleWithClaims: people.filter(person => (person.claims || []).length > 0).length,
      leads: people.reduce((total, person) => total + (person.placeLeads || []).length, 0),
      typedLeads: people.reduce((total, person) => total + (person.placeLeads || []).filter(item => item.type && item.type !== 'unknown').length, 0),
      verifiedLeads: people.reduce((total, person) => total + (person.placeLeads || []).filter(item => !item.pending && item.status === 'verified').length, 0),
      coordinates: people.reduce((total, person) => total + (person.placeLeads || []).filter(item => item.coordinates).length, 0)
    };
    function periodLabel(period) { return state.lang === 'en' ? (period.labelEn || period.label) : period.label; }
    function displayName(person) { return state.lang === 'en' ? person.nameEn : person.nameZh; }
    function secondaryName(person) { return state.lang === 'en' ? person.nameZh : person.nameEn; }
    function roleLabel(role) { return state.lang === 'en' ? (roleEn[role] || role) : role; }
    function mapPlaceLabel(key, lang=state.lang) { return lang==='en' ? (placeDisplay[key]?.labelEn || places[key]?.name || key || 'Place pending') : (places[key]?.name || key || '待核地点'); }
    function pathLabel(item) { return state.lang === 'en' ? (typeEn[item.type] || item.label || 'Place lead') : (typeZh[item.type] || item.label || '地点线索'); }
    function pathNote(item) {
      if (item.status === 'verified') {
        const en=state.lang==='en';
        // Retain the address and itinerary caveat from the schematic edition.
        if (hasReference(item) && item.qualifierEn==='Source-backed place association; schematic position, not an exact address or complete itinerary.') {
          return en?'The point gives the general location. It cannot establish an address or a complete itinerary.':'此点仅供辨认方位，不能据此确定具体地址或完整行程。';
        }
        return (en?item.qualifierEn:item.qualifierZh) ||
          (hasReference(item)?(en?'Locality reference only.':'地图仅标示地点参考位置。'):
          item.place?(en?'Shown in the schematic only.':'仅见于示意图。'):(en?'No map point assigned.':'未指定地图位置。'));
      }
      if (item.note || item.noteEn || item.noteZh) return state.lang === 'en' ? (item.noteEn || item.note || item.noteZh) : (item.noteZh || item.note || item.noteEn);
      if (item.pending) return state.lang === 'en' ? 'Event-level verification pending.' : '事件级核验待完成。';
      return state.lang === 'en' ? (item.qualifierEn || item.qualifier || '') : (item.qualifierZh || item.qualifier || '');
    }
    function spatialLabel(item) {
      const labels = {
        documented_presence: ['Documented presence', '本人到场'],
        jurisdiction: ['Jurisdiction only · presence unconfirmed', '任职辖区，未据此认定到场'],
        organizational_affiliation: ['Organizational link · presence unconfirmed', '组织或行动关联，未据此认定到场'],
        ancestral_origin: ['Ancestral origin · no journey implied', '籍贯，不代表迁移']
      };
      return (labels[item.spatialRelation] || ['Spatial relation unassigned', '空间关系未定'])[state.lang==='en'?0:1];
    }
    function evidenceMeta(item) {
      const lang = state.lang==='en' ? 0 : 1;
      const precision = { city: ['City-level record', '城市级记录'], region: ['Region-level record', '区域级记录'] };
      const position = (precision[item.coordinatePrecision] || ['Location precision unassigned', '地点精度未定'])[lang];
      const date = item.chronologyStatus !== 'dated' ? ['Date unestablished', '日期未定']
        : item.temporalExtent === 'interval' || /[–→]/.test(item.dateText) ? ['Date range', '时间区间']
        : /^\d{4}-\d\d-\d\d$/.test(item.dateText) ? ['Day recorded', '精确到日']
        : /^\d{4}-\d\d$/.test(item.dateText) ? ['Month recorded', '精确到月']
        : /[春夏秋冬]/.test(item.dateText) ? ['Season recorded','精确到季节'] : ['Year recorded', '精确到年'];
      return [spatialLabel(item), position, date[lang]];
    }
    function sourceTierText(source) {
      const raw = source.tier || source.tiers?.[0];
      const labels = {A_official:['Official or institutional','官方或机构资料'], A_official_archive:['Official archive','官方档案'],
        A_institutional:['Institutional','机构'], B_academic:['Academic','学术'],
        B_reference:['Reference','参考'], C_discovery:['Discovery lead','检索线索']};
      const en = state.lang === 'en';
      if (!raw) return en ? 'Tier unassigned' : '未分级';
      const label = labels[raw];
      return (en ? 'Tier ' : '来源等级 ') + (label ? raw[0] + ' · ' + label[en?0:1] : raw);
    }
    function passageLink(url, passage) {
      const fragment = passage.pdfPage ? '#page='+passage.pdfPage :
        passage.text ? '#:~:text='+encodeURIComponent(passage.text).replaceAll('-', '%2D') : '';
      return {href:url+fragment, fragment, label:passage[state.lang], page:passage.pdfPage};
    }
    function locatorFor(event, ref) {
      const source=researchData.locators.references[ref.sourceId];
      const entry=source?.events[event.id];
      if(!entry)return null;
      // Each hint travels with its own text. A related reading does not
      // replace the bibliographic link or supply a fragment for that link.
      return {
        primary:entry.en ? passageLink(source.url,entry) : null,
        related:entry.related ? {...passageLink(source.furtherReading.url,entry.related),
          title:source.furtherReading.title} : null,
        accessLimited:source.accessLimited
      };
    }
    function originalTitle(ref) {
      const sid=ref.sourceId || ref.source_id || ref.id;
      const title=researchData.locators.references[sid]?.title || ref.title;
      if(title && title!=='Expansion candidate source')return title;
      // An unresolved catalogue title must not be presented as a publication.
      const host=/^https?:\/\//.test(ref.url)?new URL(ref.url).hostname:(state.lang==='en'?'Source':'来源');
      return host+' · '+(state.lang==='en'?'Title not catalogued':'篇名待核');
    }
    function originalLink(ref, className='') {
      return `<a class="${className}" href="${escapeHTML(ref.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(originalTitle(ref))} <span aria-hidden="true">↗</span></a>`;
    }
    function renderLocator(item, ref) {
      const loc=locatorFor(item,ref);
      if(!loc)return '';
      const {primary,related,accessLimited}=loc, en=state.lang==='en';
      const link=(p,label)=>`<a href="${escapeHTML(p.href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} ↗</a>`;
      let html='';
      if(primary){
        const heading=primary.page ? 'PDF · '+(en?'p. ':'第 ')+primary.page+(en?'':' 页') : (en?'In the source':'原文位置');
        html=`<div class="event-locator"><p>${primary.fragment?link(primary,heading):`<b>${heading}</b>`}
          <span>${escapeHTML(primary.label)}</span></p>
          ${accessLimited?`<p>${en?'Access to this page was limited during testing. See the other citation for this event.':'本次测试中原站访问受限，可查阅本事件的另一条引文。'}</p>`:''}</div>`;
      }
      if(related){
        const note=primary ?
          (en?'Access to the cited page varied during testing. This additional text is outside the counts.':'测试时原站访问受限。下列资料供对读，未计入统计。') :
          (en?'The cited passage could not be confirmed. This additional text is outside the counts.':'本次未能确认原引文的位置。下列资料供对读，未计入统计。');
        html+=`<div class="event-locator supplemental"><p><b>${en?'Further reading':'补充阅读'}</b> · ${note}</p>
          <p>${link(related,related.title)} <span>${escapeHTML(related.label)}</span></p></div>`;
      }
      return html;
    }
    function sourceLocatorCards(item, refs) {
      const en = state.lang === 'en';
      const fields = {institution:['institution','机构'], role:['role','职务'], year:['year','年份'], place:['place','地点'], graduation:['graduation','毕业'],
        countries:['countries','国家'], study_sequence:['order of study','学习先后'],city:['city','城市'],education:['education','教育'],
        country:['country','国家'],departure_and_arrival_chronology:['departure and arrival dates','启程与抵达时间'],degree:['degree','学位']};
      return refs.map((ref, index) => {
        const note=ref[en?'evidenceNoteEn':'evidenceNoteZh'];
        const scope=ref.scope==='Event-level historical evidence' ? '' : ref.scope;
        const metadata = [ref.sourceType || ref.type, ref.publisher, ref.evidenceFamily, scope].filter(Boolean);
        const support=ref.supportedFields?.map(k=>fields[k]?.[en?0:1]||k).join(en?', ':'、');
        return `<article class="event-source-card">
          <div class="source-index">${String(index+1).padStart(2,'0')}</div>
          <div>
            <div class="event-source-card-head">${originalLink(ref,'event-source-card-title')}<span>${escapeHTML(sourceTierText(ref))}</span></div>
            ${renderLocator(item, ref)}
            ${support?`<p class="source-support"><b>${en?'Covers':'支持字段'}</b> ${escapeHTML(support)}</p>`:''}
            ${note||metadata.length?`<details class="atlas-note"><summary>${en?'Atlas notes':'图谱编注'}</summary>
              ${metadata.length?`<p>${escapeHTML(metadata.join(' · '))}</p>`:''}
              ${note?`<p>${escapeHTML(note)}</p>`:''}</details>`:''}
          </div></article>`;
      }).join('');
    }

    function eventEvidenceState(item) { return !item.pending && item.status === 'verified' ? 'verified' : item.type && item.type !== 'unknown' ? 'typed' : 'lead'; }
    function layerMatches(item, layer) {
      return layer === 'all' || eventLayer(item.type).id === layer;
    }
    function selectedPerson() { return peopleById.get(state.selectedId) || null; }
    // A filter describes the map population. Only choosing a person (or
    // following a record link) changes the biography the reader is following.
    function inPeriod(person) {
      return state.period==='all'||person.periods.includes(state.period);
    }
    function inSearch(person) {
      if(!state.search)return true;
      const text=[person.nameZh,person.nameEn,...(person.roles||[]),...(person.rolesEn||[]),
        ...(person.entities||[]),...(person.politicalEntitiesEn||[]),...(person.politicalEntitiesZh||[]),
        person.notesZh,person.notesEn,person.claim,person.claimZh,person.inclusionBasisEn,person.officeImpactEn];
      return text.filter(Boolean).join(' ').toLowerCase().includes(state.search.toLowerCase());
    }
    function nameMatch() {
      if(!state.search)return null;
      const term=state.search.toLowerCase();
      const exact=people.filter(p=>[p.nameZh,p.nameEn].some(name=>name?.toLowerCase()===term));
      return exact.length===1?exact[0]:null;
    }
    function currentPeople() {
      const matches=people.filter(person=>inPeriod(person)&&inSearch(person)&&
        (!state.verifiedOnly||person.placeLeads.some(item=>isVerified(item)&&supportedRefs(item).length)));
      // Keep contextual mentions searchable. An exact name takes precedence.
      const exact=nameMatch(),index=exact?matches.indexOf(exact):-1;
      if(index>0)matches.unshift(...matches.splice(index,1));
      return matches;
    }
    function profileYear(value) {
      const match=String(value||'').match(/^(\d{4})(?:-|$)/);
      return match ? Number(match[1]) : null;
    }
    function lifeDates(person) {
      const born=profileYear(person.birthDate),died=profileYear(person.deathDate);
      if(born&&died)return `${born}–${died}`;
      if(born)return state.lang==='en'?`b. ${born}`:`${born} 年生`;
      if(died)return state.lang==='en'?`d. ${died}`:`${died} 年卒`;
      return '';
    }
    function periodNote(person) {
      if(!person||state.period==='all')return '';
      const en=state.lang==='en',period=selectedPeriod();
      const born=profileYear(person.birthDate),died=profileYear(person.deathDate);
      // The period boundaries are inclusive years. Never infer participation
      // or absence from overlapping dates or a gap in the catalogue.
      if(!inPeriod(person)){
        if(died&&died<period.start)return en?
          `Died in ${died}, before this period began in ${period.start}.`:
          `${died} 年去世，早于所选时期（${period.start}–${period.end}）。`;
        if(born&&born>period.end)return en?
          `Born in ${born}, after this period ended in ${period.end}.`:
          `${born} 年出生，晚于所选时期（${period.start}–${period.end}）。`;
        return en?'This profile is not grouped with this period.':'本图谱未将这位人物归入所选时期。';
      }
      if(state.timeScope==='period'&&!person.placeLeads.some(eventInTimeScope))
        return en?'No dated record for this person falls in this period.':'档案中暂无日期落在这一时期的记录。';
      return '';
    }
    function pathClass(type) { return eventLayer(type).marker; }
    function eventYear(event) {
      const value = event.yearStart ?? event.year ?? event.startYear ?? event.dateYear;
      if (value == null || value === '') return null;
      const parsed = Number(value);
      return Number.isInteger(parsed) ? parsed : null;
    }
    function isVerified(item) { return !item.pending && item.status === 'verified'; }
    function supportedRefs(item) { return (item.sourceRefs || []).filter(ref => ref.relationship === 'event_evidence' && ref.evidenceStatus === 'event_supported' && /^https?:\/\//.test(sourceRecord(ref)?.url || '')); }
    function verifiedEvents(person) {
      return (person.placeLeads || []).filter(item => isVerified(item) && item.type && item.type !== 'unknown' && eventYear(item) !== null && supportedRefs(item).length && item.place && places[item.place] && item.routeEligible !== false && (item.coordinates || /^schematic_/.test(item.coordinateStatus || '')));
    }
    function routeSegments(person, scoped = false) {
      const events = verifiedEvents(person).sort((a, b) => eventYear(a) - eventYear(b));
      const segments = [];
      const endOf = event => Math.max(eventYear(event), Number(event.yearEnd ?? eventYear(event)));
      // Dates are compared at year precision. Different places in overlapping year intervals
      // cannot be assigned an arrival/departure order merely from source row order.
      const ambiguous = new Set(events.filter(event => events.some(other =>
        other !== event && other.place !== event.place && eventYear(event) <= endOf(other) && eventYear(other) <= endOf(event)
      )));
      for (let i = 1; i < events.length; i++) {
        const from = events[i - 1], to = events[i];
        const endYear = from.yearEnd == null ? eventYear(from) : Number(from.yearEnd);
        // Equal years, overlapping ranges, and repeated locations do not prove a movement order.
        if (from.place === to.place || eventYear(from) === eventYear(to) || endYear >= eventYear(to) || ambiguous.has(from) || ambiguous.has(to)) continue;
        // Apply the period gate to existing adjacent pairs; filtering must never create a new bridge.
        if (scoped && (!eventInTimeScope(from) || !eventInTimeScope(to))) continue;
        segments.push({from, to});
      }
      return segments;
    }
    function routePath(x1, y1, x2, y2) {
      const dx = x2 - x1;
      const lift = Math.max(12, Math.min(54, Math.abs(dx) * .16));
      const midX = (x1 + x2) / 2;
      return `M ${x1} ${y1} Q ${midX} ${Math.min(y1, y2) - lift} ${x2} ${y2}`;
    }
    function renderVerifiedRoutes(list,points) {
      const routePeople = list.filter(person=>person.id===state.selectedId);
      routePeople.forEach(person => {
        for (const segment of routeSegments(person, true)) {
          if (!layerMatches(segment.from, state.layer) || !layerMatches(segment.to, state.layer)) continue;
          if(state.frame!=='schematic'&&(!hasReference(segment.from)||!hasReference(segment.to)))continue;
          const from = points[segment.from.place];
          const to = points[segment.to.place];
          if(!from||!to)continue;
          const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          path.setAttribute('d', routePath(from.x, from.y, to.x, to.y));
          path.setAttribute('class', `route verified-route ${person.id === state.selectedId ? 'selected' : 'dim'}`);
          const sequence=state.lang==='en'?'Record order':'记录先后';
          path.setAttribute('role','img');
          path.setAttribute('aria-label', `${displayName(person)} · ${sequence} · ${mapPlaceLabel(segment.from.place)} → ${mapPlaceLabel(segment.to.place)}`);
          routeLayer.appendChild(path);
        }
      });
    }

    function selectedPeriod() { return periods.find(period => period.id === state.period) || periods[0]; }
    function eventInTimeScope(event) {
      if (state.period === 'all' || state.timeScope === 'life') return true;
      const start = eventYear(event);
      if (start === null) return false;
      const value = event.yearEnd ?? event.endYear ?? start;
      const end = Number.isInteger(Number(value)) ? Number(value) : start;
      const period = selectedPeriod();
      return start <= period.end && Math.max(start, end) >= period.start;
    }
    // Use the existing panel for evidence without a place key. This selection
    // must never become a location, enter the index or supply a route endpoint.
    const OFF_INDEX=':off-index';
    function matchesEventFilter(item) {
      return layerMatches(item,state.layer) && eventInTimeScope(item)
        && (!state.verifiedOnly || (isVerified(item)&&supportedRefs(item).length));
    }
    function uniqueEventSources(event) {
      return [...new Map(supportedRefs(event).map(sourceRecord).filter(ref => ref?.url).map(ref => [ref.url, ref])).values()];
    }
    function evidenceCounts(events) {
      const supported = events.filter(event => isVerified(event) && uniqueEventSources(event).length);
      return { supported: supported.length, single: supported.filter(event => uniqueEventSources(event).length === 1).length, multiple: supported.filter(event => uniqueEventSources(event).length > 1).length };
    }
    function labelText(id, value, fallback) {
      const node = document.getElementById(id) || fallback;
      if (node) node.textContent = value;
    }
    function renderLanguage() {
      const en = state.lang === 'en';
      document.querySelectorAll('[data-mode]').forEach(button=>{button.classList.toggle('active',button.dataset.mode===state.mode);button.setAttribute('aria-pressed',String(button.dataset.mode===state.mode));});
      document.documentElement.lang = en ? 'en' : 'zh-CN';
      document.documentElement.dataset.lang = state.lang;
      document.querySelector('.skip-link').textContent=en?'Skip to atlas':'跳到地图';
      document.querySelector('.site-nav').setAttribute('aria-label',en?'Main navigation':'主导航');
      document.querySelector('.language-switch').setAttribute('aria-label',en?'Language':'语言');
      document.querySelector('.hero-visual').setAttribute('aria-label',en?'Selected records':'履历选读');
      document.title = en ? 'Power in Motion — A Digital Atlas of Modern China' : '权力迁徙图 · 中国近现代政治人物地图';
      document.querySelectorAll('button[data-lang]').forEach(button=>{button.classList.toggle('active',button.dataset.lang===state.lang);button.setAttribute('aria-pressed',String(button.dataset.lang===state.lang));});
      const allEvidence = evidenceCounts(people.flatMap(person=>person.placeLeads));
      labelText('topStatus',en ? `Research collection · ${atlasData.meta?.asOf || '2026-10-05'} · ${quality.people} people · ${allEvidence.supported} sourced events` : `研究样本 · ${atlasData.meta?.asOf || '2026-10-05'} · ${quality.people} 位人物 · ${allEvidence.supported} 条有来源事件`);
      document.querySelector('.brand-wordmark').innerHTML=en?'Power in Motion <span class="cn-note" lang="zh-CN">权力迁徙图</span>':'权力迁徙图 <span class="cn-note" lang="en">Power in Motion</span>';
      document.querySelector('.brand-name').href=`#?lang=${state.lang}`;
      document.querySelector('.brand-name').setAttribute('aria-label',en?'Power in Motion — Home':'权力迁徙图 — 返回首页');
      document.querySelector('.cover-art img').alt=en?
        'Cover illustration of a red paper boat folded from a map on a moonlit sea.':
        '封面插画，一张地图折成的红色纸船漂在月光下的海面。';
      labelText('heroEyebrow',en?'A political atlas of modern China':'中国近现代政治人物图谱');
      document.getElementById('hero-title').innerHTML=en?'<em>Beyond</em> birthplace':'不止于出生地';
      document.getElementById('heroDek').innerHTML=en?
        'Sun Yat-sen was born in Xiangshan. He studied in Honolulu in 1879. Fifteen years later, he founded the Revive China Society there.':
        '<span>孙中山生于广东香山。</span><span>1879 年，他赴檀香山求学。</span><span>十五年后，他在这里创立了兴中会。</span>';
      labelText('enterAtlas',en?'Explore the atlas':'进入地图');
      labelText('atlas-title',en?'Explore the atlas':'人物地图');
      document.querySelector('.section-intro > p').textContent=en?
        `Select a person or a place. The five periods overlap. Filtering the map keeps the selected biography open.`:
        '从人物或地点开始。五个时期可以重叠，调整地图筛选时会保留当前人物的档案。';
      labelText('modeLabel',en?'Viewing mode':'查看模式',document.querySelector('.mode-switch')?.previousElementSibling);
      labelText('periodsLabel',en?'Periods':'历史时期',periodList.previousElementSibling);
      labelText('layersLabel',en?'Event type':'事件类型',layerList.previousElementSibling);
      labelText('peopleLabel',en?'Name index':'人名索引');
      labelText('indexKeys',en?'↑ ↓ Move · Enter selects':'↑ ↓ 浏览 · 回车选择');
      if(roleGuide.dataset.lang!==state.lang){
        roleGuide.dataset.lang=state.lang;
        labelText('roleGuideLabel',en?'A / B / C · Role categories':'A / B / C · 角色分组说明');
        const note=en?tiers.paragraphsEn[0]:tiers.paragraphsZh[0];
        document.getElementById('roleDefinitions').innerHTML=`<p>${escapeHTML(note)}</p>
          <dl>${['A','B','C','A/B','—'].map(code=>`<dt>${code}</dt><dd>${escapeHTML(roleMeaning(code))}</dd>`).join('')}</dl>`;
      }
      labelText('filterToggle',en?'People & filters':'人物与筛选');
      document.querySelector('.mode-switch').setAttribute('aria-label',en?'Viewing mode':'查看模式');
      document.querySelector('[data-mode="guided"]').textContent=en?'Focus on one life':'聚焦一位人物';
      document.querySelector('[data-mode="explore"]').textContent=en?'Explore shared places':'探索共同地点';
      coverageFilter.textContent=en?'Sourced events only':'仅显示有来源事件';
      coverageFilter.setAttribute('aria-pressed',String(state.verifiedOnly));coverageFilter.classList.toggle('active',state.verifiedOnly);
      personSearch.placeholder=en?'Name, role or entity':'姓名、角色或政治实体';
      personSearch.setAttribute('aria-label',en?'Search the name index by name, role or entity':'在人名索引中搜索姓名、角色或政治实体');
      document.querySelector('.map-panel').setAttribute('aria-label',en?'Map of biographical places':'人物履历地点图');
      document.querySelector('.map-key').setAttribute('aria-label',en?'Location legend':'地点图例');
      const legendGroups=new Map();eventLayers.forEach(layer=>{if(!legendGroups.has(layer.marker))legendGroups.set(layer.marker,[]);legendGroups.get(layer.marker).push(layer[en?'en':'zh']);});
      document.querySelector('.map-key').innerHTML=[...legendGroups].map(([kind,labels])=>`<div class="key-row"><span class="key-mark ${kind}"></span>${escapeHTML(labels.join(' · '))}</div>`).join('')+`<div class="key-row" id="leadKey"><span class="key-mark ghost"></span>${en?'Unreviewed lead':'待核线索'}</div>`;
      document.querySelector('.timeline-head span').textContent=en?'Overlapping periods':'重叠时期';
      document.querySelector('#discovery h3').textContent=en?'What does a line on the map mean?':'地图上的连线是什么意思？';
      document.getElementById('pathExplanation').textContent=en?
        'A line connects two dated records of a person’s presence. It shows their order in time. It cannot tell us the route taken between them. A jurisdiction or an ancestral place alone cannot establish a visit.':
        '连线连接两条有明确先后、且有据可查的本人到场记录。它表示时间顺序，不能还原实际行程。仅凭任职辖区或籍贯，也不能认定本人到过当地。';
      document.getElementById('collectionNote').textContent=en?
        `The ${quality.people} biographies include ${allEvidence.supported.toLocaleString('en')} sourced events. Of these, ${allEvidence.single} cite one source URL and ${allEvidence.multiple} cite several. Multiple URLs do not guarantee independent corroboration. The sample cannot represent all political figures.`:
        `${quality.people} 份人物档案收录 ${allEvidence.supported.toLocaleString('en')} 条有来源事件，其中 ${allEvidence.single} 条引用单一来源网址，${allEvidence.multiple} 条引用多个网址。多个网址不等于独立交叉核验。样本也不能代表全部政治人物。`;
      const links=[
        ['findings/synthesis','Beyond birthplace','不止于出生地'],
        ['method/paths','How the lines are drawn','连线规则'],
        ['method/sources','Source coverage','来源覆盖'],
        ['method/scope','Who is included','人物纳入标准']
      ];
      document.getElementById('readingLinks').innerHTML=links.map(([route,title,zh])=>
        `<a id="reading-${route.split('/')[1]}" href="#${route}?lang=${state.lang}">${en?title:zh} <span aria-hidden="true">→</span></a>`).join('');
      document.querySelector('footer span:first-child').textContent=en?'Power in Motion / 权力迁徙图 · Research edition':'权力迁徙图 / Power in Motion · 研究版';
      document.querySelector('footer span:last-child').textContent=en?'Digital humanities · history × geography × evidence':'数字人文 · 历史 × 地理 × 证据';
      renderHeroRecord();
    }
    function selectPeriod(id,showMap=false){
      state.period=id;state.timeScope='period';state.placeKey=null;
      syncUI();
      if(showMap)window.atlasScrollMap();
    }
    function renderPeriods() {
      periodList.innerHTML=periods.map(period=>`<button class="${state.period===period.id?'active':''}" data-period="${period.id}" data-focus-key="period-${period.id}" aria-pressed="${state.period===period.id}">${escapeHTML(periodLabel(period))}<span class="period-range">${period.range}</span></button>`).join('');
      periodList.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>selectPeriod(button.dataset.period)));
      const track=document.getElementById('timelineTrack');
      track.innerHTML=periods.slice(1).map(period=>`<button class="timeline-segment ${state.period===period.id?'active':''}" data-period="${period.id}" data-focus-key="timeline-${period.id}" aria-pressed="${state.period===period.id}"><span>${escapeHTML(periodLabel(period))}</span><small>${period.range}</small></button>`).join('');
      track.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>selectPeriod(button.dataset.period,true)));
      let controls=document.getElementById('timeScopeControls');
      if(!controls){controls=document.createElement('div');controls.id='timeScopeControls';periodList.insertAdjacentElement('afterend',controls);}
      const en=state.lang==='en';controls.hidden=state.period==='all';
      controls.innerHTML=`<div class="scope-switch" role="group" aria-label="${en?'Event time scope':'事件时间范围'}"><button type="button" data-scope="period" data-focus-key="scope-period" aria-pressed="${state.timeScope==='period'}">${en?'In this period':'本时期事件'}</button><button type="button" data-scope="life" data-focus-key="scope-life" aria-pressed="${state.timeScope==='life'}">${en?'Full lives':'完整生平'}</button></div><p class="scope-note">${en?(state.timeScope==='period'?'The map shows dated events intersecting this period. Undated records remain in the full biography.':'The map shows complete lives of people associated with this period, including events outside it.'):(state.timeScope==='period'?'地图仅显示日期与本时期相交的事件。日期不明的记录保留在完整档案中。':'地图显示与本时期相关人物的完整生平，包含时期以外的事件。')}</p>`;
      const note=periodNote(selectedPerson());
      if(note)controls.insertAdjacentHTML('afterbegin',`<div class="scope-person"><strong>${escapeHTML(displayName(selectedPerson()))}</strong>${escapeHTML(note)} <button type="button" data-clear-period>${en?'All periods':'回到全时期'}</button></div>`);
      controls.querySelector('[data-clear-period]')?.addEventListener('click',()=>{
        selectPeriod('all');
        periodList.querySelector('[data-period="all"]').focus();
      });
      controls.querySelectorAll('[data-scope]').forEach(button=>button.addEventListener('click',()=>{state.timeScope=button.dataset.scope;state.placeKey=null;syncUI();}));
    }
    function renderLayers() {
      const all={id:'all',en:'All event types',zh:'全部事件类型'};
      layerList.innerHTML=[all,...eventLayers].map(({id,marker,en,zh})=>
        `<button class="${state.layer===id?'active':''}" data-layer="${id}" data-focus-key="layer-${id}" aria-pressed="${state.layer===id}">
          ${marker?`<span class="key-mark ${marker}" aria-hidden="true"></span>`:''}${state.lang==='en'?en:zh}</button>`).join('');
      layerList.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{state.layer=button.dataset.layer;state.placeKey=null;syncUI();}));
    }
    // Keep the definitions in Method as the single source for assigned roles.
    function roleMeaning(code) {
      const en=state.lang==='en';
      if(code==='A/B')return en?'Mixed category. Counted as unresolved in the coverage table.':'混合分组。样本覆盖表将其计入“未定”。';
      if(code==='—')return en?'No category assigned.':'尚未分组。';
      return (en?tiers.bulletsEn:tiers.bulletsZh).find(text=>text.startsWith(code+(en?' — ':'：')))?.replace(/^[ABC](?: — |：)/,'') || '';
    }
    function renderPeopleList() {
      const list=currentPeople(),en=state.lang==='en';
      const count=document.getElementById('peopleCount');
      const status=en?`${list.length} of ${quality.people}`:`${list.length} / ${quality.people} 人`;
      if(count.textContent!==status)count.textContent=status;
      const term=state.search.toLowerCase();
      const noMatch=en?'No matches. Try a shorter name or check the period.':'没有匹配的人物。试试部分姓名，或检查所选时期。';
      miniList.innerHTML=list.length?list.map(person=>{
        const selected=person.id===state.selectedId;
        const inText=term&&![person.nameEn,person.nameZh].some(name=>name?.toLowerCase().includes(term));
        return `<button type="button" class="mini-person${selected?' active':''}" data-person="${person.id}" data-focus-key="person-${person.id}" aria-pressed="${selected}" tabindex="-1">
          <span class="index-name">${escapeHTML(displayName(person))}</span>
          <span class="index-role"><span class="sr-only">${en?'Role category ':'角色分组 '}</span>${escapeHTML(person.layer)}${person.layer==='—'?`<span class="sr-only">${roleMeaning(person.layer)}</span>`:''}</span>
          <span class="index-alt" lang="${en?'zh-CN':'en'}">${escapeHTML(secondaryName(person))}</span>
          <span class="index-years">${escapeHTML(lifeDates(person))}</span>
          ${inText?`<small class="index-mention">${en?'Match in profile':'档案内容匹配'}</small>`:''}
        </button>`;
      }).join(''):`<span class="mini-empty">${noMatch}</span>`;
    }
    // The index is one keyboard stop. Moving focus never selects a biography.
    function focusIndexRow(row) {
      if(!row)return;
      const previous=miniList.querySelector('[tabindex="0"]');
      if(previous)previous.tabIndex=-1;
      row.tabIndex=0;
      row.focus({preventScroll:true});
      revealIndexRow(row);
      const bounds=row.getBoundingClientRect();
      if(bounds.top<atlasTopOffset()||bounds.bottom>innerHeight-10)
        row.scrollIntoView({block:'center',behavior:'instant'});
    }
    function revealIndexRow(row) {
      if(!row||!miniList.clientHeight)return;
      const item=row.getBoundingClientRect(),top=miniList.getBoundingClientRect().top+miniList.clientTop;
      if(item.top<top)miniList.scrollTop+=item.top-top;
      else if(item.bottom>top+miniList.clientHeight)miniList.scrollTop+=item.bottom-top-miniList.clientHeight;
    }
    // Loading a different script can change the height of a preceding name.
    // Follow the same row through that reflow, unless the reader has moved.
    function keepIndexPosition(row,offset=0) {
      if(!row||!miniList.clientHeight)return;
      const align=()=>{miniList.scrollTop+=row.getBoundingClientRect().top-miniList.getBoundingClientRect().top-miniList.clientTop-offset;};
      align();
      const scroll=miniList.scrollTop;
      document.fonts.ready.then(()=>{
        if(row.isConnected&&miniList.clientHeight&&Math.abs(miniList.scrollTop-scroll)<1)align();
      });
    }
    miniList.addEventListener('keydown',event=>{
      const row=event.target.closest('[data-person]');
      if(!row||event.altKey||event.ctrlKey||event.metaKey||event.isComposing||event.keyCode===229)return;
      const directions={ArrowUp:row.previousElementSibling,ArrowDown:row.nextElementSibling,Home:miniList.firstElementChild,End:miniList.lastElementChild};
      if(!Object.hasOwn(directions,event.key))return;
      event.preventDefault();
      focusIndexRow(directions[event.key]);
    });
    miniList.addEventListener('click',event=>{
      const row=event.target.closest('[data-person]');
      if(!row)return;
      state.selectedId=row.dataset.person;state.placeKey=null;syncUI();
      if(compactFilters.matches){disclosure.open=false;window.atlasScrollMap();}
    });
    function renderEvent(item) {
      const en = state.lang === 'en';
      const verified = isVerified(item);
      const date = eventYear(item) === null ? (en ? 'Date not established' : '日期未核定') : ((en ? item.dateTextEn : item.dateTextZh) || item.dateText || String(eventYear(item)));
      const title = (en ? item.titleEn : item.titleZh) || item.placeText || item.raw || mapPlaceLabel(item.place);
      const refs = verified ? uniqueEventSources(item) : [];
      const countLabel = en ? `${refs.length} cited source${refs.length===1?'':'s'}` : `${refs.length} 条引用来源`;
      const links = refs.map((ref,index)=>`<div><span class="source-number">${String(index+1).padStart(2,'0')}</span>${originalLink(ref,'source-title')}</div>`).join('');
      const evidence = refs.length ? `<details class="event-evidence">
        <summary><span>${en?'View evidence':'查看依据'}</span><small>${countLabel}</small></summary>
        <div class="event-evidence-meta">${evidenceMeta(item).map(value => `<span>${escapeHTML(value)}</span>`).join('')}</div>
        <div class="event-source-locator">${sourceLocatorCards(item,refs)}</div></details>
        <div class="event-sources">${links}</div>` : '';
      const place = (en?item.placeEn:item.placeText) || item.placeText || '';
      const limited = ['jurisdiction','ancestral_origin','organizational_affiliation'].includes(item.spatialRelation);
      const detail = limited ? spatialLabel(item) : pathNote(item);
      const unavailable = verified && !verifiedEvents({placeLeads:[item]}).length ? (en ? 'Excluded from route connections.' : '不参与路径连线。') : '';
      const description = verified ? [place,detail].filter(Boolean).join(' · ') : (en?'Event details awaiting source review.':'事件细节待逐项核验。');
      return `<div id="event-${escapeHTML(item.id)}" class="path-item ${pathClass(item.type)} ${verified?'verified-event':'pending-event'}">
        <small class="event-date"><span>${escapeHTML(date)}</span> <span>${escapeHTML(pathLabel(item))}</span></small>
        <strong>${escapeHTML(title)}</strong><span>${escapeHTML(description)} ${escapeHTML(unavailable)}</span>${evidence}</div>`;
    }

    // Keep the portrait outside source counts and the event list. The map
    // thumbnail and the selected profile share one file and reserve their space.
    function portraitFigure(person, en) {
      const entry=portraitIndex[person.id];
      const lang=en?'en':'zh';
      const label=entry.caption[lang];
      const license=entry.license==='Public domain'&&!en?'公有领域':entry.license;
      const terms=(!en&&entry.licenseUrlZh)||entry.licenseUrl;
      const extra=entry.furtherReading;
      const link=(href,text,kind,external=false)=>`<a class="${kind}" href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(text)}${external?' <span aria-hidden="true">↗</span>':''}</a>`;
      return `<figure class="profile-portrait">
        <img loading="lazy" decoding="async" src="${escapeHTML(entry.file)}" width="${entry.width}" height="${entry.height}" style="--portrait-ratio:${entry.width / entry.height}" alt="${escapeHTML(displayName(person)+' · '+label)}">
        <figcaption>
          <span class="portrait-kind">${escapeHTML(label)}</span>
          <span class="portrait-credit">${escapeHTML(entry.credit[lang])}</span>
          <span class="portrait-links">
            <a class="portrait-source" href="${escapeHTML(entry.source)}" title="${escapeHTML(entry.title)}" target="_blank" rel="noopener noreferrer">${en?'Image source':'图像出处'} <span aria-hidden="true">↗</span></a>
            <span>${terms?link(terms,license,'portrait-license'):escapeHTML(license)}</span>
          </span>
          ${extra?link(extra.url,extra.label[lang],'portrait-reading',true):''}
        </figcaption>
      </figure>`;
    }


    function renderDossier() {
      const person=selectedPerson(); const en=state.lang==='en';
      if(!person){dossier.innerHTML=en?'<div class="empty-dossier"><strong>Select a person</strong><span>Open a profile from the map or the people list.</span></div>':'<div class="empty-dossier"><strong>选择一位人物</strong><span>从地图或左侧人物列表进入档案。</span></div>';return;}
      const refs=[...new Map([...(person.sourceRefs||[]), ...person.placeLeads.flatMap(item=>item.sourceRefs||[])].map(sourceRecord).filter(Boolean).map(ref=>[ref.url,ref])).values()];
      const claims=(person.claims||[]).filter(claim=>claim.textEn||claim.textZh);
      const placeLeads=person.placeLeads||[];
      const entityText=(en ? person.politicalEntitiesEn : person.politicalEntitiesZh)?.length ? (en ? person.politicalEntitiesEn : person.politicalEntitiesZh).join(' · ') : (person.entities||[]).length?person.entities.join(' · '):(person.coverage?`${en?'Coverage scope':'覆盖范围'}: ${person.coverage}`:(en?'Entity pending':'政治实体待核'));
      const status=en ? `Collection reviewed · ${atlasData.meta?.asOf || '2026-10-05'}` : `样本整理日 · ${atlasData.meta?.asOf || '2026-10-05'}`;
      const periodText=periods.filter(period=>person.periods.includes(period.id)).map(periodLabel).join(en?', ':'、')||'—';
      const sourceScope=ref=>!en&&ref.scope==='Event-level historical evidence'?'事件级史料':ref.scope;
      const sourceHtml=refs.length?refs.map(ref=>`<li><a href="${escapeHTML(ref.url||'#')}" target="_blank" rel="noreferrer">${escapeHTML(originalTitle(ref))}</a><span>${escapeHTML(sourceTierText(ref))} ${ref.scope?`· ${escapeHTML(sourceScope(ref))}`:''}</span></li>`).join(''):`<li>${en?'No normalized source link attached yet.':'尚未挂接规范化来源链接。'}</li>`;
      const claimHtml=`<p>${escapeHTML(en ? (person.summaryEn || person.claim) : (person.summaryZh || person.claimZh))}</p>`;
      const fieldSources=key=>(person.fieldEvidence?.[key] || []).map(sid=>sourceRecord({sourceId:sid})).filter(ref=>ref?.url).map((ref,i)=>`<a href="${escapeHTML(ref.url)}" target="_blank" rel="noopener noreferrer" aria-label="${i+1} · ${escapeHTML(originalTitle(ref))}" title="${escapeHTML(originalTitle(ref))}">[${i+1}]</a>`).join(' ');
      const lifeStatus=person.lifeStatus==='living_as_of_source' ? (en?'Living at source date':'来源时点在世') : (en?'Unestablished':'尚未核定');
      const asOf=person.statusAsOf?`<time>${escapeHTML(person.statusAsOf)}</time>`:'';
      const statusLabel=person.deathDate?(en?'Died':'逝世日期'):(en?'Status':'状态')+(asOf?' · '+asOf:'');
      const lifeHtml=`<div class="life-facts">
        <div><small>${en?'Born':'出生日期'}</small><strong>${escapeHTML(person.birthDate || (en?'Unestablished':'尚未核定'))}</strong>${fieldSources('birthDate')}</div>
        <div><small>${statusLabel}</small><strong>${escapeHTML(person.deathDate || lifeStatus)}</strong>${fieldSources(person.deathDate?'deathDate':'lifeStatus')}</div>
      </div><p class="status-note">${escapeHTML(en?person.statusNoteEn:person.statusNoteZh)}${person.deathDate&&asOf ? ` ${en?'Status as of':'状态截至'} ${asOf}` : ''}</p>`;
      const gapsHtml=person.gaps?.length ? `<details class="profile-gaps"><summary>${en?'Research gaps & source conflicts':'缺证与史料分歧'} <span>${person.gaps.length}</span></summary>${person.gaps.map(gap=>`<p>${escapeHTML(en?gap.reasonEn:gap.reasonZh)}</p>`).join('')}</details>` : `<p class="coverage-note">${en?'No unresolved issue was logged in this review. This does not establish an exhaustive biography.':'本轮未登记未决项；这不等于已穷尽全部生平史料。'}</p>`;
      const claimEvidenceHtml=claims.length?claims.map(claim=>{ const claimText=en?(claim.textEn||claim.textZh):(claim.textZh||claim.textEn); const sourceCount=(claim.sourceRefs||[]).length; return `<div class="claim-evidence"><p>${escapeHTML(claimText||'—')}</p><span>${(en?'Summary based on cited events':'依据已列来源整理的概述')} · ${sourceCount} ${en?'linked sources':'条关联来源'}</span></div>`; }).join(''):`<div class="claim-evidence"><p>${en?'No structured claim has been entered yet.':'尚未录入结构化主张。'}</p></div>`;
      const evidence = evidenceCounts(placeLeads);
      const verified = placeLeads.filter(isVerified).sort((a,b)=>(eventYear(a) ?? 9999)-(eventYear(b) ?? 9999));
      const pending = placeLeads.filter(item=>!isVerified(item));
      const leadHtml = verified.length ? verified.map(renderEvent).join('') : `<div class="empty-path">${en?'The profile is indexed. Its event-level evidence is still under review.':'人物已收入索引，事件级证据仍在核验中。'}</div>`;
      const pendingHtml = pending.length ? `<details class="pending-details"><summary>${en?'Leads awaiting review':'待核验线索'} <span>${pending.length}</span></summary><div class="path-list">${pending.map(renderEvent).join('')}</div></details>` : '';
      const noteValue=en?(person.notesEn||person.notes||person.uncertainty||''):(person.notesZh||person.notes||person.uncertainty||'');
      const notes=(Array.isArray(noteValue)?noteValue.join(' · '):String(noteValue)).trim();
      const scope=periodNote(person);
      dossier.innerHTML=`<div class="record-context" id="recordContext">
        <h3 id="profileHeading">${escapeHTML(displayName(person))}<small lang="${en?'zh-CN':'en'}">${escapeHTML(secondaryName(person))}</small></h3>
        <button class="profile-map-return" data-back-map type="button">${en?'↑ Back to map':'↑ 返回地图'}</button></div>
        ${scope?`<p class="profile-scope">${escapeHTML(scope)}${en?' The full biography follows.':'下方为完整生平。'}</p>`:''}
        <div class="profile-spread">
          ${portraitFigure(person,en)}
          <div class="profile-intro">
            ${lifeHtml}
            <div class="record-jumps">
              <button type="button" data-record-jump="chronology" aria-controls="chronology">${en?'Chronology':'有来源履历'} · ${verified.length} <span aria-hidden="true">↓</span></button>
              <button type="button" data-record-jump="profileSources" aria-controls="profileSources">${en?'Sources & uncertainty':'来源与不确定性'} <span aria-hidden="true">↓</span></button>
            </div>
            <div class="record-summary">${claimHtml}</div>
          </div>
          <div class="profile-index">
            <div class="meta-grid">
              <div class="meta-item"><small>${en?'Roles':'人物角色'}</small><span>${escapeHTML((en?(person.rolesEn||[]):(person.roleLabelsZh||person.roles||[])).join(en?', ':'、'))}</span></div>
              <div class="meta-item"><small>${en?'Political entity':'政治实体'}</small><span>${escapeHTML(entityText)}</span></div>
              <div class="meta-item"><small>${en?'Periods':'时期'}</small><span>${escapeHTML(periodText)}</span></div>
              <div class="meta-item profile-role"><small>${en?'Role category':'角色分组'}</small><strong>${escapeHTML(person.layer)}</strong> ${escapeHTML(roleMeaning(person.layer))}</div>
              <div class="meta-item"><small>${en?'Record status':'记录状态'}</small><span>${en?'Sources linked with evidence limits':'已关联来源，保留证据边界'}</span><span class="dossier-badge">${escapeHTML(status)}</span></div>
            </div>
          </div>
        </div>
        <div class="info-section"><h4 class="info-label">${en?'Education & early career':'教育与早期经历'}</h4><p>${escapeHTML(en?person.educationSummaryEn:person.educationSummaryZh)}</p></div>
        <div class="info-section"><h4 class="info-label">${en?'Why this record is included':'纳入理由'}</h4><p>${escapeHTML(en?person.inclusionBasisEn:person.inclusionBasisZh)}</p></div>
        
        <div class="path-block">
          <div class="path-title"><h4 id="chronology" tabindex="-1">${en?'Sourced chronology':'有来源履历'}</h4><span>${verified.length} ${en?'events':'条事件'}</span></div>
          <p class="evidence-strength">
            <span><b>${evidence.single}</b> ${en?'with one URL':'条引用一个网址'}</span>
            <span><b>${evidence.multiple}</b> ${en?'with 2+ URLs':'条引用多个网址'}</span>
            <span><b>${pending.length}</b> ${en?(pending.length===1?'unresolved lead':'unresolved leads'):'条未决线索'}</span>
          </p>
          <p class="record-scope-note">${en?'The chronology covers major life stages across all recorded years, regardless of map filters. Each entry retains its evidence limits. Multiple URLs alone do not establish independent corroboration.':'年表涵盖主要人生阶段，保留全部已录入年份，不受地图筛选限制。各项保留证据边界。多个链接不自动构成独立交叉核验。'}</p>
          <div class="path-list">${leadHtml}</div>${pendingHtml}${gapsHtml}</div>
        <details class="evidence-details" id="profileSources"><summary id="sourceSummary">${en?'Sources & uncertainty':'来源与不确定性'} <span>${refs.length} ${en?'sources':'个来源'}</span></summary><div class="claim-evidence-list"><div class="info-label">${en?'CLAIM EVIDENCE':'主张证据'}</div>${claimEvidenceHtml}</div><ul class="source-list">${sourceHtml}</ul>${notes?`<div class="uncertainty-note"><strong>${en?'Original notes / uncertainty':'原始备注 / 不确定性'}</strong><p>${escapeHTML(notes)}</p></div>`:''}</details>`;
    }
    dossier.addEventListener('click',event=>{
      const button=event.target.closest('[data-record-jump]');
      if(!button)return;
      const target=document.getElementById(button.dataset.recordJump);
      if(target.tagName==='DETAILS'){
        target.open=true;
        scrollToElement(target.querySelector('summary'));
      }else scrollToElement(target);
    });
    // Geographic reference points are independent of evidence and the original
    // schematic layout. Only an explicit, sourced presence with city-level
    // precision is drawn. Relationships outside the frame remain in the index.
    function hasReference(item){
      return isVerified(item) && item.spatialRelation==='documented_presence'
        && item.coordinateStatus==='schematic_city' && item.coordinatePrecision==='city'
        && supportedRefs(item).length>0 && !!placeReferences.places[item.place];
    }
    function mapFrame(){
      const svg=document.getElementById('mapSvg');
      const schematic=state.frame==='schematic', en=state.lang==='en';
      svg.dataset.projection=state.frame;
      svg.querySelectorAll('[data-frame]').forEach(node=>node.style.display=node.dataset.frame===state.frame?'':'none');
      const frame=svg.querySelector(`[data-frame="${state.frame}"]`).dataset;
      const height=Number(frame.height);
      svg.setAttribute('viewBox',`0 0 900 ${height}`);
      svg.style.aspectRatio=`900 / ${height}`;
      document.getElementById('mapFrames').setAttribute('aria-label',en?'Map view':'地图视图');
      const names={east:['East Asia','东亚'], world:['World','世界'], schematic:['Schematic','示意图']};
      document.querySelectorAll('[data-map-frame]').forEach(button=>{
        const key=button.dataset.mapFrame;
        button.setAttribute('aria-pressed',String(key===state.frame));
        button.textContent=names[key][en?0:1];
      });
      if(schematic)return places;
      const west=Number(frame.west), north=Number(frame.north), scale=900/(Number(frame.east)-west);
      const vertical=scale/Math.cos(Number(frame.parallel)*Math.PI/180);
      const projected={};
      for(const [key,p] of Object.entries(placeReferences.places)){
        const x=(p.lon+(p.lon<west?360:0)-west)*scale;
        const y=(north-p.lat)*vertical;
        if(x>=0&&x<=900&&y>=0&&y<=height)projected[key]={x,y};
      }
      return projected;
    }
    function placeReferenceNote(key,entries){
      const p=placeReferences.places[key], en=state.lang==='en';
      const marked=entries.filter(({item})=>hasReference(item)).length;
      if(!marked||!p)return `<p class="place-reference">${en?
        'No point in the geographic views. These records are available in the schematic and in the index.':
        '这些记录保留在示意图和地点索引中，未在地理视图单独落点。'}</p>`;
      const label=p.type.startsWith('ADM')?(en?'Area reference':'县区参考点'):
        p.type.startsWith('MT')?(en?'Terrain reference':'山地参考点'):(en?'Locality reference':'城镇参考点');
      const info=en?`${marked} of ${entries.length} ${entries.length===1?'record meets':'records meet'} the map criteria. The point identifies a locality, not an event address.`:
        `本地 ${entries.length} 条记录中有 ${marked} 条符合地理图条件。此点仅用于辨认方位，不代表事件发生的具体地址。`;
      return `<p class="place-reference">${label} · <a href="https://www.geonames.org/${p.id}/" target="_blank" rel="noopener noreferrer">GeoNames · ${escapeHTML(p.name)} ↗</a><span>${info}</span></p>`;
    }
    function showMapContext(dots,visible,openPlace){
      const en=state.lang==='en';
      const aside=document.getElementById('otherPlaces');
      aside.replaceChildren();
      aside.hidden=true;
      if(state.frame==='schematic')return;
      const other=[], outside=[];
      for(const [key,entries] of dots){
        const selection=entries.filter(entry=>entry.person.id===state.selectedId);
        if(!selection.length||visible.get(key)?.some(e=>e.person.id===state.selectedId))continue;
        (selection.some(entry=>hasReference(entry.item))?outside:other).push(key);
      }
      for(const keys of [outside,other]){
        if(!keys.length)continue;
        const line=document.createElement('div');
        const label=document.createElement('span');
        label.textContent=keys===outside?(en?'Beyond the frame':'图幅之外'):(en?'Schematic only':'仅见于示意图');
        line.appendChild(label);
        keys.forEach(key=>{
          const button=document.createElement('button');
          button.type='button';
          button.dataset.place=key;
          button.dataset.focusKey='other-'+key;
          button.setAttribute('aria-controls','placeDetails');
          button.setAttribute('aria-expanded',String(key===state.placeKey));
          button.textContent=mapPlaceLabel(key)+' ↗';
          button.addEventListener('click',()=>openPlace(key));
          line.appendChild(button);
        });
        aside.appendChild(line);
        aside.hidden=false;
      }
    }
    function updateFrame(frame){
      if(state.frame===frame)return;
      state.frame=frame;
      renderMap();
      window.atlasFrameChange?.();
    }


    // An inset uses the same projected points and coastline. It only appears
    // for a tight group of selected places and never displaces a map point.
    function localInset(entries,unit,openPlace,emphasize){
      const mount=document.getElementById('localInset');
      const en=state.lang==='en', ns=labelLayer.namespaceURI;
      mount.replaceChildren();
      mount.hidden=true;
      if(state.frame!=='east')return;
      const active=entries.filter(p=>p.selected);
      let group=[];
      for(const a of active){
        const near=active.filter(b=>Math.hypot(a.point.x-b.point.x,a.point.y-b.point.y)<Math.max(25,13*unit));
        if(near.length>group.length)group=near;
      }
      if(group.length<2)return;
      const isDelta=group.every(e=>['hongkong','macau','guangzhou','xiangshan','shenzhen','zhuhai','foshan','huiyang','hengqin','humen','xinhuichakeng'].includes(e.key));
      if(!isDelta)return;
      const left=447,top=432,w=73,h=41;
      const art=document.createElementNS(ns,'svg');
      art.setAttribute('viewBox',`${left} ${top} ${w} ${h}`);
      art.setAttribute('aria-hidden','true');
      art.setAttribute('focusable','false');
      const coast=document.createElementNS(ns,'use');
      coast.setAttribute('href','#estuaryShore');art.appendChild(coast);
      const anchors={
        guangzhou:[-4,-3],xiangshan:[-6,0],macau:[-5,4.5],hongkong:[4.6,2.3],
        shenzhen:[5,-3],foshan:[-4,1.2],zhuhai:[-6,3],hengqin:[-4,4],
        humen:[6,-4],xinhuichakeng:[-4,-2],huiyang:[-3,-4]
      };
      const title=document.createElement('span');
      title.textContent=en?'Pearl River Delta':'珠江三角洲';
      mount.append(title,art);
      mount.hidden=false;
      const box=[];
      const keys=new Set();
      for(const e of active){
        if(!Object.hasOwn(anchors,e.key))continue;
        const {x,y}=e.point;
        if(x<left||x>left+w||y<top||y>top+h)continue;
        const group=document.createElementNS(ns,'g');
        group.dataset.insetPlace=e.key;
        const point=e.circle.cloneNode();
        point.setAttribute('r','1.22');
        point.classList.add('inset-dot');
        const name=document.createElementNS(ns,'text');
        const [dx,dy]=anchors[e.key];
        name.textContent=!en&&e.key==='xiangshan'?'香山':e.name;
        name.setAttribute('text-anchor',dx>0?'start':'end');
        name.setAttribute('x',x+dx);name.setAttribute('y',y+dy);
        const leader=document.createElementNS(ns,'path');
        leader.setAttribute('class','label-leader');
        leader.setAttribute('d',`M${x} ${y} L${x+dx} ${y+dy}`);
        group.append(leader,point,name);art.appendChild(group);
        const bounds=name.getBBox();
        if(bounds.x<left||bounds.x+bounds.width>left+w||bounds.y<top||bounds.y+bounds.height>top+h||
          box.some(b=>bounds.x<b.x+b.width+1&&bounds.x+bounds.width+1>b.x&&bounds.y<b.y+b.height+.6&&bounds.y+bounds.height+.6>b.y)){
          mount.hidden=true;mount.replaceChildren();return;
        }
        box.push(bounds);
        keys.add(e.key);
        e.insetLabel=name;
        group.addEventListener('click',()=>openPlace(e.key));
        group.addEventListener('pointerenter',()=>emphasize(e));
        group.addEventListener('pointerleave',()=>emphasize(null));
      }
      if(keys.size<2){mount.hidden=true;mount.replaceChildren();return;}
      // On narrow maps, label the cluster in its enlarged view. Leave every
      // point, keyboard target and the index in the original frame.
      if(unit>1.25&&active.length>keys.size){
        const frame=document.createElementNS(ns,'rect');
        for(const [k,v] of Object.entries({x:left,y:top,width:w,height:h}))frame.setAttribute(k,v);
        frame.setAttribute('class','inset-extent');
        frame.setAttribute('aria-hidden','true');
        labelLayer.appendChild(frame);
        return keys;
      }
    }

    function drawPlaceLabels(entries,unit,openPlace,emphasize,insetKeys){
      const ns=labelLayer.namespaceURI;
      const size=Math.max(13,13*unit);
      const height=labelLayer.ownerSVGElement.viewBox.baseVal.height;
      const occupied=[];
      const reserved=labelLayer.ownerSVGElement;
      const transform=reserved.getScreenCTM();
      const scaleBox=document.getElementById('mapScale').getBoundingClientRect();
      if(transform&&scaleBox.width)occupied.push({x:(scaleBox.x-transform.e)*unit,y:(scaleBox.y-transform.f)*unit,w:scaleBox.width*unit,h:scaleBox.height*unit});
      const overlap=(a,b,pad=0)=>a.x<b.x+b.w+pad&&a.x+a.w+pad>b.x&&a.y<b.y+b.h+pad&&a.y+a.h+pad>b.y;
      const inset=reserved.querySelector('.inset-extent');
      if(inset){
        const {x,y,width,height}=inset.getBBox();
        occupied.push({x,y,w:width,h:height});
      }
      const contextOnly=!entries.some(e=>e.selected);
      const protectedPoints=entries.filter(e=>e.selected||contextOnly).map(({point})=>({
        x:point.x-7*unit,y:point.y-7*unit,w:14*unit,h:14*unit
      }));
      const visible=entries.filter(e=>!insetKeys?.has(e.key)&&(e.selected||state.mode==='explore'||contextOnly))
        .sort((a,b)=>Number(b.selected)-Number(a.selected));
      for(const entry of visible){
        const label=document.createElementNS(ns,'text');
        label.setAttribute('class',`place-label ${entry.evidence} ${entry.selected?'selected-label':''}`);
        label.setAttribute('aria-hidden','true');
        label.style.fontSize=`${size}px`;
        label.style.strokeWidth=`${3.4*unit}px`;
        label.dataset.labelPlace=entry.key;
        label.textContent=state.lang==='zh'&&entry.key==='xiangshan'?'香山':entry.name;
        labelLayer.appendChild(label);
        entry.label=label;
      }
      for(const entry of visible)entry.width=entry.label.getComputedTextLength();
      for(const entry of visible){
        const {point,key,label,width,selected}=entry;
        // Allocate labels by their actual width. Prefer the free side of a
        // line at its endpoints, then fall back to compact alternatives.
        const left=-width-10*unit, right=10*unit;
        const hints=state.frame==='east'?{
          beijing:[right,-10],nanjing:[right,-9],guangzhou:[left,-16],xiangshan:[left-12*unit,6],
          hongkong:[right+6*unit,11],macau:[left,26],tokyo:[left,-22],
          shanghai:[right,9],taipei:[right,6],shenzhen:[right,-15]
        }:state.frame==='world'?{
          honolulu:[right,13],tokyo:[right,-14],beijing:[left,-17],nanjing:[right,2],
          guangzhou:[left,0],xiangshan:[left,21],hongkong:[right,22],macau:[left,38]
        }:{
          honolulu:[right,13],nanjing:[left,-10],guangzhou:[right+6*unit,-14],
          xiangshan:[left-8*unit,9],hongkong:[right+2*unit,14],macau:[left,24],
          tokyo:[unit>1.25?left:right,-13],japan_region:[unit>1.25?left:right,11],
          beijing:[right,-8]
        };
        const preferred=Object.hasOwn(hints,key)?hints[key]:null;
        const candidates=[...(preferred?[preferred]:[]),[right,0],[left,0],[right,-14],[left,-14],[right,14],[left,14],[-width/2,18],[-width/2,-18]];
        if(selected)candidates.push([right,-29],[left,-29],[right,31],[left,31],[-width/2,35],[-width/2,-35]);
        let position=null;
        for(const [dx,dy] of candidates){
          const x=point.x+dx,y=point.y+dy*unit;
          const box={x,y:y-size*.59,w:width,h:size*1.18};
          if(box.x<8*unit||box.x+box.w>900-8*unit||box.y<12||box.y+box.h>height-6)continue;
          if(occupied.some(other=>overlap(box,other,4*unit))||protectedPoints.some(other=>overlap(box,other)))continue;
          position={x,y,box};break;
        }
        if(!position){label.remove();continue;}
        const {x,y,box}=position;
        occupied.push(box);
        label.setAttribute('x',x);label.setAttribute('y',y);
        label.addEventListener('click',()=>openPlace(key));
        label.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')emphasize(entry);});
        label.addEventListener('pointerleave',()=>emphasize(null));
        const toX=Math.max(x,Math.min(point.x,x+width));
        const toY=Math.max(box.y,Math.min(point.y,box.y+box.h));
        const length=Math.hypot(toX-point.x,toY-point.y);
        if(length>10.5*unit){
          const leader=document.createElementNS(ns,'line');
          const ux=(toX-point.x)/length,uy=(toY-point.y)/length;
          leader.setAttribute('x1',point.x+ux*6*unit);leader.setAttribute('y1',point.y+uy*6*unit);
          leader.setAttribute('x2',toX-ux*2*unit);leader.setAttribute('y2',toY-uy*2*unit);
          leader.setAttribute('class','label-leader');labelLayer.prepend(leader);
        }
      }
    }

    function renderMap() {
      const list=currentPeople(); const focus=selectedPerson(); const en=state.lang==='en';
      routeLayer.innerHTML=''; placeLayer.innerHTML=''; labelLayer.innerHTML='';
      const points=mapFrame();
      renderVerifiedRoutes(list,points);
      const dots=new Map(), offIndex=[];
      list.forEach(person=>(person.placeLeads||[]).forEach(item=>{
        if(!matchesEventFilter(item))return;
        if(!item.place || !places[item.place]){
          if(isVerified(item)&&supportedRefs(item).length)offIndex.push({item,person});
          return;
        }
        if(!dots.has(item.place)) dots.set(item.place, []);
        dots.get(item.place).push({item,person});
      }));
      const visible=new Map();
      for(const [key,entries] of dots){
        const mapped=state.frame==='schematic'?entries:entries.filter(entry=>hasReference(entry.item));
        if(points[key]&&mapped.length)visible.set(key,mapped);
      }
      if(!dots.has(state.placeKey)&&!(state.placeKey===OFF_INDEX&&offIndex.length))state.placeKey=null;
      const svg=document.getElementById('mapSvg'), ns=svg.namespaceURI;
      // The viewBox is letterboxed on small screens. Work in CSS pixels even
      // when the SVG is constrained by its height rather than its width.
      const unit=1/(svg.getScreenCTM()?.a || 1);
      const labels=[];
      const picker=document.getElementById('placeSelect');
      const submit=document.querySelector('#placeForm button');
      const nameplate=document.getElementById('mapScale');
      const scaleText=state.frame==='schematic'?(en?'Schematic · not to scale':'地点示意 · 非等比例'):(en?'Place references':'地点参考位置');
      nameplate.textContent=scaleText;
      picker.setAttribute('aria-label',en?'All places matching filters':'筛选下的全部地点');
      picker.replaceChildren(new Option(en?`Place index (${dots.size})`:`地点索引（${dots.size}）`,''));
      picker.disabled=!dots.size;
      submit.textContent=en?'View':'查看';
      const selectedPlaces=[], allPlaces=[];
      for(const [key,all] of dots){
        const entries=visible.get(key);
        const name=mapPlaceLabel(key);
        const count=new Set(all.map(e=>e.person.id)).size;
        (all.some(e=>e.person.id===state.selectedId)?selectedPlaces:allPlaces).push({key,name,summary:`${name} · ${count} ${en?(count===1?'person':'people'):'位人物'}`});
        if(!entries)continue;
        entries.sort((a,b)=>(Number(b.person.id===state.selectedId)-Number(a.person.id===state.selectedId)) || (Number(isVerified(b.item))-Number(isVerified(a.item))));
        const {item,person}=entries[0], point=points[key], evidence=eventEvidenceState(item);
        const selected=person.id===state.selectedId;
        const peopleCount=new Set(entries.map(entry=>entry.person.id)).size;
        const summary=en?`${name} · ${peopleCount} ${peopleCount===1?'person':'people'} on map`:`${name} · 图中 ${peopleCount} 人`;
        const circle=document.createElementNS(ns,'circle');
        circle.setAttribute('cx',point.x);circle.setAttribute('cy',point.y);
        circle.setAttribute('r',selected?Math.max(6.5,unit*4):Math.max(3.8,unit*1.7));
        circle.setAttribute('class',`place-dot ${pathClass(item.type)} ${evidence} ${selected?'selected-place':'context-place'}`);
        const hit=document.createElementNS(ns,'circle');
        hit.setAttribute('cx',point.x);hit.setAttribute('cy',point.y);
        hit.setAttribute('r',18*unit);
        hit.setAttribute('class','place-hit');hit.setAttribute('pointer-events','all');
        // Keep the selected life keyboard-accessible without making Tab go
        // through every background dot. The picker includes every place.
        hit.setAttribute('tabindex',selected?'0':'-1');
        hit.setAttribute('role','button');hit.dataset.place=key;hit.dataset.focusKey=`place-${key}`;
        hit.setAttribute('aria-expanded',String(state.placeKey===key));
        hit.setAttribute('aria-controls','placeDetails');
        hit.setAttribute('aria-label',summary+(en?' · open matching records':' · 查看全部匹配记录'));
        placeLayer.append(circle,hit);
        labels.push({key,name,summary,point,evidence,selected,circle,hit});
      }
      // Dense clusters must not cover the selected person's markers.
      for(const {selected,circle,hit} of labels)if(selected)placeLayer.append(circle,hit);
      for(const group of [selectedPlaces,allPlaces]){
        if(!group.length)continue;
        const options=document.createElement('optgroup');
        options.label=group===selectedPlaces ? (en?'Selected life':'当前人物') : (en?'Other places':'其他地点');
        group.sort((a,b)=>a.name.localeCompare(b.name,en?'en':'zh-CN'));
        for(const {key,summary} of group)options.appendChild(new Option(summary,key));
        picker.appendChild(options);
      }
      picker.value=dots.has(state.placeKey)?state.placeKey:'';
      submit.disabled=!picker.value;
      picker.onchange=()=>{submit.disabled=!picker.value;};
      document.getElementById('placeForm').onsubmit=event=>{
        event.preventDefault();
        if(picker.value)openPlace(picker.value);
      };
      function openPlace(key){
        if(!dots.has(key)&&!(key===OFF_INDEX&&offIndex.length))return;
        state.placeKey=key;
        picker.value=key===OFF_INDEX?'':key;submit.disabled=key===OFF_INDEX;
        for(const entry of labels)entry.hit.setAttribute('aria-expanded',String(entry.key===key));
        for(const button of document.querySelectorAll('#otherPlaces button'))button.setAttribute('aria-expanded',String(button.dataset.place===key));
        renderPlaceDetails(dots,offIndex);
        scrollToElement(document.getElementById('placeDetails'));
      }
      // Resolve overlapping hit targets by the nearest real point. The label
      // itself always goes to its own record, even in a crowded cluster.
      function nearest(event,entry){
        const matrix=svg.getScreenCTM();
        if(!matrix||!event)return entry;
        const at=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
        let result=entry,min=Infinity;
        for(const current of labels){
          const d=(current.point.x-at.x)**2+(current.point.y-at.y)**2;
          if(d<min){min=d;result=current;}
        }
        return result;
      }
      let hovered=null;
      function emphasize(entry){
        if(entry===hovered)return;
        hovered?.circle.classList.remove('over');
        hovered?.label?.classList.remove('over');
        hovered?.insetLabel?.classList.remove('over');
        hovered=entry;
        hovered?.circle.classList.add('over');
        hovered?.label?.classList.add('over');
        hovered?.insetLabel?.classList.add('over');
        nameplate.textContent=entry?.summary||scaleText;
      }
      for(const entry of labels){
        const {hit,key}=entry;
        hit.addEventListener('click',event=>openPlace(event.detail===0?key:nearest(event,entry).key));
        hit.addEventListener('keydown',event=>{
          if(event.key==='Enter'||event.key===' '){event.preventDefault();openPlace(key);}
        });
        hit.addEventListener('focus',()=>emphasize(entry));
        hit.addEventListener('blur',()=>emphasize(null));
        hit.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')emphasize(nearest(e,entry));});
        hit.addEventListener('pointerleave',()=>emphasize(null));
      }
      placeLayer.classList.toggle('group-map',!labels.some(e=>e.selected));
      const insetKeys=localInset(labels,unit,openPlace,emphasize);
      drawPlaceLabels(labels,unit,openPlace,emphasize,insetKeys);
      const period=selectedPeriod();
      document.getElementById('mapTitle').textContent=state.period==='all'?(en?'All recorded years':'全部已录入年份'):`${periodLabel(period)} · ${state.timeScope==='life'?(en?'full lives':'完整生平'):(en?'period events':'本时期事件')}`;
      showMapContext(dots,visible,openPlace);
      const entries=[...visible.values()].flat();
      const indexed=[...dots.values()].flat();
      const total=indexed.length;
      const selectedCount=entries.filter(e=>e.person.id===state.selectedId).length;
      const geographic=state.frame!=='schematic';
      const mappedPeople=new Set(entries.map(entry=>entry.person.id)).size;
      document.getElementById('mapCount').textContent=en?`${mappedPeople} on map / ${list.length} ${list.length===1?"profile":"profiles"}`:`地图 ${mappedPeople} 人 / 档案 ${list.length} 人`;
      document.getElementById('timelineReadout').textContent=state.timeScope==='life'&&state.period!=='all'?(en?'Cohort: ':'人物时期：')+period.range:period.range;
      const links=routeLayer.childElementCount;
      const linkText=en?`${links} ${links===1?'link':'links'}${focus?' for this life':''}`:`${focus?'当前人物 ':''}${links} 段连线`;
      document.getElementById('leadKey').hidden=!entries.some(e=>!isVerified(e.item));
      const countText=!total&&offIndex.length?
        (en?`0 plotted · ${offIndex.length} outside index`:`图中 0 条 · 索引外 ${offIndex.length} 条`):geographic?(en?`${entries.length} plotted · ${total} indexed`:`图中 ${entries.length} 条 · 索引 ${total} 条`):
        (en?`${total} indexed records`:`索引 ${total} 条记录`);
      document.getElementById('mapStatus').textContent=countText+' · '+linkText;
      document.getElementById('annotationTitle').textContent=geographic?
        (en?'Where is presence documented?':'哪些地方有到场记录？'):(en?'How do the records connect?':'履历记录如何相连？');
      document.getElementById('annotationText').textContent=geographic?
        (en?'Points mark documented presence at city level. A dot shows one event type. Select a place to see all matching records. Lines show chronology, not travel routes.':'点位标示有城市级到场记录的地点，每个点只显示一种事件类型。点选地点可查阅全部匹配记录。连线仅表示先后，不代表实际行程。'):
        (en?'Positions are schematic. Lines connect dated records and do not reconstruct journeys. Choose a place to see all matching people and events.':'点位仅作示意，连线表示有时间和来源依据的记录次序，不代表实际行程。选择地点查看相关人物与事件。');
      const counts=document.getElementById('mapCoverage');
      const world=indexed.filter(e=>hasReference(e.item)).length;
      const sourced=indexed.filter(e=>isVerified(e.item)&&supportedRefs(e.item).length).length;
      const leads=total-sourced;
      counts.hidden=!total;
      const coverage=en?
        `Place index · ${sourced} sourced ${sourced===1?'event':'events'}${leads?` and ${leads} unreviewed ${leads===1?'lead':'leads'}`:''}.`:
        `地点索引含 ${sourced} 条有来源事件${leads?`和 ${leads} 条待核线索`:''}。`;
      counts.textContent=coverage+(geographic?(en?
        ` ${world} ${world===1?'event meets':'events meet'} the map criteria${state.frame==='east'?`, ${entries.length} in this frame`:''}.`:
        `其中 ${world} 条事件符合地理图条件${state.frame==='east'?`，本图幅内有 ${entries.length} 条`:''}。`):'');
      document.getElementById('mapDesc').textContent=document.getElementById('mapStatus').textContent+(en?'. ':'。')+document.getElementById('annotationText').textContent;
      const empty=document.getElementById('mapEmpty');
      const note=document.getElementById('offIndexNote');
      note.replaceChildren();
      empty.hidden=entries.length>0;
      const originLayer=state.layer==='ancestral';
      const noPoints=originLayer?
        (en?'Ancestral origin does not establish a visit. These records have no map points.':'籍贯或祖籍不能证明本人曾经到场，这些记录没有标为地图点位。'):
        (en?'These sourced records have no place in the map index.':'这些有来源记录尚未关联地图索引中的地点。');
      const excludedByDate=!total&&!offIndex.length&&state.period!=='all'&&state.timeScope==='period'&&
        list.some(p=>p.placeLeads.some(item=>layerMatches(item,state.layer)&&!eventInTimeScope(item)&&isVerified(item)&&supportedRefs(item).length));
      let message='';
      if(!entries.length){
        if(world)message=en?'The matching places are outside this frame. Switch to World.':'匹配的地点在图幅外，请切换至世界图。';
        else if(total)message=en?'No city-level presence point. Open the schematic or place index.':'没有城市级到场点位，请查看示意图或地点索引。';
        else if(offIndex.length)message=noPoints;
        else if(excludedByDate)message=en?'No match in this period. Select “Full lives” for other years and undated records.':'本期没有匹配记录。切换为“完整生平”可包含其他年份与日期未定的记录。';
        else message=en?'No records match. Try a different filter.':'没有匹配记录，请更换筛选条件。';
      }
      empty.textContent=message;
      if(offIndex.length){
        const action=document.createElement('button');
        action.type='button';action.id='openOffIndex';
        action.dataset.focusKey='off-index';
        action.setAttribute('aria-controls','placeDetails');
        action.textContent=en?`View ${offIndex.length} sourced ${offIndex.length===1?'record':'records'}${total?' outside the index':''} ↓`:
          `查看${total?'索引外的':''} ${offIndex.length} 条有来源记录 ↓`;
        action.addEventListener('click',()=>openPlace(OFF_INDEX));
        (total?note:empty).appendChild(action);
      }
      renderSelectionBar(selectedCount,entries.length,list);renderPlaceDetails(dots,offIndex);
    }
    function renderSelectionBar(selectedCount,plotted,list) {
      const bar=document.getElementById('selectionBar'),person=selectedPerson(),en=state.lang==='en';
      if(!person){bar.innerHTML=`<span>${en?'Choose a person to see a life.':'请选择人物。'}</span>`;return;}
      const periodReason=periodNote(person);
      const filteredAway=!list.includes(person);
      let reason=periodReason;
      if(!reason&&filteredAway)reason=en?'This person is outside the current results.':'这位人物不在当前筛选结果中。';
      if(!reason&&!selectedCount)reason=person.placeLeads.some(matchesEventFilter)?
        (en?'No point for this person in this view.':'这位人物在当前图幅中没有可显示的点位。'):
        (en?'No records for this person match these filters.':'档案中暂无符合当前条件的记录。');
      const context=reason&&plotted?(en?' The map shows other people.':'图中仅显示其他人物的地点。'):'';
      const count=en?`${selectedCount} on map · ${person.placeLeads.length} in full record`:`图中 ${selectedCount} 条 · 完整档案 ${person.placeLeads.length} 条`;
      const showGroup=periodReason&&state.search&&(!list.length||nameMatch()===person);
      const portrait=portraitIndex[person.id];
      const portraitLabel=escapeHTML([displayName(person), portrait.caption[state.lang],
        en?'View full record and image credit':'查看完整档案和图像出处'].join(' · '));
      bar.innerHTML=`<div class="selected-person">
          <button type="button" id="openPortrait" aria-controls="dossier" title="${portraitLabel}" aria-label="${portraitLabel}">
            <img loading="lazy" decoding="async" class="selected-portrait" src="${escapeHTML(portrait.file)}" width="${portrait.width}" height="${portrait.height}" alt="">
          </button>
          <div class="selection-summary">
            <strong>${escapeHTML(displayName(person))}<small lang="${en?'zh-CN':'en'}">${escapeHTML(secondaryName(person))}</small></strong>
            <span class="life-years">${escapeHTML(lifeDates(person))}</span>
            ${reason?'':`<span class="life-total">${count}</span>`}
          </div>
        </div>
        <div class="selection-actions">
          <button type="button" id="choosePerson">${showGroup?(en?'Browse this period':'查看同期人物'):(en?'Change person':'更换人物')}</button>
          <button type="button" id="openFullRecord">${en?'Full record':'完整档案'} <span aria-hidden="true">↓</span></button>
        </div>
        ${reason?`<div class="selection-reason"><span>${escapeHTML(reason)}${context}</span>
          ${periodReason?`<button type="button" id="restorePeriods">${en?'All periods':'回到全时期'}</button>`:''}</div>`:''}`;
      const status=document.getElementById('selectionStatus');
      const message=displayName(person)+' · '+(reason?reason+context:count);
      if(status.textContent!==message)status.textContent=message;
      document.getElementById('restorePeriods')?.addEventListener('click',()=>selectPeriod('all',true));
      for(const id of ['openFullRecord','openPortrait']){
        document.getElementById(id).addEventListener('click',()=>window.atlasShowRecord());
      }
      document.getElementById('choosePerson').addEventListener('click',()=>{
        if(showGroup){state.search='';personSearch.value='';state.placeKey=null;syncUI();}
        if(disclosure)disclosure.open=true;
        scrollToElement(document.getElementById(compactFilters.matches?'personIndexHead':'filterToggle'),false);
        personSearch.focus({preventScroll:true});
        personSearch.select();
      });
    }
    function renderPlaceDetails(dots,offIndex) {
      const panel=document.getElementById('placeDetails');
      const unindexed=state.placeKey===OFF_INDEX;
      const action=document.getElementById('openOffIndex');
      action?.setAttribute('aria-expanded',String(unindexed));
      const entries=unindexed?offIndex:(dots.get(state.placeKey)||[]),en=state.lang==='en';
      panel.hidden=!entries.length;
      if(!entries.length){panel.innerHTML='';return;}
      const compact=unindexed&&entries.length>30;
      const continuing=compact && panel.querySelector('[data-record-group]');
      const expanded=new Set([...panel.querySelectorAll('details[data-record-group][open]')].map(d=>d.dataset.recordGroup));
      const grouped=new Map();
      entries.forEach(({item,person})=>{
        if(!grouped.has(person.id))grouped.set(person.id,{person,events:[]});
        grouped.get(person.id).events.push(item);
      });
      const naming=placeDisplay[state.placeKey]||{};
      const nameNote=en?naming.noteEn:naming.noteZh;
      const label=unindexed?(state.layer==='ancestral'?(en?'Ancestral origins':'籍贯与祖籍'):(en?'Outside the place index':'未关联索引地点的记录')):
        en?(naming.detailEn||mapPlaceLabel(state.placeKey)):mapPlaceLabel(state.placeKey);
      const local=unindexed?'':mapPlaceLabel(state.placeKey,'zh');
      const rows=({person,events})=>{
        const records=events.sort((a,b)=>(eventYear(a)??9999)-(eventYear(b)??9999)).map(event=>{
          const sourced=isVerified(event)&&supportedRefs(event).length;
          const date=(en?event.dateTextEn:event.dateTextZh)||event.dateText||eventYear(event)||(en?'Undated':'日期未定');
          const title=(en?event.titleEn:event.titleZh)||event.raw||pathLabel(event);
          const location=(en?event.placeEn:event.placeText)||(unindexed?'':mapPlaceLabel(event.place));
          const original=en&&event.placeText!==local?event.placeText:'';
          const placeText=[location!==label&&!title.includes(location)?location:'',original].filter(Boolean).join(' · ');
          const action=sourced?(en?'Event & sources':'事件与来源'):(en?'Unreviewed lead':'待核线索');
          const relation=sourced&&event.spatialRelation!=='documented_presence'?
            (unindexed&&state.layer==='ancestral'?'':spatialLabel(event)):
            unindexed?'':!hasReference(event)?(en?'Schematic only':'仅见于示意图'):'';
          return `<li><button type="button" data-open-person="${escapeHTML(person.id)}" data-open-event="${escapeHTML(event.id)}">
            <time>${escapeHTML(date)}</time><span class="place-event-text">${escapeHTML(title)}
            ${placeText?`<span class="place-record-location">${escapeHTML(placeText)}</span>`:''}
            ${relation?`<span class="place-record-limit">${escapeHTML(relation)}</span>`:''}
            </span><span class="place-event-action">${action} ↗</span>
          </button></li>`;
        }).join('');
        const name=`${escapeHTML(displayName(person))}<small lang="${en?'zh-CN':'en'}">${escapeHTML(secondaryName(person))}</small>`;
        const list=`<ul class="place-event-list">${records}</ul>`;
        if(!compact)return `<section class="place-person"><h5>${name}</h5>${list}</section>`;
        const id=escapeHTML(person.id);
        const open=expanded.has(person.id)||(!continuing&&person.id===state.selectedId);
        return `<details class="record-group" data-record-group="${id}" ${open?'open':''}>
          <summary data-focus-key="unmapped-${id}"><span>${name}</span>
          <span>${events.length} ${en?(events.length===1?'record':'records'):'条记录'}</span></summary>${list}</details>`;
      };
      panel.innerHTML=`<div class="place-details-head"><div>
        <p class="eyebrow">${en?'Place records':'地点记录'}</p>
        <h4 id="placeHeading" tabindex="-1">${escapeHTML(label)}${en&&local?`<span class="place-original-name" lang="zh-CN">${escapeHTML(local)}</span>`:''}</h4>
        ${unindexed&&state.layer==='ancestral'?`<p class="place-name-note">${en?'These references identify ancestral origins. They do not establish a birthplace or a visit.':'下列记录说明籍贯或祖籍，不能据此推定出生地或本人到场。'}</p>`:''}
        ${unindexed?'':placeReferenceNote(state.placeKey,entries)}
        ${nameNote?`<p class="place-name-note">${escapeHTML(nameNote)}</p>`:''}
        <p>${en?`${grouped.size} ${grouped.size===1?'person':'people'} · ${entries.length} ${entries.length===1?'record':'records'} within the current filters`:`当前筛选下 ${grouped.size} 位人物 · ${entries.length} 条记录`}</p>
        </div><button type="button" id="closePlaceDetails" aria-label="${en?'Close place records':'关闭地点记录'}">${en?'Close':'关闭'} ×</button></div>
        <div class="place-people">${[...grouped.values()].sort((a,b)=>Number(b.person.id===state.selectedId)-Number(a.person.id===state.selectedId)).map(rows).join('')}</div>`;
      panel.querySelectorAll('[data-open-person]').forEach(button=>button.addEventListener('click',()=>openAtlasRecord(button.dataset.openPerson,[button.dataset.openEvent],button)));
      document.getElementById('closePlaceDetails').addEventListener('click',()=>{
        const key=state.placeKey;state.placeKey=null;panel.hidden=true;panel.replaceChildren();
        const picker=document.getElementById('placeSelect');
        picker.value='';document.querySelector('#placeForm button').disabled=true;
        document.querySelectorAll('#otherPlaces [aria-expanded="true"],#placeLayer [aria-expanded="true"]').forEach(point=>point.setAttribute('aria-expanded','false'));
        window.atlasScrollMap();
        const point=document.querySelector(`[data-place="${CSS.escape(key)}"]`);
        action?.setAttribute('aria-expanded','false');
        const target=unindexed&&action?action:point?.tabIndex===0?point:picker;
        const rect=target.getBoundingClientRect();
        target.focus({preventScroll:rect.bottom<=innerHeight&&rect.top>=atlasTopOffset()});
      });
    }

    // The plate and the archive share the same event IDs, sources and place
    // references as the atlas. One Honolulu marker links to both records.
    function renderHeroRecord() {
      const container=document.getElementById('heroRecord');
      const person=peopleById.get('p_sun_yat_sen');
      const local=(en,zh)=>state.lang==='en'?en:zh;
      const byId=new Map(person.placeLeads.map(e=>[e.id,e]));
      const entry=id=>byId.get(person.id+':full:'+id);
      const year=id=>eventYear(entry(id));
      const name=id=>escapeHTML(mapPlaceLabel(entry(id).place));
      const eventButton=(id,content,cls,onMap=false)=>{
        const item=entry(id);
        const label=mapPlaceLabel(item.place)+' · '+year(id)+' · '+local(item.titleEn,item.titleZh)+' · '+local('View sources','查看出处');
        const mark=onMap?` data-mark="${escapeHTML(item.place)}"`:'';
        return `<button type="button" data-hero-event="${escapeHTML(item.id)}" class="${cls}"${mark}
          aria-label="${escapeHTML(label)}" aria-describedby="heroRecordHint">${content}</button>`;
      };
      const stop=(id,place,caption)=>eventButton(id,
        `<strong>${place}</strong><span><time>${year(id)}</time><span class="loc-divider"> · </span><span>${caption}</span></span>`,
        'atlas-place',true);
      const chapter=(id,caption)=>eventButton(id,
        `<time>${year(id)}</time><span>${caption}</span>`,'paired-event');
      const more=id=>eventButton(id,`<time>${year(id)}</time><span>${name(id)}</span>`,'more-row');
      const first='honolulu-school', second='xingzhonghui';
      const both=[entry(first).id,entry(second).id].join('|');
      const plate=`<div class="opening-plate">
        <div class="pacific-sheet">
          <div class="sea-title" aria-hidden="true">${local('Pacific Ocean','太平洋')}</div>
          ${stop('birth',local(name('birth'),'香山'),local('Birthplace','出生地'))}
          ${stop('president',name('president'),local('Took office','就任临时大总统'))}
          <div class="double-stop" data-mark="${entry(first).place}">
            <h2><button type="button" class="both-years" data-hero-event="${both}"
              aria-label="${name(first)} · ${local('View both events and sources','查看两条事件与出处')} (${year(first)}, ${year(second)})">${name(first)}</button></h2>
            <div class="paired-evidence">
              ${chapter(first,local('Schooling','求学'))}
              ${chapter(second,local('Founded the Revive China Society','创立兴中会'))}
            </div>
          </div>
        </div>
      </div>`;
      container.innerHTML=`<div class="opening-archive">
        <div class="opening-register">
          <div class="hero-record-head">
            <img width="${portraitIndex[person.id].width}" height="${portraitIndex[person.id].height}" src="${escapeHTML(portraitIndex[person.id].file)}" alt="${local('Sun Yat-sen in 1911','1911 年的孙中山')}">
            <div><h2>${escapeHTML(displayName(person))}</h2><span lang="${local('zh-CN','en')}">${escapeHTML(secondaryName(person))}</span>
            <a href="${escapeHTML(portraitIndex[person.id].source)}" target="_blank" rel="noopener noreferrer">${local('Portrait, 1911','肖像，1911 年')} <span aria-hidden="true">↗</span></a></div>
          </div>
          <div class="paired-bio">
            <p><a id="learningQuestion" href="#findings/learning-destinations?lang=${state.lang}">${local('Where did others in the atlas study?','图谱中的其他人曾在哪里求学？')}<span aria-hidden="true">&nbsp;→</span></a></p>
            <p class="hero-record-note" id="heroRecordHint">${local('Select Honolulu for both records or a year for sources.','点选檀香山可对读两条记录，点选年份可查看出处。')} <span>${local('Dots show approximate locations.','圆点标示大致位置。')}</span></p>
          </div>
        </div>
      </div>
      ${plate}
      <div class="pair-next">
        <div class="pair-next-label">${local('More from Sun’s life','孙中山的其他经历')}</div>
        ${more('tongmenghui')}${more('reorganization')}
      </div>`;
      const map=document.getElementById('openingPlate').content.firstElementChild.cloneNode(true);
      const sheet=container.querySelector('.pacific-sheet');
      sheet.prepend(map);
      // Project in the original, uncropped SVG frame before responsive clipping.
      const {west,east,north,parallel}=map.dataset;
      const {width,height}=map.viewBox.baseVal;
      const scale=width/(east-west)/Math.cos(parallel*Math.PI/180);
      sheet.querySelectorAll('[data-mark]').forEach(el=>{
        const {lon,lat}=placeReferences.places[el.dataset.mark];
        el.style.setProperty('--x',(100*((lon+360)%360-west)/(east-west))+'%');
        el.style.setProperty('--y',(100*(north-lat)*scale/height)+'%');
      });
      container.querySelectorAll('[data-hero-event]').forEach(button=>{
        button.addEventListener('click',()=>openAtlasRecord(person.id,button.dataset.heroEvent.split('|'),button));
      });
    }

    function openAtlasRecord(personId,eventIds=[],trigger=null) {
      if(window.atlasOpenRecord){window.atlasOpenRecord(personId,eventIds,null,{trigger});return;}
      state.selectedId=personId;state.period='all';state.layer='all';state.timeScope='period';state.search='';personSearch.value='';state.verifiedOnly=false;state.placeKey=null;syncUI();window.atlasShowRecord(eventIds);
    }
    function atlasTopOffset() {
      return (document.querySelector('.topbar')?.getBoundingClientRect().height||0)+24;
    }
    window.atlasRecordOffset=node=>node&&node!==dossier&&dossier.contains(node)?(document.getElementById('recordContext')?.getBoundingClientRect().height||0)+10:0;
    // Web fonts can reflow a long record after the initial jump. Keep the
    // actual target in view, unless the reader has scrolled or moved on.
    let pendingJump=0;
    function holdReadingPosition(node) {
      const jump=++pendingJump;
      if(!node||!document.fonts||document.fonts.status!=='loading')return;
      const y=window.scrollY, url=location.href, person=state.selectedId, lang=state.lang;
      const offset=()=>node.getBoundingClientRect().top-atlasTopOffset()-window.atlasRecordOffset(node);
      const initial=offset();
      function settle(){
        if(jump!==pendingJump)return;
        ++pendingJump;
        if(location.href!==url||state.selectedId!==person||state.lang!==lang||
            Math.abs(window.scrollY-y)>2||!node.isConnected||!node.getClientRects().length)return;
        const drift=offset()-initial;
        if(Math.abs(drift)>1)window.scrollBy({top:drift,behavior:'instant'});
      }
      // WebKit can hold fonts.ready until images finish. Wait only for faces
      // in use, then check the layout once. Keep fonts.ready as a fallback.
      if(node.closest('#atlas')){
        const faces=[...document.fonts].filter(face=>face.status!=='unloaded');
        Promise.allSettled(faces.map(face=>face.loaded)).then(()=>requestAnimationFrame(()=>{
          if(document.fonts.status==='loaded')settle();
        }));
      }
      document.fonts.ready.then(settle);
    }
    function scrollToElement(node,focus=true) {
      if(!node)return;
      const offset=atlasTopOffset()+window.atlasRecordOffset(node);
      const rect=node.getBoundingClientRect();
      window.scrollTo({top:window.scrollY+rect.top-offset,behavior:'instant'});
      holdReadingPosition(node);
      if(!focus)return;
      const target=node.querySelector('.event-evidence>summary, .profile-map-return, #filterToggle, #choosePerson, .place-details-head h4')||node;
      if(!target.matches('button,input,select,textarea,a[href],summary,[tabindex]'))target.tabIndex=-1;
      target.focus({preventScroll:true});
    }
    window.atlasShowRecord=(eventIds=[],focus=true)=>{const event=eventIds.map(id=>document.getElementById(`event-${id}`)).find(Boolean);if(event){let parent=event.parentElement;while(parent&&parent!==dossier){if(parent.tagName==='DETAILS')parent.open=true;parent=parent.parentElement;}}scrollToElement(event||dossier,focus);};
    window.atlasScrollMap=()=>scrollToElement(document.querySelector(compactFilters.matches&&disclosure.open?'.map-panel':'.workspace'));
    function focusFilterControl() {
      (disclosure?.open ? personSearch : document.getElementById('filterToggle')).focus({preventScroll:true});
    }
    function clearAtlasFilters() {
      state.period='all';state.layer='all';state.search='';state.verifiedOnly=false;state.timeScope='period';state.placeKey=null;
      personSearch.value='';syncUI();focusFilterControl();
    }
    function renderActiveFilters() {
      const node=document.getElementById('activeFilters');
      const en=state.lang==='en',chips=[];
      if(state.search)chips.push(['search',state.search]);
      if(state.period!=='all')chips.push(['period',periodLabel(selectedPeriod())]);
      if(state.layer!=='all')chips.push(['layer',eventLayerById.get(state.layer)?.[en?'en':'zh']||state.layer]);
      if(state.period!=='all'&&state.timeScope==='life')chips.push(['timeScope',en?'Full lives':'完整生平']);
      if(state.verifiedOnly)chips.push(['verifiedOnly',en?'Sourced only':'仅有来源']);
      node.className='active-filter-bar';node.hidden=!chips.length;
      node.setAttribute('role','group');node.setAttribute('aria-label',en?'Current filters':'当前筛选');
      node.innerHTML=chips.map(([key,label])=>`<button class="filter-chip" type="button" data-remove-filter="${key}" data-focus-key="remove-${key}" aria-label="${escapeHTML((en?'Remove filter: ':'移除筛选：')+label)}">${escapeHTML(label)} ×</button>`).join('')+`<button type="button" id="clearFilters">${en?'Clear all':'清除全部'}</button>`;
      node.querySelectorAll('[data-remove-filter]').forEach(button=>button.addEventListener('click',()=>{const key=button.dataset.removeFilter;state[key]=key==='search'?'':key==='verifiedOnly'?false:key==='timeScope'?'period':'all';if(key==='search')personSearch.value='';if(key==='period')state.timeScope='period';state.placeKey=null;syncUI();if(node.hidden)focusFilterControl();}));
      node.querySelector('#clearFilters')?.addEventListener('click',clearAtlasFilters);
    }
    function syncUI() {
      const active=document.activeElement;
      const focusKey=active?.dataset?.focusKey,focusId=active?.id;
      const listScroll=miniList.scrollTop;
      const top=miniList.getBoundingClientRect().top+miniList.clientTop;
      const firstVisible=miniList.clientHeight?[...miniList.children].find(n=>n.getBoundingClientRect().bottom>top):null;
      const anchorOffset=firstVisible?firstVisible.getBoundingClientRect().top-top:0;
      const tabStop=miniList.querySelector('[tabindex="0"]')?.dataset.person;
      const oldRows=[...miniList.querySelectorAll('[data-person]')].map(row=>row.dataset.person);
      const previousSelection=miniList.querySelector('[aria-pressed="true"]')?.dataset.person;
      renderLanguage();renderPeriods();renderLayers();renderPeopleList();renderDossier();renderMap();renderActiveFilters();
      if(window.researchRefresh)window.researchRefresh();
      const rows=[...miniList.querySelectorAll('[data-person]')];
      const resultsChanged=oldRows.length!==rows.length||rows.some((row,i)=>row.dataset.person!==oldRows[i]);
      const selected=miniList.querySelector('[aria-pressed="true"]');
      const keep=!resultsChanged&&previousSelection===selected?.dataset.person;
      const focused=rows.find(n=>n.dataset.person===active?.dataset?.person);
      const cursor=focused||(keep&&rows.find(n=>n.dataset.person===tabStop))||(!state.search&&selected)||rows[0];
      if(cursor)cursor.tabIndex=0;
      miniList.scrollTop=keep?listScroll:0;
      if(keep&&firstVisible){
        keepIndexPosition(rows.find(n=>n.dataset.person===firstVisible.dataset.person),anchorOffset);
      }else if(!keep&&cursor){
        keepIndexPosition(cursor);
      }
      const target=focusKey?document.querySelector(`[data-focus-key="${CSS.escape(focusKey)}"]`):focusId?document.getElementById(focusId):null;
      if(target&&target!==document.activeElement)target.focus({preventScroll:true});
      else if(!target&&focusKey?.startsWith('remove-')){const clear=document.getElementById('clearFilters');if(clear&&!clear.closest('[hidden]'))clear.focus({preventScroll:true});else focusFilterControl();}
    }
    const topbar=document.querySelector('.topbar');
    if(topbar){
      const updateHeaderHeight=()=>document.documentElement.style.setProperty('--header-height',`${Math.ceil(topbar.getBoundingClientRect().height)}px`);
      updateHeaderHeight();
      new ResizeObserver(updateHeaderHeight).observe(topbar);
    }
    const disclosure=document.getElementById('filterDisclosure');
    const compactFilters=window.matchMedia('(max-width:1199px)');
    disclosure.open=!compactFilters.matches;
    compactFilters.addEventListener('change',event=>{disclosure.open=!event.matches||disclosure.contains(document.activeElement);});
    disclosure.addEventListener('toggle',()=>{
      if(!disclosure.open)return;
      const cursor=miniList.querySelector('[tabindex="0"]');
      if(!miniList.scrollTop)keepIndexPosition(cursor);
      else revealIndexRow(cursor);
    });
    // A narrow or keyboard-reduced viewport must show both the field and
    // the start of its results. Leave ordinary scrolling to the reader.
    function showSearchStart(){
      if(!disclosure.open||!personSearch.getClientRects().length)return;
      const viewport=window.visualViewport;
      const start=Math.max(topbar.getBoundingClientRect().bottom,viewport?.offsetTop||0)+10;
      const end=(viewport?.offsetTop||0)+(viewport?.height||innerHeight)-10;
      const field=personSearch.getBoundingClientRect(),list=miniList.getBoundingClientRect();
      if(field.top<start||Math.min(list.top+76,list.bottom)>end){
        const label=document.getElementById('personIndexHead').getBoundingClientRect().top;
        const target=end-start>=list.top+76-label?label:field.top;
        window.scrollBy({top:target-start,behavior:'instant'});
      }
    }
    document.getElementById('filterToggle').addEventListener('click',()=>requestAnimationFrame(()=>{
      if(compactFilters.matches&&disclosure.open)showSearchStart();
    }));
    const keepSearchVisible=()=>requestAnimationFrame(()=>{
      if(document.activeElement===personSearch)showSearchStart();
    });
    personSearch.addEventListener('focus',keepSearchVisible);
    window.visualViewport?.addEventListener('resize',keepSearchVisible);
    document.querySelectorAll('button[data-lang]').forEach(button=>button.addEventListener('click',()=>{if(button.dataset.lang!==state.lang){window.researchBeforeLanguageChange?.();state.lang=button.dataset.lang;syncUI();}}));
    document.querySelectorAll('[data-mode]').forEach(button=>button.addEventListener('click',()=>{state.mode=button.dataset.mode;document.querySelectorAll('[data-mode]').forEach(item=>item.classList.toggle('active',item===button));syncUI();}));
    personSearch.addEventListener('input',event=>{state.search=event.target.value.trim();state.placeKey=null;syncUI();});
    personSearch.addEventListener('keydown',event=>{
      if(event.key==='ArrowDown'&&!event.isComposing&&event.keyCode!==229&&!event.altKey&&!event.metaKey&&!event.ctrlKey){
        const row=miniList.querySelector('[tabindex="0"]');
        if(row){event.preventDefault();focusIndexRow(row);}
        return;
      }
      if(event.key!=='Enter'||event.isComposing||event.keyCode===229||event.repeat||!state.search)return;
      const matches=miniList.querySelectorAll('[data-person]');
      const exact=nameMatch();
      const target=exact?[...matches].find(m=>m.dataset.person===exact.id):(matches.length===1?matches[0]:null);
      if(target){event.preventDefault();target.click();}
    });
    coverageFilter.addEventListener('click',()=>{state.verifiedOnly=!state.verifiedOnly;state.placeKey=null;syncUI();});
    document.querySelectorAll('[data-map-frame]').forEach(b=>b.addEventListener('click',()=>updateFrame(b.dataset.mapFrame)));
    let resizeFrame;
    function resizeMap(){
      cancelAnimationFrame(resizeFrame);
      resizeFrame=requestAnimationFrame(()=>{
        if(document.getElementById('atlas').hidden)return;
        const focus=document.activeElement;
        const key=focus?.dataset?.focusKey, id=focus?.dataset?.openEvent;
        const button=focus.closest('#selectionBar,#placeDetails')&&focus.id;
        renderMap();
        if(id)document.querySelector(`[data-open-event="${CSS.escape(id)}"]`)?.focus({preventScroll:true});
        else if(key)document.querySelector(`[data-focus-key="${CSS.escape(key)}"]`)?.focus({preventScroll:true});
        else if(button)document.getElementById(button)?.focus({preventScroll:true});
      });
    }
    window.addEventListener('resize',resizeMap);
    // SVG labels are allocated using the font's actual glyph widths.
    document.fonts?.addEventListener('loadingdone',resizeMap);
    disclosure?.addEventListener('toggle',()=>{if(!compactFilters.matches)resizeMap();});
    document.getElementById('enterAtlas').dataset.view='atlas';

    syncUI();

/* Findings, method, stable evidence links and an opt-in four-stop tour. */
