(function () {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const research = researchData;
  const findings = research.findings.findings;
  const method = research.method;
  const tourSpec = method.guidedTour;
  const viewNodes = {atlas: document.getElementById('atlas'), findings: document.getElementById('findings'), method: document.getElementById('method')};
  const hero = document.querySelector('.hero');
  const panel = document.getElementById('tourPanel');
  let activeView = 'atlas', lastLanguage = '', returnFinding = null, activeEvidence = null;
  let tour = {active:false, index:0, auto:false, remaining:20, timer:null};
  const tr = (en, zh) => state.lang === 'en' ? en : zh;
  const field = (value, prefix) => value[prefix + (state.lang === 'en' ? 'En' : 'Zh')] || '';
  const safe = escapeHTML;
  let renderingRoute=false, languageMark=null, returnLanguage=null, renderedGroup='';
  const hashParams=()=>new URLSearchParams(location.hash.split('?')[1]||'');
  const currentGroup=()=>{
    const params=hashParams();
    return ['destination','center'].map(k=>params.get(k)||'').join('|');
  };
  const headerHeight=()=>document.querySelector('.topbar').getBoundingClientRect().height;
  const recordOffset=node=>headerHeight()+(window.atlasRecordOffset?.(node)||0);
  function withLanguage(hash) {
    const [path,query]=hash.split('?');
    const params=new URLSearchParams(query);
    params.set('lang',state.lang);
    return (path||'#')+'?'+params;
  }
  function positioned(node) {
    const rect=node.getBoundingClientRect();
    return rect.height>0 && rect.bottom>recordOffset(node) && rect.top<innerHeight;
  }
  // Store a logical target for each visit. The same record may occur in several
  // different audits, so a person ID alone is insufficient to restore a visit.
  function indexReadingTargets(root) {
    root.querySelectorAll('details').forEach((el,i)=>el.dataset.detailKey=i);
    root.querySelectorAll('.finding-card,.method-section,.research-synthesis,.aggregate-lens,.finding-record,.period-comparison-row,#method-data,[data-evidence-person],summary,a[href^="#"]').forEach((el,i)=>el.dataset.readKey=i);
  }
  function readingMark(trigger=null) {
    if(activeView==='atlas'){
      const homeVisible=hero.getBoundingClientRect().bottom>headerHeight()+12;
      const kind=trigger?.dataset?.heroEvent||homeVisible?'home':(trigger?.dataset?.openEvent?'place':'map');
      return {kind,map:{...state}, filtersOpen:disclosure.open, listScroll:miniList.scrollTop,
        linkId:trigger?.matches('#learningQuestion,#readingLinks a')?trigger.id:null,
        target:trigger?.dataset?.openEvent||trigger?.dataset?.heroEvent, scroll:window.scrollY};
    }
    const view=viewNodes[activeView];
    let anchor=trigger?.hasAttribute('data-read-key')?trigger:null;
    if(!anchor&&window.scrollY>12){
      const selectors='.finding-card,.method-section,.research-synthesis,.finding-record,.period-comparison-row,.aggregate-lens,[data-chart-row],summary,#method-data';
      anchor=[...view.querySelectorAll(selectors)].filter(positioned)
        .sort((a,b)=>Math.abs(a.getBoundingClientRect().top-headerHeight())-Math.abs(b.getBoundingClientRect().top-headerHeight()))[0];
    }
    return {kind:activeView,open:[...view.querySelectorAll('details[open]')].map(d=>d.dataset.detailKey),
      key:anchor?.dataset.readKey,offset:anchor?.getBoundingClientRect().top-headerHeight(),scroll:window.scrollY};
  }
  function openAncestors(node) {
    for(let parent=node?.parentElement;parent;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;
  }
  function restoreReading(mark,focus=true) {
    if(!mark||mark.kind!==activeView||activeView==='atlas')return false;
    const view=viewNodes[activeView];
    const open=new Set(mark.open);
    view.querySelectorAll('details').forEach(el=>{
      if(el.id==='methodContents'&&innerWidth>850)return;
      el.open=open.has(el.dataset.detailKey);
    });
    const anchor=view.querySelector(`[data-read-key="${mark.key}"]`);
    if(anchor)openAncestors(anchor);
    const y=anchor?window.scrollY+anchor.getBoundingClientRect().top-headerHeight()-
      Math.max(focus?24:0,Math.min(mark.offset||0,Math.max(24,innerHeight-headerHeight()-120))):mark.scroll;
    window.scrollTo({top:y,behavior:'instant'});
    holdReadingPosition(anchor);
    if(focus)anchor?.focus({preventScroll:true});
    if(activeView==='method')updateMethodPosition();
    return true;
  }
  window.researchBeforeLanguageChange=function(){
    languageMark=readingMark();
    if(activeView!=='atlas')return;
    const headings=hero.getBoundingClientRect();
    // A sticky language control can scroll the page slightly as it gains
    // focus. Keep the linked event when it is still visible in the viewport.
    const current=activeEvidence?.current&&document.getElementById('event-'+activeEvidence.current);
    // Keep the chapter just opened in view, even when the first/last
    // chronology item is also visible below or above it.
    const chapter=[...dossier.querySelectorAll('#chronology,#profileSources > summary')].find(n=>
      positioned(n)&&n.getBoundingClientRect().top-recordOffset(n)<90);
    const event=(current&&positioned(current)?current:null)||[...dossier.querySelectorAll('.path-item')].filter(positioned)
      .sort((a,b)=>Math.abs(a.getBoundingClientRect().top-recordOffset(a))-Math.abs(b.getBoundingClientRect().top-recordOffset(b)))[0];
    // Keep the visible search field or its results in place when both the
    // filters and the map are on screen. A hidden/closed search has no anchor.
    const index=disclosure.open&&[personSearch,miniList,roleGuide].find(n=>positioned(n)&&n.getBoundingClientRect().top<innerHeight-42);
    const node=chapter||event||index||[document.getElementById('placeDetails'),dossier,document.querySelector('.workspace')].find(positioned);
    languageMark.top=!index&&headings.bottom>headerHeight()+15;
    languageMark.anchor=node?.id || (node?'workspace':'');
    languageMark.offset=node?node.getBoundingClientRect().top-recordOffset(node):0;
    if(node&&node===current&&languageMark.offset>innerHeight*.36)languageMark.offset=24;
    languageMark.open=[...dossier.querySelectorAll('details')].flatMap((el,i)=>el.open?[i]:[]);
    languageMark.placeEvent=!index&&[...document.querySelectorAll('[data-open-event]')].find(positioned)?.dataset.openEvent;
  };

  function scrollToNode(node) {
    if (!node) return;
    const header = document.querySelector('.topbar').getBoundingClientRect().height + (window.atlasRecordOffset?.(node)||0);
    const rect=node.getBoundingClientRect();
    window.scrollTo({top:window.scrollY + rect.top - header - 22, behavior:'instant'});
    holdReadingPosition(node);
  }
  function personName(id) {const p = peopleById.get(id); return p ? displayName(p) : id;}
  function sourceLinks(event) {
    return uniqueEventSources(event).map((ref,i)=>{
      const loc=locatorFor(event,ref);
      const href=loc?.primary?.href || ref.url;
      const original=`<a href="${safe(href)}" target="_blank" rel="noopener noreferrer">
        <span class="source-index">${tr('Source','来源')} ${i+1}</span>
        <span>${safe(originalTitle(ref))}&nbsp;<span aria-hidden="true">↗</span></span></a>`;
      if(!loc?.related)return original;
      return original+`<a href="${safe(loc.related.href)}" target="_blank" rel="noopener noreferrer">
        <span class="source-index">${tr('Further reading','补充阅读')}</span>
        <span>${safe(loc.related.title)}&nbsp;<span aria-hidden="true">↗</span></span></a>`;
    }).join('');
  }
  function evidenceAttrs(personId,eventIds,findingId) {
    return `data-evidence-person="${safe(personId)}" data-evidence-events="${safe(eventIds.join('|'))}" data-return-finding="${safe(findingId||'')}"`;
  }
  function pairList(record,findingId) {
    if(!record.pairs?.length)return '';
    const pairs = record.pairs.map(p=>{
      const ids=[p.learningEventId,p.centerEventId];
      return `<li><button type="button" ${evidenceAttrs(record.personId,ids,findingId)}>
        <span>${p.learningLatestYear} · ${safe(mapPlaceLabel(p.fromMapKey))}</span>
        <span>${tr('before','早于')}</span>
        <span>${p.centerEarliestYear} · ${safe(mapPlaceLabel(p.toMapKey))} →</span>
      </button></li>`;
    }).join('');
    return `<details class="pair-list"><summary>${tr('Compare dated pairs','查看先后关系')} · ${record.pairs.length}</summary>
      <p>${tr('The latest possible year of study precedes the earliest year of the center record. Each person counts once, regardless of the number of pairs.','学习记录最晚可能的年份早于中心事件最早可能的年份。每位人物只计一次，无论符合几组。')}</p><ul>${pairs}</ul></details>`;
  }
  function recordRow(record, findingId) {
    const person=peopleById.get(record.personId);
    if(!person)return '';
    const ids=record.eventIds||[];
    const events=person.placeLeads.filter(e=>ids.includes(e.id)).sort((a,b)=>(eventYear(a)??Infinity)-(eventYear(b)??Infinity));
    const name=displayName(person);
    const list=events.map(e=>{
      const date=field(e,'dateText')||e.dateText||tr('Date not established','日期未定');
      return `<li><button type="button" class="event-entry" ${evidenceAttrs(person.id,[e.id],findingId)}>
        <time>${safe(date)}</time> ${safe(field(e,'title'))}&nbsp;<span aria-hidden="true">→</span></button>
        <span class="entry-sources">${sourceLinks(e)}</span></li>`;
    }).join('');
    return `<div class="finding-record" data-record-person="${safe(person.id)}"><div>
      <h4>${safe(name)}<small lang="${tr('zh-CN','en')}">${safe(secondaryName(person))}</small></h4>
      <button type="button" class="evidence-button" ${evidenceAttrs(person.id,ids,findingId)} aria-label="${safe(name)} · ${tr('Open in atlas','在地图中查看')}">${tr('Open in atlas','在地图中查看')}&nbsp;<span aria-hidden="true">→</span></button></div>
      <div>${pairList(record,findingId)}<ul class="record-events">${list}</ul></div></div>`;
  }
  function groupFor(f,params) {
    // The city bars include everyone in the denominator (one or more centers).
    // The headline numerator includes only those present in two or more.
    const learning=!!f.destinationGroups;
    const kind=learning?'destination':'center';
    const group=(f.destinationGroups||f.centerCounts)?.find(row=>row.id===params.get(kind));
    if(!group)return null;
    const assignments=research.findings.audit.explicitTextDestinationAssignments;
    const records=(learning?f.matches:f.denominatorPeople).filter(r=>
      (learning?r.destinationGroupIds:r.centerIds).includes(group.id)
    ).map(r=>({...r,eventIds:r.events.filter(e=>learning?
      group.mapKeys.includes(e.mapKey)||assignments[e.id]?.includes(group.id):e.mapKey===group.id
    ).map(e=>e.id)}));
    return {kind,group,records};
  }
  function returnToChart(kind,id) {
    return `<a class="chart-return" data-chart-return="${kind}-${safe(id)}" href="#findings/aggregate?row=${kind}-${safe(id)}&amp;lang=${state.lang}">← ${tr('Back to comparison','返回比较图')}</a>`;
  }
  function contributorAudit(f,params) {
    const selected=groupFor(f,params);
    const rows=selected?.records||f.matches;
    const heading=selected ? field(selected.group,'label') : tr('Inspect the contributing records','核对贡献记录');
    const context=selected?`<div class="audit-context">
      <p>${selected.kind==='center'?
        tr('People with a record in this city, including those recorded in only one selected center.','列出在这座城市有记录的人物，包括只在一座所选中心有记录的人。'):
        tr('Only learning records in this destination group are shown. A person may appear in several groups.','仅列出属于该地点组的学习记录。同一人可能出现在多个地点组。')}</p>
      <div>${returnToChart(selected.kind,selected.group.id)}
      <a data-all-records="${safe(f.id)}" href="#findings/${safe(f.id)}?records=all&amp;lang=${state.lang}">${tr('All contributors to the finding','查看该发现的全部贡献人物')} · ${f.matches.length}</a></div></div>`:'';
    return `<details class="finding-audit" id="audit-${safe(f.id)}" ${selected?'open':''}>
      <summary>${safe(heading)} · ${rows.length} ${tr(rows.length===1?'person':'people','人')}</summary>
      ${context}<div class="finding-records">${rows.map(p=>recordRow(p,f.id)).join('')}</div>
      <a class="audit-return" href="${withLanguage('#findings/'+f.id)}">↑ ${tr('Back to finding','返回发现')} · ${safe(field(f,'title'))}</a>
    </details>`;
  }

  function personIndex(records, findingId) {
    return `<ul class="denominator-people">${records.map(r=>`<li><button class="text-link" data-evidence-person="${safe(r.personId)}" data-evidence-events="${safe((r.eventIds||[]).join('|'))}" data-return-finding="${safe(findingId||'')}">${safe(personName(r.personId))}</button></li>`).join('')}</ul>`;
  }
  function denominatorAudit(finding) {
    const all=finding.denominatorPeople || finding.denominatorPersonIds.map(personId=>({personId,eventIds:[]}));
    const matched=new Set(finding.matches.map(r=>r.personId));
    const additional=all.filter(r=>!matched.has(r.personId));
    return `<details class="finding-audit"><summary>${tr('Inspect the denominator','核对完整分母')} · ${all.length}</summary><p class="denominator-note">${safe(field(finding,'denominatorLabel'))}. ${tr('All included people are listed here. Contributing evidence appears above; additional eligible records follow. A missing record is not a negative fact.','这里列出全部纳入人物。贡献统计的证据见上方；其余合格记录列于下方。缺失记录不等于否定事实。')}</p>${personIndex(all,finding.id)}${additional.some(r=>r.eventIds.length)?`<details><summary>${tr('Additional denominator evidence','分母中其他人物的证据')} · ${additional.length}</summary><div class="finding-records">${additional.map(r=>recordRow(r,finding.id)).join('')}</div></details>`:''}</details>`;
  }
  function periodComparison(finding) {
    if(!finding.periodBreakdown)return '';
    return `<section class="period-comparison" aria-label="${tr('Compare the recorded periods','比较各时期的现有记录')}"><h3>${tr('The same question, across periods','同一个问题，放到不同时期')}</h3><p>${safe(field(finding,'periodMethod'))}</p><div class="period-comparison-list">${finding.periodBreakdown.map(row=>`<details class="period-comparison-row" id="period-${safe(row.id)}"><summary><span>${safe(field(row,'label'))}<small>${row.startYear}–${row.endYear}</small></span><strong>${row.numerator}<span> / ${row.denominator}</span></strong><span class="period-coverage">${row.coverage.peopleWithDatedSupportedRecords} ${tr('profiles with dated evidence','人有可定年来源记录')}</span></summary><div class="period-readout">${returnToChart('period',row.id)}<p>${tr(
        `Of ${row.coverage.peopleWithDatedSupportedRecords} people with dated evidence, ${row.denominator} have a qualifying record in a selected center. ${row.numerator?`${row.numerator} of these appear in at least two centers.`:'None of these have records in two centers in this sample.'}`,
        `本期 ${row.coverage.peopleWithDatedSupportedRecords} 人有可定年记录，其中 ${row.denominator} 人在至少一座所选中心有合格记录。${row.numerator?`这 ${row.denominator} 人中，${row.numerator} 人涉及至少两座中心。`:'这组资料中未见涉及两座或以上中心的人物。'}`
      )}</p></div><details class="finding-audit"><summary>${tr('Contributors and sources','贡献人物与来源')} · ${row.numerator}</summary><div class="finding-records">${row.matches.length?row.matches.map(r=>recordRow(r,finding.id)).join(''):`<p>${tr('No multi-center match in this period.','本期未见符合多中心条件的记录。')}</p>`}</div></details><details class="finding-audit"><summary>${tr('Full denominator and event evidence','完整分母及事件依据')} · ${row.denominator}</summary><div class="finding-records">${row.denominatorPeople.map(r=>recordRow(r,finding.id)).join('')}</div></details>${row.boundarySpanningPeople.length?`<details class="finding-audit"><summary>${tr('Intervals crossing this period’s boundary','跨过该时期边界的区间')} · ${row.coverage.boundarySpanningEventCount}</summary><p>${tr('These intervals overlap this period but do not establish continuous presence in every year.','这些区间与本时期相交，并不能证明每年持续在场。')}</p><div class="finding-records">${row.boundarySpanningPeople.map(r=>recordRow(r,finding.id)).join('')}</div></details>`:''}<details class="finding-audit"><summary>${tr('Profiles behind the dated-evidence coverage count','可定年资料覆盖人数的名单')}</summary>${personIndex(row.coverage.peopleWithDatedSupportedRecordIds.map(personId=>({personId})),finding.id)}</details></details>`).join('')}</div><p class="research-caution">${safe(field(finding,'periodLimits'))}</p>${finding.periodDateExclusions.length?`<details class="finding-audit"><summary>${tr('Center records excluded from period assignment','未分配到时期的中心记录')} · ${finding.periodDateExclusions.length} ${tr('people','人')}</summary><div class="finding-records">${finding.periodDateExclusions.map(r=>recordRow(r,finding.id)).join('')}</div></details>`:''}</section>`;
  }
  function renderSynthesis() {
    const synthesis=research.synthesis;
    const paragraphs=synthesis[state.lang==='en'?'paragraphsEn':'paragraphsZh'];
    const title=safe(field(synthesis,'title')).replace(/^Research Synthesis: /,'<span>Research Synthesis:</span> ');
    return `<section class="research-synthesis" id="finding-synthesis" aria-labelledby="synthesis-title"><div class="synthesis-text"><h2 id="synthesis-title">${title}</h2>${paragraphs.map(parts=>`<p>${parts.map(part=>part.href?`<a href="${safe(withLanguage(part.href))}">${safe(part.text)}</a>`:safe(part.text)).join('')}</p>`).join('')}</div></section>`;
  }
  function noteProse(value) {
    // Keep every original character; paragraph boundaries only change presentation.
    const sentences=value.split(/(?<=[。！？])|(?<=[.!?])(?=\s)/);
    const paragraphs=[];
    const limit=state.lang==='en'?240:90;
    sentences.forEach(sentence=>{
      const previous=paragraphs.at(-1);
      if(previous!==undefined&&previous.length+sentence.length<=limit)paragraphs[paragraphs.length-1]+=sentence;
      else paragraphs.push(sentence);
    });
    const emphasis=state.lang==='en'?
      ['Count unique people','Deduplicate by person and city.','count unique people.','documented personal presence','does not establish that a person never studied elsewhere','does not imply holding power','not a causal effect of education']:
      ['按人物去重','按人物与城市去重','事件级来源、明确本人到场','不代表从未在外求学','不等同于掌权','不证明学习导致从政'];
    return `<div class="note-prose">${paragraphs.map(paragraph=>{
      let html=safe(paragraph);
      emphasis.forEach(phrase=>{html=html.replace(safe(phrase),`<strong>${safe(phrase)}</strong>`);});
      return `<p>${html}</p>`;
    }).join('')}</div>`;
  }
  function renderFindings(params) {
    viewNodes.findings.innerHTML=`<header class="research-header"><div><p class="eyebrow">02 / ${tr('FINDINGS','研究发现')}</p><h1 class="findings-title" tabindex="-1">${tr('Patterns, with their evidence.','<span class="finding-title-line">让每个发现，</span><span class="finding-title-line">都能回到证据。</span>')}</h1><p class="research-intro">${safe(field(research.findings,'intro'))}</p></div><span class="vignette book" aria-hidden="true"></span><div class="research-aside"><strong>${research.findings.meta.peopleCount} ${tr('lives','位人物')}</strong>${tr('Three descriptive queries. Different questions use different denominators. These results describe the current records, not all political lives in modern China.','三个描述性查询，不同问题使用不同分母。结果描述当前资料，不能代表中国近现代全部政治人物。')}
        <span class="review-date">${tr('Data reviewed','资料审查')} · ${safe(research.findings.meta.dataAsOf||'')}</span>
        <div class="chapter-links">
          <a href="${withLanguage('#findings/aggregate')}">${tr('Compare places & periods','地点与时期比较')}&nbsp;↓</a>
          <a href="${withLanguage('#findings/synthesis')}">${tr('Research synthesis','研究总结')}&nbsp;↓</a>
        </div>
      </div>
    </header>
    <div class="findings-list">${findings.map((f,index)=>{
      const exceptions=f.institutionOnlyEvidence || [];
      return `<article class="finding-card" id="finding-${safe(f.id)}"><div class="finding-main"><div class="finding-metric"><span class="finding-number">${String(index+1).padStart(2,'0')} / ${tr('Observation','观察')}</span><div class="finding-ratio">${f.numerator}<small> / ${f.denominator}</small></div><div class="finding-metric-label">${safe(field(f,'denominatorLabel'))}</div></div><div><h2>${safe(field(f,'title'))}</h2><p class="finding-claim">${safe(field(f,'claim'))}</p><button type="button" class="finding-evidence-link" data-open-finding-audit="${safe(f.id)}" aria-controls="audit-${safe(f.id)}">${tr('View contributing records','查看贡献记录')} · ${f.matches.length} ${tr('people','人')} <span aria-hidden="true">↓</span></button><div class="finding-notes"><div><h3>${tr('How this was counted','如何统计')}</h3>${noteProse(field(f,'method'))}</div><div><h3>${tr('What this cannot establish','这不能证明什么')}</h3>${noteProse(field(f,'limitations'))}</div></div>${contributorAudit(f,params)}${denominatorAudit(f)}${exceptions.length?`<details class="finding-audit"><summary>${tr('Institution-only qualifications excluded from the count','仅有授予学位的机构记录，未计入')} · ${exceptions.length}</summary><div class="finding-records">${exceptions.map(p=>recordRow(p,f.id)).join('')}</div></details>`:''}${periodComparison(f)}</div></div></article>`;
    }).join('')}</div>${renderAggregateSnapshot()}${renderSynthesis()}<div class="research-download"><a href="data/findings.json" download>${tr('Download the findings & event references','下载发现与事件依据')} ↓</a><a href="${withLanguage('#method')}" data-view="method">${tr('Read the full method','阅读完整方法')} →</a></div>`;
  }
  function coverageMatrix() {
    const rows=research.findings.coverage.periodTierRows;
    const cell=(value)=>value.count?`<details><summary>${value.count}</summary>${personIndex(value.personIds.map(personId=>({personId})),null)}</details>`:'<span class="coverage-empty">0</span>';
    return `<div class="coverage-matrix"><h3>${tr('Who is visible in the sample?','样本覆盖了哪些人物？')}</h3><p>${tr('Counts use profile period tags, not event dates. Overlapping memberships cannot be added. Unresolved includes mixed or unassigned tiers. Expand a cell to see every person.','按人物时期标签统计，不按事件日期统计。重叠归属不可相加；未定包括混合层级与尚未分层者。展开单元格可查看全部人物。')}</p><div class="table-scroll"><table><caption>${tr('People by recorded period and tier','人物时期与层级覆盖')}</caption><thead><tr><th scope="col">${tr('Period','时期')}</th><th scope="col">A</th><th scope="col">B</th><th scope="col">C</th><th scope="col">${tr('Unresolved','未定')}</th><th scope="col">${tr('Total','合计')}</th></tr></thead><tbody>${rows.map(row=>`<tr><th scope="row">${safe(field(row,'label'))}<small>${row.startYear}–${row.endYear}</small></th>${['A','B','C','unresolved'].map(tier=>`<td>${cell(row.tiers[tier])}</td>`).join('')}<td>${row.peopleCount}</td></tr>`).join('')}</tbody></table></div><p class="research-caution">${tr('Empty cells expose sample gaps; they do not mean no such historical actors existed. Coverage is not a measure of historical influence.','空白层级反映样本缺口，并不表示历史上没有这类人物。覆盖人数不是历史影响力指标。')}</p></div>`;
  }
  function passageCoverage() {
    const ids=new Set(findings.flatMap(f=>f.matches.flatMap(m=>m.eventIds)));
    const original=new Set(), extra=new Set();
    Object.values(research.locators.references).forEach(s=>{
      Object.entries(s.events).forEach(([id,entry])=>{
        if(!ids.has(id))return;
        if(entry.en)original.add(id);
        if(entry.related)extra.add(id);
      });
    });
    const additional=[...extra].filter(id=>!original.has(id)).length;
    const text=tr(
      `The three findings draw on ${ids.size} distinct contributing events. For ${original.size}, a reading guide points to a passage or page in at least one cited source. For ${additional} others, the guide points to further reading. These additional texts do not enter the counts.`,
      `三项发现的贡献事件去重后共 ${ids.size} 条，其中 ${original.size} 条已在至少一项原引用中标出段落或页码。另有 ${additional} 条提供补充阅读，补充材料未计入统计。`);
    return `<div class="passage-coverage"><h4>${tr('Finding the passage','如何找到原文')}</h4>
      <p>${text}</p><p>${tr('A passage guide indicates where to look. It cannot guarantee access to the publisher’s site. If highlighting fails, use the section, year or page shown. Where access was limited, some records also offer separately labelled further reading.','原文位置是查阅指引。外部网页可能限制访问或无法自动高亮，可按所列章节、年份或页码查找。部分原站访问受限的记录还单列了补充阅读。')}</p>
      <a href="data/source-locators.json" download>${tr('Download the passage index','下载原文定位索引')} · ${safe(research.locators.checkedOn)} ↓</a></div>`;
  }

  function sourceCoverage() {
    const c=research.findings.coverage;
    return `<div class="source-coverage"><h3>${tr('Current reference coverage','当前事件来源覆盖')}</h3><dl><div><dt>${tr('Supported events','有来源事件')}</dt><dd>${c.supportedEventCount.toLocaleString()}</dd></div><div><dt>${tr('One cited source URL','仅一条来源网址')}</dt><dd>${c.singleReferenceEventCount.toLocaleString()}</dd></div><div><dt>${tr('Two or more source URLs','两条及以上来源网址')}</dt><dd>${c.multipleReferenceEventCount.toLocaleString()}</dd></div><div><dt>${tr('Dates not established','日期未定')}</dt><dd>${c.missingDateEventCount}</dd></div></dl><p>${tr('These figures count distinct URLs explicitly supporting each event. Multiple links may reproduce the same account; this is reference coverage, not a count of independently corroborated facts.','按每条事件中明确支持该事件的不同来源网址去重统计。多条链接可能转载同一材料；这些数字表示引用覆盖，不等同于独立交叉核验的事实数量。')}</p></div>`;
  }
  function methodText(value) {
    return safe(value.replaceAll('{{peopleCount}}',String(research.findings.meta.peopleCount)).replaceAll('{{dataAsOf}}',research.findings.meta.dataAsOf||''));
  }
  function mapCredits(){
    const count=Object.keys(placeReferences.places).length;
    const cityEvents=people.flatMap(p=>p.placeLeads).filter(hasReference).length;
    return `<div class="map-credits"><h3>${tr('Geographic references','地理参考资料')}</h3>
      <p>${tr(
        `The World view locates ${cityEvents} records using ${count} modern locality references. The East Asia view shows the subset in its frame. A university can be represented by its city, a village by its county. For instance, the marker for Liangjiahe uses Yanchuan County. Open a place to see its reference and all associated records.`,
        `世界图用 ${count} 个现代地名参考点标示 ${cityEvents} 条记录。东亚图只呈现图幅内的部分。学校可用所在城市、村庄可用所在县区作方位参照，例如梁家河使用延川县的参考点。点开地点可查阅地名依据和所有关联记录。`)}</p>
      <p>${tr('The opening map and the atlas use selected coordinates from','首页和交互地图的地点参考坐标取自')}
        <a href="https://www.geonames.org/export/" target="_blank" rel="noopener noreferrer">GeoNames</a>
        (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>)${tr(',', '，')}
        ${tr('rounded to 0.01° for display. The date refers to the gazetteer extract.','经纬度四舍五入到 0.01°。下列日期为地名表提取日期。')}
        <a href="data/place-references.json" download>${tr('Download place references','下载地点参考表')} · ${safe(placeReferences.retrieved)} ↓</a></p>
      <p>${tr('The opening map shows four events at three locations. The two Honolulu events share a marker. The location for historical Xiangshan uses the reference for present-day Zhongshan. All geographic maps use modern physical features with no political boundaries. The Pearl River Delta inset enlarges closely spaced places. Map layers from','首页用三个地点标示四条记录。两次檀香山经历共用一个点，历史地名香山采用今中山的参考坐标。各地理图只显示现代自然地理背景，不绘政治边界。珠三角局部图用于分辨相近地点。底图来自')}
        <a href="https://www.naturalearthdata.com/downloads/50m-physical-vectors/" target="_blank" rel="noopener noreferrer">Natural Earth · ${tr('land and water','陆地与水系')} 1:50m</a> ·
        <a href="https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-land/" target="_blank" rel="noopener noreferrer">${tr('land','陆地')} 1:10m</a> ·
        <a href="https://www.naturalearthdata.com/downloads/10m-raster-data/10m-shaded-relief/" target="_blank" rel="noopener noreferrer">${tr('shaded relief','地形晕渲')}</a> ·
        <a href="https://www.naturalearthdata.com/downloads/10m-raster-data/10m-ocean-bottom/" target="_blank" rel="noopener noreferrer">${tr('ocean bottom','海底地形')}</a></p>
      <p>${tr('The paper boat at sea and the three chapter illustrations were generated with OpenAI’s image model for this edition. They interpret the theme of movement and do not document a vessel, an itinerary or an archival object.','封面的海上纸船和三幅章节插画由 OpenAI 图像模型为本版生成，用来表达迁徙主题。画面不作为船只、航线或档案实物的考证依据。')}</p>
      <p>${tr('Opening portrait','首页肖像')} · <a href="${safe(portraitIndex.p_sun_yat_sen.source)}" target="_blank" rel="noopener noreferrer">${tr('Sun Yat-sen, 1911','孙中山，1911 年')}</a> · ${tr('K. T. Thompson, Shanghai, via Wikimedia Commons. Each profile links to its image record. Captions distinguish paintings, reproductions, video frames and memorials. These images are excluded from the event evidence.','上海同生照相馆，取自维基共享资源。每份档案均附图像出处，图注区分绘像、书刊配图、影像截帧和纪念雕像。人物配图不计入事件证据。')}</p></div>`;
  }
  function renderMethod() {
    const contentsOpen=viewNodes.method.querySelector('#methodContents')?.open ?? (window.innerWidth>850);
    viewNodes.method.innerHTML=`<header class="research-header"><div><p class="eyebrow">03 / ${tr('METHOD','研究方法')}</p><h1 tabindex="-1">${safe(field(method,'title'))}</h1><p class="research-intro">${safe(field(method,'intro'))}</p></div><span class="vignette papers" aria-hidden="true"></span><div class="research-aside"><strong>${tr('Sources & data','来源与数据')}</strong>${tr('An exploratory digital humanities project. Source notes, uncertainty and reproducible counts are part of the argument.','一项探索性的数字人文项目。来源说明、不确定性与可复算的统计，都是研究本身的一部分。')}
        <div class="chapter-links">
          <a href="${withLanguage('#method/sources')}">${tr('Reading a source','来源说明')}&nbsp;↓</a>
          <a href="${withLanguage('#method/data')}">${tr('Data downloads','下载研究数据')}&nbsp;↓</a>
        </div>
      </div>
    </header>
    <div class="method-layout"><details id="methodContents" class="method-contents" ${contentsOpen?'open':''}><summary>${tr('Contents','目录')}</summary><nav class="method-index" aria-label="${tr('Method sections','方法章节')}"><p class="method-position" aria-live="off"></p>${method.sections.map((s,i)=>`<a href="${withLanguage('#method/'+s.id)}" data-method-section="${s.id}">${String(i+1).padStart(2,'0')} · ${safe(field(s,'title'))}</a>`).join('')}</nav></details><div>${method.sections.map(s=>`<section class="method-section" id="method-${s.id}" tabindex="-1"><h2>${safe(field(s,'title'))}</h2>${(s['paragraphs'+(state.lang==='en'?'En':'Zh')]||[]).map(p=>`<p>${methodText(p)}</p>`).join('')}${s.bulletsEn?.length?`<ul>${(s.id==='periods'?atlasData.periods.map(p=>field(p,'label')+': '+p.startYear+'–'+p.endYear):s['bullets'+(state.lang==='en'?'En':'Zh')]||[]).map(p=>`<li>${methodText(p)}</li>`).join('')}</ul>`:''}${s.id==='places'?mapCredits():''}${s.id==='tiers'?coverageMatrix():''}${s.id==='sources'?sourceCoverage()+passageCoverage():''}</section>`).join('')}<div class="research-download" id="method-data" tabindex="-1"><a href="data/atlas-data.json" download>${tr('Download the research dataset','下载研究数据')} ↓</a><a href="data/review-coverage.json" download>${tr('View the coverage audit','查看资料覆盖审查')} ↓</a><a href="data/evidence-review.json" download>${tr('Read the evidence correction log','查看证据更正记录')} ↓</a><a href="https://github.com/Shawnxx20100217/power-in-motion" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div></div>`;
    requestAnimationFrame(updateMethodPosition);
  }
  function comparisonHref(findingId,kind,id) {
    const params=new URLSearchParams({[kind]:id,lang:state.lang});
    return `#findings/${findingId}?${params}`;
  }
  function aggregateRows(rows,findingId,kind,scale) {
    return `<ol class="aggregate-bars">${rows.map(row=>{
      const count=row.peopleCount, label=field(row,'label');
      const href=comparisonHref(findingId,kind,row.id);
      return `<li><a class="aggregate-row" href="${safe(href)}" data-chart-row="${kind}-${safe(row.id)}"
        aria-label="${safe(label)} · ${count} ${tr(count===1?'person':'people','人')} · ${tr('show records','查看记录')}">
        <span class="aggregate-row-label">${safe(label)}</span>
        <span class="aggregate-bar" aria-hidden="true"><span style="width:${100*count/scale}%"></span></span>
        <strong>${count}</strong><span class="chart-arrow" aria-hidden="true">→</span></a></li>`;
    }).join('')}</ol>`;
  }
  function periodAggregateRows(f) {
    const rows=f.periodBreakdown;
    const size=Math.max(...rows.map(row=>row.denominator),1);
    return `<ol class="aggregate-periods" style="--sample-size:${size}">${rows.map(row=>{
      const {numerator,denominator}=row;
      const label=field(row,'label');
      const coverage=row.coverage.peopleWithDatedSupportedRecords;
      const dots=Array.from({length:denominator},(_,i)=>`<i${i<numerator?' class="multi"':''}></i>`).join('');
      return `<li><a class="aggregate-period-row" href="${safe(comparisonHref(f.id,'period',row.id))}" data-chart-row="period-${safe(row.id)}">
        <span class="aggregate-period-label">${safe(label)}<small>${row.startYear}–${row.endYear}</small></span>
        <span class="period-people" aria-hidden="true">${dots}</span>
        <strong>${numerator}<small> / ${denominator}</small></strong>
        <span class="aggregate-period-coverage">${tr(`Of ${coverage} people with dated records, `,`${coverage} 人有可定年记录，`)}<span>${tr(`${denominator} qualify`,`其中 ${denominator} 人符合条件`)}</span></span>
        <span class="chart-arrow" aria-hidden="true">→</span></a></li>`;
    }).join('')}</ol>`;
  }
  function renderAggregateSnapshot() {
    const learning=findings.find(f=>f.id==='learning-destinations');
    const centers=findings.find(f=>f.id==='multiple-centers');
    const scale=Math.max(1,...[...learning.destinationGroups,...centers.centerCounts].map(r=>r.peopleCount));
    const more=f=>`<a href="#findings/${safe(f.id)}?lang=${state.lang}">${tr('Full finding','完整发现')} →</a>`;
    return `<section class="aggregate-lens" id="finding-aggregate" aria-labelledby="aggregate-title">
      <header class="aggregate-lens-header">
        <div><p class="eyebrow">${tr('Across the sample','跨人物观察')}</p>
        <h2 id="aggregate-title">${tr('Which places recur across lives?','哪些地点反复出现在不同人的履历中？')}</h2></div>
        <p>${tr('Choose a row to see the people and events behind its count. Both charts use the same scale, from 0 to ','选择任一行，查看对应人物与事件。两图采用相同的人数刻度，从 0 到 ')}${scale}${tr(' people. Groups overlap.',' 人。各组有重叠。')}</p>
      </header>
      <div class="aggregate-lens-grid">
        <section class="aggregate-lens-card">
          <div class="aggregate-lens-card-head"><h3>${tr('Learning destinations','学习地点组')}</h3>
          <p>${tr(`${learning.numerator} of ${learning.denominator} people studied or trained in at least one group.`,`${learning.denominator} 人中有 ${learning.numerator} 人在至少一个地点组有求学或受训记录。`)}</p></div>
          <div>
            ${aggregateRows(learning.destinationGroups,learning.id,'destination',scale)}
            <p class="aggregate-lens-note">${tr('Counted once per person in each of five predefined groups. Do not add rows.','按五个预设地点组分别去重，人数不可相加。')} ${more(learning)}</p>
          </div>
        </section>
        <section class="aggregate-lens-card">
          <div class="aggregate-lens-card-head"><h3>${tr('Selected political centers','所选政治中心')}</h3>
          <p>${safe(field(centers,'claim'))}</p></div>
          <div>
            ${aggregateRows(centers.centerCounts,centers.id,'center',scale)}
            <p class="aggregate-lens-note">${tr('Counted once per person per city. The counts do not rank historical importance.','每人在每座城市只计一次，人数不表示城市的历史重要性。')} ${more(centers)}</p>
          </div>
        </section>
        <section class="aggregate-lens-card aggregate-period-card">
          <div class="aggregate-lens-card-head"><h3>${tr('Multi-center records by period','按时期比较多中心记录')}</h3>
            <p>${tr('Each symbol represents one person with a dated record of political, military or career activity in Beijing, Nanjing or Guangzhou. The fraction shows how many appear in at least two cities.','每个符号代表一人。只计本期在北京、南京或广州有政治、军政或职业活动记录且时间可考的人。分母是这组人数，分子是其中涉及至少两座城市的人数。')}</p>
            <div class="period-symbols"><span><i class="multi"></i>${tr('Two or more centers','至少两座中心')}</span><span><i></i>${tr('One center','一座中心')}</span></div>
          </div>
          ${periodAggregateRows(centers)}
          <p class="aggregate-lens-note">${tr('Dated coverage also includes records outside these cities. Periods overlap and denominators differ. Rows cannot be added or read as a trend or a migration rate.','可定年记录的覆盖人数也包括这些中心以外的记录。时期彼此重叠，分母不同，人数不可相加，也不能据此推算趋势或迁移率。')} ${more(centers)}</p>
        </section>
      </div></section>`;
  }

  function updateMethodPosition() {
    if(activeView!=='method')return;
    const offset=document.querySelector('.topbar').getBoundingClientRect().height+48;
    const sections=[...viewNodes.method.querySelectorAll('.method-section')];
    const atEnd=window.scrollY+innerHeight>=document.documentElement.scrollHeight-2;
    const current=atEnd?sections.at(-1):sections.filter(s=>s.getBoundingClientRect().top<=offset).at(-1)||sections[0];
    if(!current)return;
    const sectionId=current.id.replace('method-','');
    viewNodes.method.querySelectorAll('[data-method-section]').forEach(a=>{
      const active=a.dataset.methodSection===sectionId;a.classList.toggle('active',active);
      if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
    });
    // Scrolling the article should never hide the active section in a
    // short laptop window or move keyboard focus inside the contents.
    const index=viewNodes.method.querySelector('.method-index');
    const link=index.querySelector('[aria-current="location"]');
    if(link&&index.clientHeight&&index.scrollHeight>index.clientHeight&&!index.contains(document.activeElement)){
      const row=link.getBoundingClientRect(),box=index.getBoundingClientRect();
      if(row.top<box.top)index.scrollTop+=row.top-box.top;
      if(row.bottom>box.bottom)index.scrollTop+=row.bottom-box.bottom;
    }
    const position=viewNodes.method.querySelector('.method-position');
    position.textContent=tr('Reading','正在阅读')+' '+String(sections.indexOf(current)+1).padStart(2,'0')+' / '+sections.length;
  }
  function renderNavigation() {
    const names={atlas:tr('Atlas','地图'),findings:tr('Findings','发现'),method:tr('Method','方法')};
    const atHome=!location.hash.split('?')[0].replace('#','');
    document.querySelectorAll('.site-nav [data-view]').forEach(a=>{
      const key=a.dataset.view;
      a.textContent=names[key];
      a.href=withLanguage(atlasHash('#'+key));
      if(key===activeView&&!atHome)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    document.querySelector('[data-home]').setAttribute('aria-current',atHome?'page':'false');
    document.querySelector('meta[name="theme-color"]').content=atHome?'#06172f':'#f8f7f1';
    document.getElementById('startTour').textContent=tr('90-second tour','90 秒导览');
    document.getElementById('guidedMode').textContent=tr('90-second tour','90 秒导览');
    document.getElementById('heroResearchLine').innerHTML=`<span>${quality.people} ${tr('people','位人物')}<i aria-hidden="true"></i>${research.findings.meta.eventCount.toLocaleString('en')} ${tr('sourced events','条有来源事件')}</span><a href="${withLanguage('#findings')}" data-view="findings">${tr('Findings','研究发现')}</a>`;
    const origin=history.state?.origin;
    const fromMethod=origin?.mark.kind==='method';
    const fromOpening=origin?.mark.kind==='home'&&!!origin.mark.target&&!!activeEvidence;
    const showReturn=!!returnFinding||fromMethod;
    const back=fromMethod?tr('Back to method','返回方法'):tr('Back to finding','返回发现');
    const evidenceReturn=document.getElementById('evidenceReturn');
    evidenceReturn.innerHTML=showReturn?`<button data-back-finding="${safe(returnFinding||'')}">← ${back}</button>`:'';
    evidenceReturn.hidden=!showReturn;
    const button=document.querySelector('#recordContext .profile-map-return');
    if(button){
      button.toggleAttribute('data-back-map',!showReturn&&!fromOpening);
      button.toggleAttribute('data-back-opening',fromOpening);
      if(showReturn)button.dataset.backFinding=returnFinding||'';
      else button.removeAttribute('data-back-finding');
      const fromList=origin?.mark?.map?.placeKey===OFF_INDEX;
      button.textContent=fromOpening?tr('← Back to opening','← 返回开篇'):showReturn?'← '+back:fromList?tr('← Back to records','← 返回记录'):tr('↑ Back to map','↑ 返回地图');
    }
    document.title=activeView==='atlas'?tr('Power in Motion — A Digital Atlas of Modern China','权力迁徙图 · 中国近现代政治人物地图'):names[activeView]+' · '+tr('Power in Motion','权力迁徙图');
  }
  function restoreEvidence() {
    if(!activeEvidence||activeEvidence.personId!==state.selectedId)return;
    const events=activeEvidence.eventIds.map(id=>selectedPerson().placeLeads.find(e=>e.id===id)).filter(Boolean);
    events.forEach((event,index)=>{
      const row=document.getElementById('event-'+event.id);
      if(!row)return;
      row.classList.add('evidence-focus');
      const detail=row.querySelector('.event-evidence');
      if(detail)detail.open=true;
      if(events.length<2||row.querySelector('.related-events'))return;
      const jump=(i,direction)=>{
        const target=events[i];
        if(!target)return '';
        const when=eventYear(target)??tr('Undated','日期未定');
        const text=direction<0?tr('← Previous','← 上一条'):tr('Next','下一条');
        return `<button type="button" data-related-event="${safe(target.id)}"
          aria-label="${text} · ${safe(when)} · ${safe(field(target,'title'))}">${text} · ${safe(when)}${direction>0?' →':''}</button>`;
      };
      row.querySelector(':scope > span').insertAdjacentHTML('afterend',`<div class="related-events">
        <span>${tr('Selected','所选记录')} ${index+1} / ${events.length}</span>
        ${jump(index-1,-1)}${jump(index+1,1)}</div>`);
    });
  }
  function restoreAtlasLanguage(mark) {
    if(mark.top){if(mark.scroll<12)window.scrollTo(0,0);return;}
    dossier.querySelectorAll('details').forEach((d,i)=>d.open=mark.open.includes(i));
    const entry=mark.placeEvent&&document.querySelector(`[data-open-event="${CSS.escape(mark.placeEvent)}"]`);
    const node=entry||(mark.anchor==='workspace'?document.querySelector('.workspace'):document.getElementById(mark.anchor));
    if(entry){openAncestors(entry);scrollToNode(entry);return;}
    if(!node||!node.getBoundingClientRect().height)return;
    const offset=node.matches('.path-item,#chronology,#sourceSummary')?Math.min(innerHeight*.35,Math.max(12,mark.offset)):mark.offset;
    window.scrollTo({top:window.scrollY+node.getBoundingClientRect().top-recordOffset(node)-offset,behavior:'instant'});
    holdReadingPosition(node);
  }
  function updateViews() {
    const newLanguage=lastLanguage!==state.lang;
    if(newLanguage||renderedGroup!==currentGroup()){
      renderFindings(hashParams());
      indexReadingTargets(viewNodes.findings);
      renderedGroup=currentGroup();
    }
    if(newLanguage){
      renderMethod();
      indexReadingTargets(viewNodes.method);
      lastLanguage=state.lang;
      for(const key of ['method','findings']){
        viewNodes[key].setAttribute('aria-label',key==='method'?tr('Method','方法'):tr('Findings','研究发现'));
      }
    }
    renderNavigation();
    restoreEvidence();
    if(tour.active)renderTour();
  }
  window.researchRefresh=function(){
    if(renderingRoute)return;
    const mark=languageMark;languageMark=null;
    if(mark){
      history.replaceState(history.state,'',withLanguage(location.hash));
      lastRoute=location.href;
    }else if(activeEvidence && (activeEvidence.personId!==state.selectedId || state.search || state.layer!=='all' || state.period!=='all' || state.verifiedOnly || state.mode!=='guided')){
      // A manual map selection should never carry an old event or finding URL.
      activeEvidence=null;returnFinding=null;
      history.replaceState(null,'',withLanguage(atlasHash('#atlas')));
      lastRoute=location.href;
    }
    updateViews();
    if(!mark)return;
    if(tour.active){scrollToNode(panel);return;}
    if(activeView==='atlas')restoreAtlasLanguage(mark);
    else restoreReading(mark,false);
  };
  function focusAt(node){
    if(!node)return;
    if(!node.matches('a,button,summary,input,[tabindex]'))node.tabIndex=-1;
    node.focus({preventScroll:true});
  }
  function scrollResearch(section,params,focus){
    const id=(activeView==='findings'?'finding-':'method-')+section;
    let target=section?document.getElementById(id):null;
    if(activeView==='findings'){
      const f=findings.find(f=>f.id===section);
      const period=f?.periodBreakdown?.find(row=>row.id===params.get('period'));
      if(period){
        const row=document.getElementById('period-'+period.id);
        row.open=true;
        const audits=row.querySelectorAll(':scope > .finding-audit');
        audits[0].open=period.numerator>0;
        audits[1].open=period.numerator===0;
        target=row.querySelector('summary');
      }else if(f&&(groupFor(f,params)||params.get('records')==='all')){
        const audit=document.getElementById('audit-'+section);
        audit.open=true;
        target=audit.querySelector('summary');
      }
      if(section==='aggregate'&&params.get('row')){
        const row=document.querySelector(`[data-chart-row="${CSS.escape(params.get('row'))}"]`);
        if(row)target=row;
      }
    }
    if(target){
      scrollToNode(target);
      if(focus){
        const focusTarget=target.id==='method-data'?target.querySelector('a'):
          target.matches('summary,[data-chart-row]')?target:target.querySelector('h2,h3');
        focusAt(focusTarget||target);
      }
    }else{
      window.scrollTo({top:0,behavior:'instant'});
      if(focus)focusAt(viewNodes[activeView].querySelector('h1'));
    }
    if(activeView==='method')updateMethodPosition();
  }
  let lastRoute='', routeVersion=0;
  function atlasHash(hash){
    if(hash.split('?')[0]!=='#atlas')return hash;
    const params=new URLSearchParams(hash.split('?')[1]||'');
    if(params.get('person')||params.has('frame'))return hash;
    if(state.frame!=='east')params.set('frame',state.frame);
    return '#atlas'+(params.size?'?'+params:'');
  }
  window.atlasFrameChange=()=>{
    if(activeView!=='atlas')return;
    const params=hashParams();
    if(location.hash.split('?')[0]!=='#atlas'||params.get('person'))return;
    if(state.frame==='east')params.delete('frame');else params.set('frame',state.frame);
    history.replaceState(history.state,'',withLanguage('#atlas?'+params));
    lastRoute=location.href;
    renderNavigation();
  };
  function savePosition(trigger) {
    const mark=readingMark(trigger);
    history.replaceState({...history.state,mark},'');
    return {hash:location.hash,mark};
  }
  function visit(hash,{trigger=null,origin=null,mark=null}={}) {
    const next=withLanguage(atlasHash(hash));
    if(!origin)savePosition(trigger);
    const data={origin,mark};
    if(next===location.hash)history.replaceState(data,'',next);
    else history.pushState(data,'',next);
    routeFromHash();
  }
  function navigate(view,options={}) {
    visit('#'+view+(options.section?'/'+encodeURIComponent(options.section):''),options);
  }
  function openEvidence(personId,eventIds=[],findingId=null,{trigger=null}={}) {
    if(!peopleById.has(personId))return;
    const params=new URLSearchParams({person:personId,lang:state.lang});
    if(eventIds.length)params.set('events',eventIds.join('|'));
    if(findingId)params.set('finding',findingId);
    visit('#atlas?'+params,{origin:savePosition(trigger)});
  }
  window.atlasOpenRecord=openEvidence;
  function returnToOrigin(map=false){
    const origin=history.state?.origin;
    if(origin&&['findings','method','home'].includes(origin.mark.kind)&&!map){
      // A real back traversal also leaves the event available with Forward.
      returnLanguage=state.lang;
      history.back();
      return;
    }
    if(!map&&returnFinding){navigate('findings',{section:returnFinding});return;}
    if(origin?.mark.kind==='place'){
      state.frame=origin.mark.map.frame||'east';
      const fromList=origin.mark.map.placeKey===OFF_INDEX;
      visit('#atlas',{mark:{...origin.mark,kind:fromList?'place':'map'}});
    }else if(activeEvidence)visit('#atlas');
    else window.atlasScrollMap();
  }
  function restoreMap(mark) {
    if(!mark?.map)return;
    const lang=state.lang;
    Object.assign(state,mark.map,{lang});
    personSearch.value=state.search;
    disclosure.open=!compactFilters.matches||mark.filtersOpen;
  }
  function routeFromHash(initial=false){
    const version=++routeVersion;
    if(returnLanguage){
      state.lang=returnLanguage;
      history.replaceState(history.state,'',withLanguage(location.hash));
      returnLanguage=null;
    }
    lastRoute=location.href;
    const [path,query='']=location.hash.slice(1).split('?');
    const [view,component='']=path.split('/');
    const params=new URLSearchParams(query);
    const mark=initial?null:history.state?.mark;
    let section='';
    try{section=decodeURIComponent(component);}catch{}
    if(['en','zh'].includes(params.get('lang')))state.lang=params.get('lang');
    activeView=Object.hasOwn(viewNodes,view)?view:'atlas';
    Object.entries(viewNodes).forEach(([key,node])=>node.hidden=key!==activeView);
    hero.hidden=activeView!=='atlas';
    activeEvidence=null;returnFinding=null;
    const person=view==='atlas'?peopleById.get(params.get('person')):null;
    const isHome=!view;
    if(person){
      const ids=new Set(person.placeLeads.map(e=>e.id));
      const eventIds=[...new Set((params.get('events')||'').split('|').filter(id=>ids.has(id)))];
      const current=eventIds.includes(params.get('focus'))?params.get('focus'):eventIds[0];
      activeEvidence={personId:person.id,eventIds,current};
      returnFinding=findings.find(f=>f.id===params.get('finding'))?.id||null;
      Object.assign(state,{period:'all',timeScope:'period',placeKey:null,layer:'all',mode:'guided',search:'',verifiedOnly:false,selectedId:person.id});
      personSearch.value='';
    }else if(activeView==='atlas'){
      if(view==='atlas')state.frame=['world','schematic'].includes(params.get('frame'))?params.get('frame'):'east';
      restoreMap(mark);
    }
    renderingRoute=true;
    try{syncUI();}finally{renderingRoute=false;}
    if(mark?.map)miniList.scrollTop=mark.listScroll;
    const readingLink=mark?.linkId&&document.getElementById(mark.linkId);
    updateViews();
    if(activeView!=='atlas'){
      if(!restoreReading(mark))scrollResearch(section,params,!initial);
    }else if(readingLink){
      window.scrollTo({top:mark.scroll,behavior:'instant'});
      if(!positioned(readingLink))scrollToNode(readingLink);
      focusAt(readingLink);
    }else if(person){
      window.atlasShowRecord([activeEvidence.current],!initial);
      if(tour.active){dockTour();scrollToNode(panel);}
    }else if(mark?.kind==='place'){
      const button=document.querySelector(`[data-open-event="${CSS.escape(mark.target)}"]`);
      if(button){openAncestors(button);scrollToNode(button);focusAt(button);}else window.atlasScrollMap();
    }else if((isHome&&mark?.kind!=='map')||(mark?.kind==='home'&&mark.target)){
      window.scrollTo({top:mark?.target ? mark.scroll : 0,behavior:'instant'});
      const trigger=mark?.target&&document.querySelector(`[data-hero-event="${CSS.escape(mark.target)}"]`);
      if(trigger){
        const pos=trigger.getBoundingClientRect();
        if(pos.top<headerHeight()+6||pos.bottom>innerHeight-6)scrollToNode(trigger);
      }
      if(!initial)focusAt(trigger||hero.querySelector('h1'));
    }else{
      const workspace=document.querySelector('.workspace');
      scrollToNode(workspace);
      if(!initial)focusAt(document.getElementById('filterToggle'));
    }
    requestAnimationFrame(()=>{
      if(version!==routeVersion)return;
      if(activeView==='method')updateMethodPosition();
      if(person&&!tour.active&&!readingLink){
        const node=activeEvidence&&document.getElementById('event-'+activeEvidence.current);
        if(node && Math.abs(node.getBoundingClientRect().top-recordOffset(node)-24)>3)scrollToNode(node);
      }
    });
  }

  function stopTimer(){if(tour.timer){clearInterval(tour.timer);tour.timer=null;}}
  function setAutoplay(on){tour.auto=on;stopTimer();if(on)tour.timer=setInterval(()=>{
    if(document.hidden)return;
    tour.remaining=Math.max(0,tour.remaining-1);
    const timer=panel.querySelector('.tour-clock');if(timer)timer.textContent=String(tour.remaining)+'s';
    if(!tour.remaining){if(tour.index<tourSpec.steps.length-1)goTour(tour.index+1);else closeTour();}
  },1000);renderTour();}
  function closeTour(){stopTimer();tour.active=false;tour.auto=false;panel.hidden=true;document.body.classList.remove('touring');document.documentElement.style.removeProperty('--tour-height');document.getElementById('startTour').focus({preventScroll:true});}
  function dockTour(){
    if(!tour.active)return;
    const action=tourSpec.steps[tour.index].action;
    let target=null;
    if(activeView==='method')target=document.getElementById('method-'+(action.kind==='method'?action.sectionId:method.sections[0].id));
    if(activeView==='findings')target=document.getElementById('finding-'+(action.kind==='finding'&&action.findingId!=='first'?action.findingId:findings[0].id));
    if(activeView==='atlas'){
      if(activeEvidence?.personId===state.selectedId)target=activeEvidence.eventIds.map(id=>document.getElementById('event-'+id)).find(Boolean);
      target=target||document.querySelector('.map-panel');
    }
    if(target?.classList.contains('map-panel'))target.prepend(panel);
    else if(target&&target!==panel&&target.parentElement)target.before(panel);
    else viewNodes[activeView].prepend(panel);
  }
  function renderTour(){
    if(!tour.active)return;const step=tourSpec.steps[tour.index];
    const focusAction=panel.contains(document.activeElement)?document.activeElement.dataset.tour:(document.activeElement===document.body?tour.lastFocusAction:null);
    panel.hidden=false;
    panel.innerHTML=`<div class="tour-top"><span>${tr('Guided tour','研究导览')} · ${tour.index+1} / ${tourSpec.steps.length} · <span class="tour-clock">${tour.remaining}s</span></span><button class="tour-close" data-tour="close">${tr('Close','关闭')} ×</button></div><h2 id="tourTitle">${safe(field(step,'title'))}</h2><p>${safe(field(step,'body'))}</p><div class="tour-progress" aria-hidden="true"><span style="width:${(tour.index+1)/tourSpec.steps.length*100}%"></span></div><div class="tour-controls"><button data-tour="previous" ${tour.index===0?'disabled':''}>← ${tr('Back','上一步')}</button><button data-tour="auto" aria-pressed="${tour.auto}">${tour.auto?tr('Pause','暂停'):tr('Auto-play','自动播放')}</button><button data-tour="next">${tour.index===tourSpec.steps.length-1?tr('Finish','完成'):tr('Next','下一步')} →</button></div><p class="tour-hint">${tr('About 90 seconds on auto-play. Use Back and Next to set your own pace.','自动播放约 90 秒。也可以用上一步、下一步逐项核对。')}</p>`;
    dockTour();
    if(focusAction){const button=panel.querySelector('[data-tour="'+focusAction+'"]');if(button&&!button.disabled)button.focus({preventScroll:true});}
  }
  function goTour(index,focusAction=null){
    tour.index=index;tour.remaining=tourSpec.steps[index].durationSeconds;
    const action=tourSpec.steps[index].action;
    if(action.kind==='method')navigate('method',{section:action.sectionId});
    if(action.kind==='person')openEvidence(action.personId,[action.eventId]);
    if(action.kind==='finding')navigate('findings',{section:action.findingId==='first'?findings[0].id:action.findingId});
    if(action.kind==='atlas'){
      state.period='all';state.timeScope='period';state.placeKey=null;state.layer='all';state.search='';state.verifiedOnly=false;state.mode='explore';personSearch.value='';returnFinding=null;activeEvidence=null;syncUI();
      document.querySelectorAll('[data-mode]').forEach(button=>button.classList.toggle('active',button.dataset.mode==='explore'));
      navigate('atlas');
    }
    renderTour();
    requestAnimationFrame(()=>{dockTour();scrollToNode(panel);if(focusAction){const control=panel.querySelector('[data-tour="'+focusAction+'"]');if(control&&!control.disabled)control.focus({preventScroll:true});}});
  }
  function startTour(){stopTimer();tour={active:true,index:0,auto:false,remaining:20,timer:null};document.body.classList.add('touring');goTour(0,'next');}
  document.addEventListener('click',event=>{
    const target=event.target.closest('button,a');if(!target)return;
    if(event.defaultPrevented || event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    if(target.hasAttribute('data-home')){
      event.preventDefault(); if(tour.active)closeTour();
      visit('#',{trigger:target});return;
    }
    if(target.dataset.view){
      event.preventDefault(); if(tour.active)closeTour();
      navigate(target.dataset.view,{trigger:target});return;
    }
    if(target.dataset.methodSection){
      event.preventDefault();navigate('method',{section:target.dataset.methodSection,trigger:target});return;
    }
    if(target.dataset.openFindingAudit||target.dataset.allRecords){
      event.preventDefault();
      const id=target.dataset.openFindingAudit||target.dataset.allRecords;
      visit('#findings/'+id+'?records=all',{trigger:target});return;
    }
    if(target.dataset.chartReturn){
      event.preventDefault();visit('#findings/aggregate?row='+target.dataset.chartReturn,{trigger:target});return;
    }
    if(target.tagName==='A'&&/^#(findings|method|atlas)\b/.test(target.getAttribute('href')||'')){
      event.preventDefault();visit(target.hash,{trigger:target});return;
    }
    if(target.dataset.evidencePerson){
      if(tour.active)setAutoplay(false);
      openEvidence(target.dataset.evidencePerson,(target.dataset.evidenceEvents||'').split('|').filter(Boolean),target.dataset.returnFinding,{trigger:target});return;
    }
    if(target.hasAttribute('data-back-finding')||target.hasAttribute('data-back-opening'))returnToOrigin();
    if(target.hasAttribute('data-back-map'))returnToOrigin(true);
    if(target.dataset.relatedEvent&&activeEvidence?.eventIds.includes(target.dataset.relatedEvent)){
      const id=target.dataset.relatedEvent;
      activeEvidence.current=id;
      const params=hashParams();
      if(id===activeEvidence.eventIds[0])params.delete('focus');else params.set('focus',id);
      history.replaceState(history.state,'','#atlas?'+params);
      lastRoute=location.href;
      window.atlasShowRecord([id]);
    }

    if(target.id==='startTour'||target.id==='guidedMode'){event.preventDefault();startTour();}
    if(target.dataset.tour){
      const action=target.dataset.tour;
      if(action==='close')closeTour();
      if(action==='auto')setAutoplay(!tour.auto);
      if(action==='previous'&&tour.index>0){setAutoplay(false);goTour(tour.index-1,'previous');}
      if(action==='next'){if(tour.index===tourSpec.steps.length-1)closeTour();else{setAutoplay(false);goTour(tour.index+1,'next');}}
    }
    if(tour.active&&target.tagName==='A'&&/^https?:/.test(target.href))setAutoplay(false);
  });
  document.addEventListener('focusin',e=>{if(e.target?.dataset?.tour)tour.lastFocusAction=e.target.dataset.tour;});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&tour.active)closeTour();});
  let methodScrollPending=false;
  window.addEventListener('scroll',()=>{if(activeView==='method'&&!methodScrollPending){methodScrollPending=true;requestAnimationFrame(()=>{updateMethodPosition();methodScrollPending=false;});}},{passive:true});
  matchMedia('(max-width:850px)').addEventListener('change',event=>{const contents=document.getElementById('methodContents');if(contents)contents.open=!event.matches;});
  // A fragment traversal may fire both events for a single history entry.
  function historyRoute(){
    if(tour.active)closeTour();
    routeFromHash();
  }
  window.addEventListener('hashchange',()=>{if(location.href!==lastRoute)historyRoute();});
  window.addEventListener('popstate',historyRoute);
  routeFromHash(true);
})();
