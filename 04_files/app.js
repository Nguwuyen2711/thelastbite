const marketPhotoDirectory = new URL('.', document.currentScript.src);
const marketPhoto = market => new URL(market.photo, marketPhotoDirectory).href;
const markets={
 sweden:{name:"Sweden",city:"Stockholm",photo:"sweden.jpg",credit:"Nikola Johnny Mirkovic / Unsplash",kind:"Documented rollout",lon:18.07,lat:59.33,people:"Takeaway customers facing a choice about where to bin their packaging.",setting:"The Swedish campaign rewarded eligible packaging disposal through the McDonald’s app.",readiness:"Use the original campaign as a benchmark for the mechanism.",source:"Swedish campaign entry · The One Club (2025)",url:"https://www.oneclub.org/awards/theoneshow/-award/58485/deal-with-the-trash/",title:"Deal with the Trash",copy:"Bin eligible takeaway packaging and verify disposal to unlock a deal.",pack:"Eligible Swedish takeaway packaging",reward:"McDonald’s deal",place:"Usable bin along the takeaway route"},
 uk:{name:"United Kingdom",short:"UK",city:"London context",photo:"uk.jpg",credit:"Soho street photograph / Unsplash",kind:"Candidate · Provisional first pilot",lon:-.13,lat:51.51,people:"Inconsistent Binners walking away from takeaway outlets.",setting:"Audit nearby litter and whether a bin is visible, usable, and on the customer’s route.",readiness:"Existing litter patrols and charity relationships support a local test.",source:"McDonald’s UK · Community and litter initiatives",url:"https://www.mcdonalds.com/gb/en-gb/our-plan-for-change/communities.html",title:"Chips gone? Your carton’s still got a deal in it.",copy:"Pop your eligible carton in the marked bin. Verify in the app to pick up your deal.",pack:"Eligible packaging from audited English pilot outlets",reward:"Test a locally relevant app deal",place:"Marked bins on audited walking routes",verdict:"UK first, if the street audit supports it.",why:"Choose England for fieldwork first. If litter is already rare on the proposed route, keep the patrol network and look elsewhere for the intervention."},
 singapore:{name:"Singapore",city:"Singapore",photo:"singapore.jpg",credit:"Kbseah / Wikimedia Commons (CC BY-SA 4.0, resized)",kind:"Candidate · Additionality test",lon:103.82,lat:1.35,people:"Takeaway customers passing through a documented cleanliness hotspot.",setting:"Existing cleanliness efforts make it important to identify a disposal decision that could still change.",readiness:"Local app rewards exist. Audit a hotspot and identify a site partner.",source:"National Environment Agency · Public cleanliness",url:"https://www.nea.gov.sg/our-services/public-cleanliness/",title:"Dabao the meal. Bag a deal.",copy:"Use a marked bin at the proposed hotspot. Check the offer in the app.",pack:"Pilot-approved takeaway packs from the selected area",reward:"Test a voucher against a message-only condition",place:"Verified bins at a selected cleanliness hotspot",verdict:"Test one hotspot before committing.",why:"Singapore could lead if an exit used by takeaway customers repeatedly shows more discarded packs per 100 meters than the English route. Confirm an accessible bin and a second exit for comparison."},
 vietnam:{name:"Vietnam",city:"Ho Chi Minh City",photo:"vietnam.jpg",credit:"Daderot / Wikimedia Commons (CC0)",kind:"Candidate · Access audit",lon:106.7,lat:10.82,people:"Takeaway customers finishing meals on foot around proposed pilot outlets.",setting:"National plastic-leakage evidence justifies screening. A street-level audit must confirm local conditions.",readiness:"McDonald’s Vietnam already offers app deals. Verify bin access and packaging eligibility first.",source:"World Bank · Roadmap on single-use plastic pollution",url:"https://www.worldbank.org/en/news/press-release/2022/07/25/a-roadmap-to-stop-single-use-plastic-pollution-in-vietnam",title:"Hết món, còn kèo.",copy:"Use a verified bin near a participating outlet and check your eligible packaging in the app.",pack:"Eligible local takeaway packaging tested in the app",reward:"Test a Vietnamese app offer",place:"Verified disposal points around selected outlets",verdict:"Verify the disposal route before promotion.",why:"Ho Chi Minh City could lead if an outlet route has a higher comparable litter rate and customers can reach a usable bin. If wayfinding fails, test directions before funding vouchers."}
};
const refs=[
 ["Ghemawat (2001) · CAGE and market differences","https://hbr.org/2001/09/distance-still-matters-the-hard-reality-of-global-expansion"],
 ["Theodosiou & Leonidou (2003) · Standardization and adaptation","https://www.sciencedirect.com/science/article/pii/S096959310200094X"],
 ["Kostova & Roth (2002) · Transfer of organizational practices","https://journals.aom.org/doi/10.5465/3069293"],
 ["Cialdini et al. (1990) · Norms and littering","https://public.websites.umich.edu/~prestos/Consumption/pdfs/Cialdinietal1990.pdf"],
 ["Keep Britain Tidy (2021) · Written evidence","https://committees.parliament.uk/writtenevidence/23500/html"],
 ["WRAP · Circular living segmentation","https://data.wrap.ngo/story/circular-living-segmentation"],
 ["National Environment Agency · Clean Tables campaign","https://www.nea.gov.sg/our-services/public-cleanliness/clean-tables"],
 ["IUCN · Plastic pollution hotspots in Vietnam","https://iucn.org/sites/default/files/content/documents/2021/vietnam_-_national_guidance_for_plastic_pollution_hotspotting_and_shaping_action.pdf"],
 ["World Bank (2021) · Plastics circularity in Vietnam","https://www.worldbank.org/en/country/vietnam/publication/market-study-for-vietnam-plastics-circularity-opportunities-and-barriers"],
 ["HM Treasury (2026) · The Magenta Book","https://www.gov.uk/government/publications/the-magenta-book/magenta-book-central-government-guidance-on-evaluation-html"],
 ["Maps · Natural Earth via world-atlas","https://github.com/topojson/world-atlas"],
 ["Sweden photo · Nikola Johnny Mirkovic","https://unsplash.com/photos/9hEDVjMiioY"],
 ["Singapore photo · Kbseah, Wikimedia Commons (CC BY-SA 4.0, resized)","https://commons.wikimedia.org/wiki/File:Whampoa_Makan_Place,_exterior.jpg"],
 ["Vietnam photo · Daderot, Wikimedia Commons (CC0)","https://commons.wikimedia.org/wiki/File:Streets_in_Ho_Chi_Minh_City_-_DSC01072.JPG"],
 ["UK photo · Unsplash","https://unsplash.com/"]
];
const $=id=>document.getElementById(id);
const candidates=Object.keys(markets).filter(key=>key!=="sweden");
let current="sweden", local="uk", version="local", outcome="expand";
function makeButtons(id,keys,callback){
 $(id).innerHTML=keys.map(k=>'<button type="button" data-key="'+k+'">'+(markets[k].short||markets[k].name)+'</button>').join("");
 $(id).addEventListener("click",e=>{const b=e.target.closest("button[data-key]");if(b)callback(b.dataset.key);});
}
function mark(id,key,field="key"){for(const b of $(id).querySelectorAll("button")) b.setAttribute("aria-pressed",String(b.dataset[field]===key));}
function mapSelect(key){
 current=key;const m=markets[key];
 $("marketCard").innerHTML='<img src="'+marketPhoto(m)+'" alt="'+m.city+' street context"><div class="body"><p class="kicker">'+m.kind+'</p><h3>'+m.name+'</h3><p><b>Customer.</b> '+m.people+'</p><p><b>Disposal setting.</b> '+m.setting+'</p><p><b>Delivery readiness.</b> '+m.readiness+'</p><details><summary>View evidence</summary><p><a href="'+m.url+'">'+m.source+'</a></p></details><small class="credit">'+m.credit+' · Context image</small></div>';
 mark("map",current);mark("countryButtons",current);
}
for(const [key,m] of Object.entries(markets)){
 const b=document.createElement("button");b.className="pin";b.dataset.key=key;b.type="button";b.title=m.name;b.setAttribute("aria-label",m.name+" · "+m.kind);
 b.style.setProperty("--x",((m.lon+180)/360*100)+"%");b.style.setProperty("--y",((82-m.lat)/171.43*100)+"%");
 b.addEventListener("click",()=>mapSelect(key));$("map").append(b);
}
function choose(key){
 local=key; version="local"; const m=markets[key];
 $("verdict").innerHTML='<strong>'+m.verdict+'</strong><p>'+m.why+'</p>';
 mark("choices",key);renderSim();
}
const fieldNotes = {
 sweden: ["Sweden · Campaign origin","Swedish campaign message","The award case documents the national activation. Use its verification rule as the reference for the proposed pilots."],
 uk: ["England · High street", "“Chips gone?” catches the customer after the last bite. Giving the empty carton something “in it” sets up the offer.", "Walk the route with a litter patrol before printing the sign. A direction that remains visible after the customer leaves the outlet is worth testing against an app-only prompt."],
 singapore: ["Singapore · Hawker-centre exit", "“Dabao” (take away) places the line at the hawker-centre exit. The plain-English instruction also serves visitors unfamiliar with the term.", "First separate takeaway packs from dine-in trays. Compare directions alone with the same directions plus a voucher. Paying for disposal has little value if a clear sign achieves the same result."],
 vietnam: ["Việt Nam · Tuyến đi bộ tại TP.HCM", "“Hết món, còn kèo” pairs a finished meal with a deal still on offer. The conversational “nha” keeps the instruction friendly.", "Ask customers to follow the directions from the outlet on foot. If they cannot reach a usable bin with the wrapper in hand, change the route before advertising the offer. National plastic data cannot locate that bin."]
};
function renderSim(){
 const key=version==="sweden"?"sweden":local; const m=markets[key], note=fieldNotes[key];
 $("poster").style.setProperty("--photo",'url("'+marketPhoto(m)+'")');
 $("posterTag").textContent=version==="sweden"?"Swedish campaign · Reconstructed visual":"Concept mockup · "+m.name;
 $("posterTitle").textContent=m.title;$("posterTitle").lang=version==="local"&&local==="vietnam"?"vi":"en";
 $("poster").dataset.market=key;
 $("posterCopy").textContent=key==="vietnam"?"Ăn xong rồi hả? Bỏ hộp hợp lệ vào thùng theo ảnh chỉ đường, rồi xác nhận trên app để nhận ưu đãi nha.":key==="singapore"?"Finished your takeaway? Bin the eligible pack at the marked bin outside the centre. Verify in the app for your deal.":m.copy;
 $("posterCopy").lang=key==="vietnam"?"vi":"en";
 $("localDecision").innerHTML='<strong>'+note[0]+'</strong><p>'+note[2]+'</p><a href="'+m.url+'">'+m.source+'</a>';

 $("mix").innerHTML='<dt>Product</dt><dd>'+m.pack+'</dd><dt>Incentive</dt><dd>'+m.reward+'</dd><dt>Place</dt><dd>'+m.place+'</dd><dt>Promotion</dt><dd>'+note[1]+'</dd>';
 mark("versions",version,"version");mark("localCountries",local);
 $("scanResult").textContent="Choose a scenario to test the offer.";$("scanResult").className="status";
}
function makeCall(call){
 const expand=outcome==="expand";
 const correct=call===(expand?"repeat":"pause");
 $("pilotFeedback").innerHTML=expand
 ? '<strong>'+(correct?'Good call. Replicate in a second city.':'A pause is cautious, but a second pilot is justified.')+'</strong><p>The pilot route improved by 12 items and the comparison route by 3. That is 9 fewer pieces of litter beyond the change seen on the comparison route. A second city tests whether the effect travels.</p>'
 : '<strong>'+(correct?'Good call. Fix the pilot before expanding.':'Hold off on a second city.')+'</strong><p>Both routes improved by 3 items. The 240 claims show participation, but this comparison shows no extra reduction in litter. Check who claimed the deal and whether bins were usable.</p>';
 mark("pilotCalls",call,"call");
}
function renderOutcome(option){
 outcome=option;mark("outcomes",outcome,"outcome");
 const end=option==="expand"?12:21;
 const label=option==="expand"?"A":"B";
 const row=(name,before,after)=>'<div class="result-row"><strong>'+name+'</strong><span>Before <b>'+before+'</b><i style="--bar:'+before/24*100+'%" aria-hidden="true"></i></span><span>During <b>'+after+'</b><i class="after" style="--bar:'+after/24*100+'%" aria-hidden="true"></i></span></div>';
 $("pilotResult").innerHTML='<p class="kicker">Illustrative pilot results · Scenario '+label+'</p><h3>240 deals claimed</h3><p>Discarded takeaway packs per 100 meters on two comparable routes</p>'+row("Offer route",24,end)+row("Comparison route",22,19)+'<div id="pilotCalls" class="controls" aria-label="Make your rollout decision"><button data-call="repeat">Test a second city</button><button data-call="pause">Pause and fix the pilot</button></div><div id="pilotFeedback" class="status" aria-live="polite">Compare the change on both routes, then make your call.</div>';
 $("pilotCalls").addEventListener("click",e=>{const b=e.target.closest("button[data-call]");if(b)makeCall(b.dataset.call);});
}
$("sources").innerHTML=refs.map(([s,u])=>'<li><a href="'+u+'">'+s+'</a></li>').join("");
makeButtons("countryButtons",Object.keys(markets),mapSelect);makeButtons("choices",candidates,choose);makeButtons("localCountries",candidates,k=>{local=k;version="local";renderSim();});
$("versions").addEventListener("click",e=>{if(e.target.dataset.version){version=e.target.dataset.version;renderSim();}});
$("outcomes").addEventListener("click",e=>{if(e.target.dataset.outcome)renderOutcome(e.target.dataset.outcome);});
$("condition").addEventListener("change",()=>{$("scanResult").className="status";$("scanResult").textContent="Scenario selected. Verify disposal to see the result.";});
$("scan").onclick=()=>{
 const c=$("condition").value;const result=$("scanResult");result.className="status "+(c==="ready"?"ok":"fail");
 result.textContent={ready:"Verified in this simulation. An eligible wrapper and a usable bin unlock the proposed deal.",item:"Packaging unverified. Check the local eligibility list and follow the bin instructions.",bin:"Disposal unavailable here. Check the proposed route for a usable bin before starting verification."}[c];
};
mapSelect(current);choose(local);renderOutcome(outcome);
