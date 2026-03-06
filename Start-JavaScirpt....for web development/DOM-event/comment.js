document.getElementById('post-button').addEventListener('click', function () {
    let getText = document.getElementById('comment-text')
    let text = getText.value
    let getCOmment = document.getElementById('all comment')
    let commentE = document.createElement('p')
    commentE.classList.add('hedding')
    commentE.innerText = text;
    getCOmment.appendChild(commentE)
    getText.value = ''
})