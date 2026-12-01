(async () => {
  let labels = {};
  let currentDictionary;
  async function refreshDictionary() {
    const response = await fetch('/netdata-ru.json', {cache:'no-cache'});
    if (!response.ok) throw new Error('Netdata translation dictionary HTTP ' + response.status);
    const body = await response.text();
    if (body === currentDictionary) return;
    labels = JSON.parse(body);
    currentDictionary = body;
    apply(document.body);
  }
  function translate(text) {
    const original=text.trim();
    const key=original.replace(/\s+/g,' ');
    if(Object.hasOwn(labels,key)) return text.replace(original,labels[key]);
    const findings=/^Findings\s*\u00b7\s*(\d+)$/.exec(key);
    if(findings) return text.replace(original,["\u0420\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u044b \u0430\u043d\u0430\u043b\u0438\u0437\u0430 \u00b7 ", "\u0423\u0437\u043b\u044b: ", "\u041e\u0431\u043b\u0430\u0441\u0442\u0438: ", " \u0432\u044b\u0431\u0440\u0430\u043d\u043e / "][0]+findings[1]);
    const selection=/^(Nodes|Areas):\s*(\d+) (?:contexts )?selected\s*\/\s*(\d+)$/.exec(key);
    if(selection) return text.replace(original,["\u0420\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u044b \u0430\u043d\u0430\u043b\u0438\u0437\u0430 \u00b7 ", "\u0423\u0437\u043b\u044b: ", "\u041e\u0431\u043b\u0430\u0441\u0442\u0438: ", " \u0432\u044b\u0431\u0440\u0430\u043d\u043e / "][selection[1]==='Nodes'?1:2]+selection[2]+["\u0420\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u044b \u0430\u043d\u0430\u043b\u0438\u0437\u0430 \u00b7 ", "\u0423\u0437\u043b\u044b: ", "\u041e\u0431\u043b\u0430\u0441\u0442\u0438: ", " \u0432\u044b\u0431\u0440\u0430\u043d\u043e / "][3]+selection[3]);
    const match=/^([0-9]+\/[0-9]+) available(?=$)/.exec(key);
    return match ? text.replace(original,'\u0414\u043e\u0441\u0442\u0443\u043f\u043d\u043e '+match[1]) : text;
  }
  function apply(root) {
    if(root.nodeType===3) {
      if(!root.parentElement?.closest('script,style,textarea,[contenteditable=true]')) {
        const key=root.data.trim().replace(/\s+/g,' ');
        const description=labels['@description:'+key];
        if(description && !root.parentElement.hasAttribute('title')) {
          root.parentElement.setAttribute('title',description);
          root.parentElement.setAttribute('aria-description',description);
        }
        const rendered=translate(root.data);
        if(rendered!==root.data) root.data=rendered;
      }
      return;
    }
    if(root.nodeType!==1 || root.closest('script,style,textarea,[contenteditable=true]')) return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()) apply(walker.currentNode);
    const elements=root.matches('[title],[aria-label],[placeholder]')?[root]:[];
    for(const element of [...elements,...root.querySelectorAll('[title],[aria-label],[placeholder]')]) {
      for(const attr of ['title','aria-label','placeholder']) {
        const original=element.getAttribute(attr);
        if(original!==null) {
          const rendered=translate(original);
          if(rendered!==original) element.setAttribute(attr,rendered);
        }
      }
    }
  }
  new MutationObserver(records=>{
    for(const record of records) {
      if(record.type==='characterData') apply(record.target);
      else for(const node of record.addedNodes) apply(node);
    }
  }).observe(document.body,{subtree:true,childList:true,characterData:true});
  const refresh = () => refreshDictionary().catch(error => console.warn('Netdata RU:', error));
  refresh();
  setInterval(refresh, 30000);
})().catch(error => console.warn('Netdata RU:', error));
