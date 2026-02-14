const tip=document.getElementById('tip');
const bill=document.getElementById('bill');
const btn=document.getElementsByTagName('button')[0];
const total=document.getElementsByTagName('p')[0];
const result=document.getElementsByTagName('span')[0];

function calculatetip(){
    if(tip.value===''||bill.value===''||bill.value<=0){
        alert('please enter bill  amount and tip percentage')
        result.innerHTML='';
    }
    else{
        let tipamount=(tip.value/100)*bill.value;
        let totalamount=tipamount+Number(bill.value);
        result.innerHTML='Rs. '+totalamount.toFixed(2);
        result.style.color='green';
        result.style.fontSize='20px';
        result.style.fontWeight='bold';
    }
}
btn.addEventListener('click',calculatetip);
