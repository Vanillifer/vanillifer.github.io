projects.push({"id":"pulled-apart","name":"Pulled Apart","type":"Unreal","tags":["Unreal Engine","Blueprints","Perforce"],"role":"Gameplay Programmer � Team of 12 � 7 weeks","summary":"Two players share one living rag doll. Each controls an arm and a leg on one side of its body, and together they must navigate obstacles and escape a witch's hut before she catches them.","image":"https://i.ytimg.com/vi/TE3M-76yghQ/hqdefault.jpg","tone":"#6b5845","details":[["Shared character controller","I worked on the character controller with the lead programmer, focusing on the upper body. I built the Blueprint controls for independent arm movement: one player moves the left arm with the mouse, while the other moves the right arm with the gamepad's right stick. Both inputs control limbs on the same character."],["Layered music and gameplay triggers","I built a music manager in Blueprints to support a dynamic score with multiple layers. I worked with the composers and designers, set up trigger volumes for in-game effects, and helped debug and improve other gameplay systems."],["Getting the core controls ready for release","Integrating both players' inputs into one character controller took repeated testing and iteration with the lead programmer. We focused on getting shared limb control working for the release. Grabbing objects and climbing were planned extensions that stayed out of the seven-week build."]]});
projects.push({"id":"evillution","name":"Evillution","type":"Unity","tags":["Unity","C#","Android","Perforce","GitHub"],"trailerId":"5x8C3_6Tf6M","image":"https://i.ytimg.com/vi/5x8C3_6Tf6M/hqdefault.jpg","summary":"Play as a mad scientist who brews potions for a monster companion and tests their effects in turn-based battles. Changing the order of the same ingredients can change the potion you brew."});
const root = "";
const hero = projects.find(p => p.id === 'heroes-of-the-depth');
hero.image = 'https://img.itch.zone/aW1nLzMwNzYzNTgwLnBuZw==/original/SYBv5C.png';
hero.video = root + hero.video;
const start = 1.25;

function youtubeTrailer(project, isPreview = false) {
  const videoId = project.trailerId ?? 'TE3M-76yghQ';
  const params = new URLSearchParams({ playsinline: '1' });
  if (isPreview) {
    for (const [key, value] of Object.entries({
      autoplay: '1', mute: '1', controls: '0', disablekb: '1', loop: '1', playlist: videoId
    })) params.set(key, value);
  }
  const player = el('iframe');
  player.title = project.name + ' gameplay trailer';
  player.src = 'https://www.youtube-nocookie.com/embed/' + videoId + '?' + params;
  player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  player.allowFullscreen = true;
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  return player;
}

function trailerCard(project, card) {
  const frame = media(project);
  frame.classList.add('trailer-card');
  const hover = matchMedia('(any-hover: hover) and (prefers-reduced-motion: no-preference)');
  let player;

  function stopPreview() {
    player?.remove();
    player = undefined;
  }

  card.addEventListener('pointerenter', event => {
    if (!hover.matches || event.pointerType === 'touch' || player) return;
    player = youtubeTrailer(project, true);
    player.tabIndex = -1;
    player.setAttribute('aria-hidden', 'true');
    player.addEventListener('load', event => event.currentTarget.classList.add('loaded'), { once: true });
    frame.append(player);
  });
  card.addEventListener('pointerleave', stopPreview);
  hover.addEventListener('change', stopPreview);
  return frame;
}

function detailMedia(project) {
  if (project.id !== 'pulled-apart' && !project.trailerId) return media(project);
  const frame = el('div', 'media trailer-detail');
  frame.append(youtubeTrailer(project));
  return frame;
}

function cardMedia(p, card) {
  if (p.id === 'pulled-apart' || p.trailerId) return trailerCard(p, card);
  if (p !== hero) return media(p);
  const frame = el('div', 'media card-media');
  const poster = el('img');
  poster.src = p.image;
  poster.alt = p.name;
  const video = el('video');
  video.src = root + 'assets/videos/heroes-combat.mp4#t=' + start;
  video.muted = true;
  video.playsInline = true;
  video.preload = 'none';
  video.setAttribute('aria-hidden', 'true');
  frame.append(poster, video);

  const hover = matchMedia('(any-hover: hover) and (prefers-reduced-motion: no-preference)');
  let active = false;
  let timer;
  function showPoster() {
    active = false;
    frame.classList.remove('playing');
    clearTimeout(timer);
    timer = setTimeout(() => video.pause(), 300);
  }
  card.addEventListener('pointerenter', event => {
    if (!hover.matches || event.pointerType === 'touch') return;
    active = true;
    clearTimeout(timer);
    video.play().catch(showPoster);
  });
  video.addEventListener('playing', () => {
    if (active) frame.classList.add('playing');
  });
  video.addEventListener('ended', () => {
    if (!active) return;
    video.currentTime = start;
    video.play().catch(showPoster);
  });
  video.addEventListener('error', showPoster);
  card.addEventListener('pointerleave', showPoster);
  hover.addEventListener('change', showPoster);
  return frame;
}

function facts(project = hero) {
  const list = el('ul', 'facts');
  const paths = [
    ['Role', 'Gameplay Programmer', 'M3 8h18v12H3z M8 8V5h8v3 M3 12h18'],
    ['Team', (project === hero ? 'Team of 10' : 'Team of 12'), 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M22 21v-2a4 4 0 0 0-3-4 M9 3a4 4 0 1 0 .01 8A4 4 0 0 0 9 3 M17 3a4 4 0 0 1 0 8'],
    ['Duration', (project === hero ? '4 weeks' : '7 weeks'), 'M12 2a10 10 0 1 0 .01 20A10 10 0 0 0 12 2 M12 6v6l4 2'],
  ];
  for (const [label, value, shape] of paths) {
    const item = el('li');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', shape);
    svg.append(path);
    item.append(svg, el('span', 'sr-only', label + ': '), el('span', '', value));
    list.append(item);
  }
  return list;
}

const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e};function media(p){const m=el('div','media');if(p.video){const v=el('video');v.src=p.video+(p===hero?'#t=0.65':'');v.muted=true;v.loop=true;v.playsInline=true;v.preload='none';if(p.image)v.poster=p.image;m.append(v)}else if(p.image){const i=el('img');i.src=p.image;i.alt=p.name;i.loading='lazy';m.append(i)}else{const a=el('div','art');a.style.setProperty('--tone',p.tone);a.append(el('span','',p.name.split(' ').map(s=>s[0]).join('')));m.append(a,el('span','placeholder','PROJECT MEDIA TO BE ADDED'))}return m}function tags(p){const t=el('div','tags');p.tags.forEach(x=>{const isSourceLink=x==='C++'&&p.sourceFiles&&document.querySelector('#detail');const tag=el(isSourceLink?'a':'span','',x);if(isSourceLink){tag.href='#source-code';tag.setAttribute('aria-label','C++ - view source code');}t.append(tag)});return t}const grid=document.querySelector('#projects-grid');if(grid){for(const p of projects.filter(project => project.showOnHome !== false)){const a=el('a','project'+(p.featured?' featured':''));a.href='project.html?id='+encodeURIComponent(p.id);a.dataset.type=p.type;const b=el('div','body');b.append(el('div','eyebrow',p.sectionLabel??(p.id==='pulled-apart'?'Unreal / Local Co-op':p.type+' / Gameplay & Technology')),el('h3','',p.name),el('p','',p.summary),tags(p));const f=el('div','foot');f.append((p===hero||p.id==="pulled-apart"||p.id==="evillution")?facts(p):el('span','',p.role),el('span','project-cta','View project'));b.append(f);a.append(cardMedia(p,a),b);grid.append(a)}document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));grid.querySelectorAll('.project').forEach(a=>a.hidden=b.dataset.filter!=='All'&&a.dataset.type!==b.dataset.filter)}))}const detail=document.querySelector('#detail');if(detail){const p=projects.find(x=>x.id===new URLSearchParams(location.search).get('id'));if(!p){detail.append(el('h1','','Project not found'))}else{document.title=p.name+' | Jennifer Borgny';detail.append(el('h1','',p.name),(p===hero||p.id==="pulled-apart"||p.id==="evillution")?facts(p):el('div','eyebrow',p.role),el('p','lead',p.summary),tags(p),detailMedia(p),el('h2','','Technical focus'));const list=el('ul');if(p.id==='evillution'){renderEvillution()}else if(p.id==='pulled-apart'){renderPulledApart(p)}else{p.details.forEach(x=>list.append(el('li','',x)));detail.append(list,el('p','','Additional project documentation and gameplay media will be added.'));}const v=detail.querySelector('video');if(v)v.controls=true}}

const heroesProject = projects.find(project => project.id === 'heroes-of-the-depth');
if (detail && heroesProject && new URLSearchParams(location.search).get('id') === heroesProject.id) {
  detail.classList.add('heroes-detail');
  const projectLinks = el('div', 'project-links');
  const itchLink = el('a', 'btn', 'Play / download on itch.io');
  itchLink.href = 'https://futuregames.itch.io/heroesofthedepth';
  projectLinks.append(itchLink);
  detail.querySelector('.tags').after(projectLinks);
  const placeholder = [...detail.querySelectorAll('p')].find(node => node.textContent === 'Additional project documentation and gameplay media will be added.');
  if (placeholder) placeholder.remove();
  const showcase = detail.querySelector('.media');
  const fullVideo = showcase.querySelector('video');
  fullVideo.preload = 'metadata';
  fullVideo.setAttribute('aria-label', 'Heroes of the Depth full gameplay showcase');
  showcase.before(el('h2', '', 'Gameplay systems showcase'));
  const systems = el('div', 'systems');
  for (const system of heroesProject.systems) {
    const row = el('section', 'system-row');
    const copy = el('div', 'system-copy');
    copy.append(el('h2', '', system.title), el('p', '', system.description));
    const figure = el('figure', 'system-clip');
    const video = el('video');
    video.src = root + 'assets/videos/' + system.video + '#t=' + start;
    video.controls = true;
    video.muted = true;

    video.playsInline = true;
    video.preload = 'auto';
    video.addEventListener('loadedmetadata', () => {
      video.currentTime = Math.min(start, video.duration / 2);
    }, { once: true });
    video.setAttribute('aria-label', system.title + ' gameplay demonstration');
    figure.append(video, el('figcaption', '', system.title + ' � Gameplay demonstration'));
    row.append(copy, figure);
    systems.append(row);
  }
  detail.append(systems);
}

if (detail && heroesProject && new URLSearchParams(location.search).get('id') === heroesProject.id && heroesProject.sourceFiles) {
  const sourceSection = el('section', 'source-section');
  sourceSection.id = 'source-code';
  sourceSection.tabIndex = -1;
  sourceSection.append(
    el('div', 'eyebrow', 'C++ implementation'),
    el('h2', '', 'Source code'),
    el('p', '', 'My player progression component handles experience, leveling and skill point upgrades, with Blueprint events for applying each upgrade. Expand a file to read the implementation, or view it on GitHub.')
  );
  for (const file of heroesProject.sourceFiles) {
    const panel = el('details', 'source-file');
    const summary = el('summary', '', file.name);
    const actions = el('div', 'source-actions');
    const github = el('a', 'btn', 'View on GitHub');
    github.href = 'https://github.com/Vanillifer/vanillifer.github.io/blob/portfolio-v1/' + file.path;
    const download = el('a', 'btn', 'Download file');
    download.href = root + file.path;
    download.download = file.name;
    actions.append(github, download);
    const pre = el('pre');
    pre.tabIndex = 0;
    pre.setAttribute('aria-label', file.name + ' source code');
    pre.append(el('code', 'language-cpp', file.content));
    panel.append(summary, actions, pre);
    sourceSection.append(panel);
  }
  detail.append(sourceSection);
}



function renderPulledApart(project) {
  detail.classList.add('pulled-detail');
  const links = el('div', 'pulled-links');
  for (const [label, url] of [
    ['Download on itch.io', 'https://futuregames.itch.io/pulled-apart'],
    ['Watch the trailer', 'https://www.youtube.com/watch?v=TE3M-76yghQ']
  ]) {
    const link = el('a', 'btn', label);
    link.href = url;
    links.append(link);
  }
  detail.querySelector('.tags').after(links);
  for (const [title, copy] of project.details) {
    const section = el('section', 'pulled-section');
    section.append(el('h3', '', title), el('p', '', copy));
    if (title === 'Shared character controller') {
      const gallery = el('div', 'blueprint-gallery');
      for (const [name, heading, caption] of [["mouse-left-arm","Mouse input and the left arm","Mouse coordinates are deprojected into world space. The target is constrained in the puppet’s local space, then smoothed with VInterp To."],["gamepad-right-arm","Gamepad input and the right arm","The stick’s two axes move the right arm target along the puppet’s right and up directions, scaled by movement speed and frame delta."],["arm-two-bone-ik","Hand targets and Two Bone IK","The Animation Blueprint reads the arm control points from the pawn. Separate Two Bone IK nodes use the hand targets to pose both arms."]]) {
        const figure = el('figure');
        const url = root + 'assets/images/pulled-apart/' + name + '.png';
        const link = el('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener';
        link.setAttribute('aria-label', 'Open full-size Blueprint: ' + heading);
        const image = el('img');
        image.src = url;
        image.alt = heading + ' Blueprint graph';
        image.loading = 'lazy';
        link.append(image);
        const description = el('figcaption');
        description.append(el('strong', '', heading), el('p', '', caption));
        figure.append(link, description);
        gallery.append(figure);
      }
      section.append(gallery);
    }
    detail.append(section);
  }
}



function renderEvillution() {
  detail.classList.add('pulled-detail');
  const links = el('div', 'pulled-links');
  for (const [label, url] of [
    ['Download on itch.io', 'https://futuregames.itch.io/evillution'],
    ['Watch the official trailer', 'https://www.youtube.com/watch?v=5x8C3_6Tf6M']
  ]) {
    const link = el('a', 'btn', label);
    link.href = url;
    links.append(link);
  }
  detail.querySelector('.tags').after(links);
  const sections = [
    ['My contribution', 'As one of two programmers on a 12-person team, I built the systems that connect ingredient pickups, inventory, and potion brewing. We started development in Perforce and moved to GitHub during the seven-week project.'],
    ['Inventory and item persistence', 'I used ScriptableObjects for shared item definitions, runtime instances for individual items, and MonoBehaviours for their scene representations. A central database maps stable item IDs to definitions so saved items can be resolved when the inventory loads.'],
    ['Order-dependent brewing', 'I built the cauldron to record ingredients in insertion order. The first ingredient supplies the main keyword and the second supplies the base keyword. The recipe map uses that ordered pair to determine the potion effect. When the cauldron reported too few ingredients despite a populated UI, I traced the mismatch to validation reading the wrong container data and refactored it to use the cauldron’s recorded sequence.'],
    ['Touch interaction prototype', 'I used raycasts and world projection to drag ingredients in 3D while preserving height and offset. In the potion-use prototype I verified that raycasts hit the intended player or enemy and applied the effect. The visual drag preview for inventory potions remained unfinished in my implementation.'],
  ];
  for (const [title, copy] of sections) {
    const section = el('section', 'pulled-section');
    section.append(el('h3', '', title), el('p', '', copy));
    detail.append(section);
  }
  const demo = el('section', 'pulled-section');
  const video = el('video', 'ev-demo');
  video.src = 'assets/videos/evillution-brewing-demo.mp4';
  video.preload = 'metadata';
  video.controls = true;
  video.playsInline = true;
  video.setAttribute('aria-label', 'Evillution brewing system development demo');
  demo.append(el('h2', '', 'Brewing System Demo'),
    el('p', '', 'Recorded in the Unity Editor for the design team. The clip shows ingredient pickup and inventory, brewing a potion, and renaming the result.'),
    video);
  const jumpLinks = el('div', 'pulled-links');
  for (const [label, seconds] of [['0:00 Pickup & inventory', 0], ['0:17 Recipe & brewing', 17], ['0:40 Rename potion', 40]]) {
    const button = el('button', 'btn', label);
    button.type = 'button';
    button.addEventListener('click', () => {
      video.currentTime = seconds;
      video.play().catch(() => {});
    });
    jumpLinks.append(button);
  }
  demo.append(jumpLinks);
  const code = el('details', 'source-file');
  code.append(el('summary', '', 'View C# implementation'),
    el('p', '', 'Selected excerpts from the project source showing the cauldron sequence and recipe lookup.'));
  for (const excerpt of [{"name":"CauldronContents.cs","caption":"AddIngredients records stable item IDs in insertion order.","snippet":"public IReadOnlyList<string> Sequence => sequence;\n\npublic bool AddIngredients(string StableId)\n{\n    if (sequence.Count >= maxIngredients)\n    {\n        Debug.Log(\"[Cauldron] Full (2 ingredients already)!\");\n        return false;\n    }\n\n    sequence.Add(StableId);\n    Debug.Log($\"[Cauldron] Added: {StableId}.Count={sequence.Count}\");\n    return true;\n}"},{"name":"PotionBrewingSystem.cs","caption":"TryBrew reads the ingredients as an ordered pair and looks up the resulting effect.","snippet":"var mainKey = mainIng.mainKeyword;\nvar baseKey = baseIng.baseKeyword;\n\nbrewedVariantKey = $\"{mainKey}_{baseKey}\";\n\n\nbool found = recipeMap.TryGet(mainKey, baseKey, out var entry);\nif (!found)\n{\n    Debug.Log($\"[BREW] No recipe for {mainKey} + {baseKey}. Brewing failed potion.\");\n    effectType = PotionEffectType.Fail;\n}\nelse\n{\n    effectType = entry.effectType;\n}"},{"name":"PotionRecipeSO.cs","caption":"TryGet looks up the ordered pair of recipe keywords.","snippet":"public bool TryGet(MainKeyword mainKey, BaseKeyword baseKey, out Entry entry)\n{\n    if (lookup == null)\n        OnEnable();\n    return lookup.TryGetValue((mainKey, baseKey), out entry);\n}"}]) {
    const pre = el('pre');
    pre.tabIndex = 0;
    pre.setAttribute('aria-label', excerpt.name + ' code excerpt');
    pre.append(el('code', 'language-csharp', excerpt.snippet));
    code.append(el('h3', '', excerpt.name), el('p', '', excerpt.caption), pre);
  }
  demo.append(code);
  detail.append(demo);
}

