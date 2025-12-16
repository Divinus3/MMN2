//display one comment
function createComment(comment) {
    let username = comment.username;
    let commenttext = comment.comment_text;

    let commentContainer = document.createElement("div")
    commentContainer.setAttribute("class", "commentContainer")

    let usernamehtml = document.createElement("span");
    usernamehtml.setAttribute("class", "commentUsername");
    usernamehtml.innerText = username;

    let commenttexthtml = document.createElement("span");
    commenttexthtml.setAttribute("class", "commenttext");
    commenttexthtml.innerText = "\n" + commenttext;

    commentContainer.append(usernamehtml);
    commentContainer.append(commenttexthtml);

    return commentContainer
}