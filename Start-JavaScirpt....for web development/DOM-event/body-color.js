document.getElementById("body-color").addEventListener('click',function(){
    document.body.style.backgroundColor="red"
})

document.getElementById("click-to-cheng").addEventListener('click',function(){
    let text =document.getElementById('hedding-text')
    text.innerText="Hi Im Rakibul Islam Ashik"
})

document.getElementById('tittel-ceng').addEventListener('click',function(){
    let name=document.getElementById('input-text')
    let text=name.value
    let textP=document.getElementById('titel-p')
    textP.innerText=text
})