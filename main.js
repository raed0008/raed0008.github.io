const root=document.documentElement, byId=id=>document.getElementById(id)
const lang=byId('lang'), modal=document.querySelector('dialog'), image=modal.querySelector('img')
const amounts=Array.from(document.querySelectorAll('.amount')), values=amounts.map(el=>el.innerText)
let concealed=false
function report(){
  const ar=root.lang==='ar'
  byId('hide').textContent=concealed?(ar?'اظهار المبالغ':'Show amounts'):(ar?'اخفاء المبالغ':'Hide amounts')
  amounts.forEach((node,i)=>{
    node.textContent=concealed?'••••':values[i]
    if(concealed)node.setAttribute('aria-label',ar?'مبلغ مخفي':'Amount hidden')
    else node.removeAttribute('aria-label')
  })
}
byId('hide').onclick=()=>{concealed=!concealed;report()}
function setLanguage(ar){
  root.lang=ar?'ar':'en'
  root.dir=ar?'rtl':'ltr'
  lang.textContent=ar?'English':'العربية'
  document.querySelector('nav').setAttribute('aria-label',ar?'المشاريع':'Projects')
  document.querySelectorAll('[data-en]').forEach(i=>i.alt=ar?i.dataset.ar:i.dataset.en)
  report()
}
setLanguage(new URLSearchParams(location.search).has('ar'))
lang.onclick=()=>{
  const ar=root.lang==='en'
  setLanguage(ar)
  if(location.protocol.startsWith('http'))history.replaceState(null,'',location.pathname+(ar?'?ar':'')+location.hash)
}
document.querySelectorAll('.zoom').forEach(button=>button.onclick=()=>{
  const screen=button.firstElementChild
  image.src=screen.src
  image.alt=screen.alt
  modal.setAttribute('aria-label',screen.alt)
  modal.showModal()
})
modal.onclick=()=>modal.close()
const entries=[...document.querySelectorAll('nav a')].map(link=>[link,byId(link.hash.slice(1))])
let active
function current(){
  const next=window.scrollY+innerHeight>=document.documentElement.scrollHeight-2?entries.at(-1):entries.filter(([,section])=>section.getBoundingClientRect().top<innerHeight*.35).at(-1)||entries[0]
  if(next===active)return
  if(active)active[0].removeAttribute('aria-current')
  active=next
  next[0].setAttribute('aria-current','location')
}
addEventListener('scroll',current,{passive:true})
addEventListener('resize',current)
current()
