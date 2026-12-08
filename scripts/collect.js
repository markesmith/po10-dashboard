// Run on https://www.powerof10.uk/Home/Athlete/e4416253-e209-4dd4-8321-f2eeabde4825
// while signed in. Returns a JSON string {"rows":[...]} of road results in the tracked events.
(async () => {
const ATH='e4416253-e209-4dd4-8321-f2eeabde4825';
const MAP={'parkrun':'parkrun','5K':'5 km','10K':'10 km','10 Miles':'10 mi','Half Marathon':'Half marathon','20 Miles':'20 mi','Marathon':'Marathon'};
const sec=t=>t?t.split(':').reduce((a,b)=>a*60+parseFloat(b),0):null;
const rows=[];
for(const y of perfYearsAll.filter(x=>x)){
  const r=await $.ajax({type:'get',dataType:'json',cache:false,url:'/Home/GetAthletePerformances',data:{refer:ATH,filt:'Full',yr:y,ord:'Default',sid:1,tkn:''}});
  for(const g of r.perfs.dictpgs.Full.pgs)for(const x of g.results){
    if(!MAP[x.evnt])continue;
    const gs=sec(x.perf),cs=sec(x.perfchip);const useChip=cs&&cs<gs;
    rows.push({year:Number(y),event:MAP[x.evnt],time:useChip?x.perfchip:x.perf,seconds:useChip?cs:gs,gun:x.perf,chip:x.perfchip||null,date:x.dte+' '+y,meeting:x.mtn,venue:x.venn,position:x.pos,results_url:'https://www.powerof10.uk/Home/Results/'+x.mtid});
  }
}
return JSON.stringify({rows});
})()
