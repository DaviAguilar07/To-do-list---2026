function Adicionartarefa(){
    let input = document.querySelector('input').value
    
    let li = document.createElement('li')
    li.innerHTML = input + '<span onclick="deletartarefa(this)" class="excluir">❌</span>'

    document.querySelector('ul').appendChild(li)

    input = ''

}

function deletartarefa(li){
    li.parentElement.remove()
}