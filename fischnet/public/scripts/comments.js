//fetch comments
async function fetchComments(content_id) {
    let response;

    try {
        response = await fetch(location.protocol + '//' + location.host + '/comments/' + content_id, {method: 'GET'})
    } catch(e) {
        console.error(e);
    }

    let commentData = await response.json();

    let count = Object.keys(commentData).length;

    let commentList = document.createElement("div")
    commentList.setAttribute("class","commentList")

    if(count > 0){
        for(let i = 0; i < count; i++){
            commentList.append(createComment(commentData[i]));
            commentList.append(document.createElement("hr"))
        }
    }
    return commentList;
}

//upload comments
async function uploadComment(input, content_id){
    let response;
    let comment = input.value;
    if(isLoggedIn = false){
        alert('You have to log in first!')
        return
    }

    if(comment.length === 0){
        return
    }

    let data = {
        commenttext: comment,
        contentid: content_id,
        username: user.username,
        password: user.password
    }

    console.log(data)

    try {
        response = await fetch('http://localhost:3000/comments/' + content_id, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)});
    } catch(e) {
        console.error(e);
        //show that comment upload has failed
    }
    let modalcomments = document.getElementById("modalComments"+content_id);
    while(modalcomments.lastChild){
        modalcomments.removeChild(modalcomments.lastChild);
    }
    fetchComments(content_id).then(value => {modalcomments.appendChild(value)})
    input.value = '';
}