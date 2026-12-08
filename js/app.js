const plans=[
 {price:149,type:"prepaid",categories:["Data","Combo"],data:"2 GB",calls:"Unlimited",validity:"28 Days",tone:"blue",tag:""},
 {price:249,type:"prepaid",categories:["Data","Combo"],data:"2 GB",calls:"Unlimited",validity:"28 Days",tone:"teal",tag:""},
 {price:399,type:"prepaid",categories:["Data","Voice","Combo"],data:"3 GB",calls:"Unlimited",validity:"56 Days",tone:"purple",tag:"Best Value"},
 {price:599,type:"prepaid",categories:["Data","Validity","Combo"],data:"2.5 GB/Day",calls:"Unlimited",validity:"84 Days",tone:"orange",tag:""},
 {price:199,type:"postpaid",categories:["Data","Voice"],data:"1.5 GB",calls:"Unlimited",validity:"Monthly",tone:"blue",tag:""},
 {price:299,type:"postpaid",categories:["Data","Combo"],data:"2 GB",calls:"Unlimited",validity:"Monthly",tone:"teal",tag:"Popular"},
 {price:499,type:"postpaid",categories:["Data","Validity","Combo"],data:"3 GB",calls:"Unlimited",validity:"Monthly",tone:"purple",tag:"Best Value"}
];
const state={
 basic:{type:"prepaid",category:"All"},
 premium:{type:"prepaid",category:"All"}
};
const toast=document.querySelector("#toast");
let toastTimer;
function notify(message){
 toast.textContent=message;toast.classList.add("show");
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2100);
}
function getMobile(scope){
 return document.querySelector(`.phone-input[data-scope="${scope}"]`).value.trim();
}
function validMobile(number){return /^[6-9]\d{9}$/.test(number);}
function planCard(plan,scope,index){
 const premium=scope==="premium";
 const meta=`<div class="plan-meta"><span><b>${plan.data}</b>Data</span><span><b>${plan.calls}</b>Calls</span><span><b>${plan.validity}</b>Validity</span></div>`;
 if(!premium)return `<article class="basic-plan"><div class="basic-plan-top"><strong>₹${plan.price}</strong><span class="plan-arrow">›</span></div>${meta}<button class="basic-recharge" data-plan="${plan.price}" data-scope="${scope}">Recharge</button></article>`;
 return `<article class="premium-plan plan-${plan.tone}">${plan.tag?`<span class="plan-ribbon">${plan.tag}</span>`:""}<div class="price">₹${plan.price}</div>${meta}<button class="premium-recharge" data-plan="${plan.price}" data-scope="${scope}">Recharge Now →</button></article>`;
}
function render(scope){
 const container=document.querySelector(scope==="basic"?"#basicPlans":"#premiumPlans");
 const {type,category}=state[scope];
 const filtered=plans.filter(plan=>plan.type===type&&(category==="All"||plan.categories.includes(category)));
 container.innerHTML=filtered.length?filtered.map((plan,i)=>planCard(plan,scope,i)).join(""):'<div class="empty-plans">No plans found for this category.</div>';
 container.querySelectorAll("[data-plan]").forEach(button=>{
  button.addEventListener("click",()=>{
   const mobile=getMobile(scope);
   if(!validMobile(mobile)){notify("Enter a valid 10-digit mobile number first");document.querySelector(`.phone-input[data-scope="${scope}"]`).focus();return;}
   notify(`₹${button.dataset.plan} ${state[scope].type} plan selected for ${mobile}`);
  });
 });
}
document.querySelectorAll("[data-type]").forEach(button=>{
 button.addEventListener("click",()=>{
  const scope=button.dataset.scope;
  state[scope].type=button.dataset.type;
  document.querySelectorAll(`[data-type][data-scope="${scope}"]`).forEach(item=>item.classList.toggle("active",item===button));
  render(scope);
 });
});
document.querySelectorAll("[data-category]").forEach(button=>{
 button.addEventListener("click",()=>{
  const scope=button.dataset.scope;
  state[scope].category=button.dataset.category;
  document.querySelectorAll(`[data-category][data-scope="${scope}"]`).forEach(item=>item.classList.toggle("active",item===button));
  render(scope);
 });
});
document.querySelectorAll(".phone-input").forEach(input=>{
 input.addEventListener("input",()=>{input.value=input.value.replace(/\D/g,"").slice(0,10);});
});
render("basic");render("premium");
